// Rend les icônes PNG du logo dans assets/ : node brand/ruban/png.js
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const R=path.resolve(__dirname,'svg'),A=path.resolve(__dirname,'../../assets');
(async()=>{const b=await chromium.launch();
for(const [f,src,s] of [['icon-32.png','icone.svg',32],['apple-touch-icon.png','icone-carree.svg',180],['icon-192.png','icone.svg',192],['icon-512.png','icone.svg',512],['icon-maskable-512.png','icone-carree.svg',512]]){
 const p=await b.newPage({viewport:{width:s,height:s}});
 const svg=fs.readFileSync(`${R}/${src}`,'utf8').replace('<svg ',`<svg width="${s}" height="${s}" `);
 await p.setContent(`<body style="margin:0;background:transparent">${svg}</body>`);
 await p.waitForTimeout(150);await p.screenshot({path:`${A}/${f}`,omitBackground:true});await p.close();}
await b.close();console.log('png ok')})();
