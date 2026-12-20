// Renders packshot.html to PNG frames. usage: node render.mjs <outdir> [seconds] [fps]
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url));
const out = process.argv[2], secs = +(process.argv[3]||5), fps = +(process.argv[4]||24);
const svg = fs.readFileSync(path.join(here,'sticker-mountain-logo.svg'),'utf8').replace(/<\?xml[^>]*>/,'').replace(/<!DOCTYPE[\s\S]*?\]>/,'');
const { launch } = await import('/home/user/corpsitetest/tools/browser/launch.mjs').catch(()=>({}));
const b = launch ? await launch() : await chromium.launch();
const p = await (b.newPage ? b.newPage({viewport:{width:1920,height:1080}}) : b.browser.newPage({viewport:{width:1920,height:1080}}));
await p.goto('file://'+path.join(here,'packshot.html'));
await p.evaluate(s=>{document.getElementById('logo').innerHTML=s},svg);
await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(800);
for(let i=0;i<secs*fps;i++){ await p.evaluate(t=>window.setT(t), i/fps); await p.screenshot({path:`${out}/f${String(i).padStart(4,'0')}.png`}); }
await (b.close ? b.close() : b.browser.close());
