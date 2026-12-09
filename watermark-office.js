const sharp=require('sharp'),fs=require('fs');
(async()=>{
  const logo=await sharp('site/assets/img/tth-logo.png').toBuffer();
  const lm=await sharp(logo).metadata();
  for(let i=1;i<=19;i++){
    const f='site/assets/img/office-'+String(i).padStart(2,'0')+'.jpeg';
    if(!fs.existsSync(f))continue;
    const m=await sharp(f).metadata();
    const w=Math.round(m.width*0.15);
    const h=Math.round(lm.height*w/lm.width);
    const mark=await sharp(logo).resize(w,h).png().toBuffer();
    const pad=Math.round(m.width*0.03);
    await sharp(f).composite([{input:mark,left:m.width-w-pad,top:m.height-h-pad}]).jpeg({quality:82}).toFile(f+'.tmp');
    fs.renameSync(f+'.tmp',f);
    console.log('watermarked',f);
  }
})();
