const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:900,height:1300},deviceScaleFactor:1.7});
for(const n of ['saisie','amende','caf','impots','recouv']){await p.goto('file://'+process.argv[2]+'/demo/src/'+n+'.html');await p.waitForTimeout(350);await p.screenshot({path:n+'-net.png',clip:{x:0,y:0,width:794,height:1123}});}
await b.close()})()
