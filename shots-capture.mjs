// Capture the 3 staged screenshots via Chrome DevTools Protocol.
// Usage: node serve.ts --port 18099 &  node shots-capture.mjs <chrome-path> [base-url]
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const chrome = process.argv[2];
const base = process.argv[3] || 'http://localhost:18099';
const proc = spawn(chrome, ['--no-sandbox', '--disable-gpu', '--remote-debugging-port=19334', '--window-size=1280,720', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
await sleep(2500);
const targets = await (await fetch('http://localhost:19334/json')).json();
const ws = new WebSocket(targets[0].webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let id = 0;
const pending = new Map();
ws.addEventListener('message', (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg.result); pending.delete(msg.id); }
});
const send = (method, params = {}) => new Promise((resolve) => {
  id += 1; pending.set(id, resolve);
  ws.send(JSON.stringify({ id, method, params }));
});
await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 720, deviceScaleFactor: 1, mobile: false });
for (const [name, shot] of [['1-start.jpg', 'start'], ['2-play.jpg', 'play'], ['3-finish.jpg', 'finish']]) {
  await send('Page.navigate', { url: `${base}/?shot=${shot}&seed=1` });
  await sleep(1800);
  const res = await send('Page.captureScreenshot', { format: 'jpeg', quality: 84 });
  writeFileSync(new URL(`./screenshots/${name}`, import.meta.url), Buffer.from(res.data, 'base64'));
  console.log(name, res.data.length);
}
ws.close();
proc.kill();
