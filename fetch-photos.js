const https=require('https'),fs=require('fs');
const IDS=[
'photo-1522071820081-009f0129c71c','photo-1600880292203-757bb62b4baf',
'photo-1556761175-b413da4baf72','photo-1521737604893-d14cc237f11d',
'photo-1517048676732-d65bc937f952','photo-1557804506-669a67965ba0',
'photo-1552664730-d307ca884978','photo-1522202176988-66273c2fd55f',
'photo-1573164713988-8665fc963095','photo-1454165804606-c3d57bc86b40',
'photo-1497366216548-37526070297c','photo-1524758631624-e2822e304c36',
'photo-1486406146926-c627a92ad1ab','photo-1504384308090-c894fdcc538d',
'photo-1553877522-43269d4ea984','photo-1560264280-88b68371db91',
'photo-1556155092-490a1ba16284','photo-1521791136064-7986c2920216',
'photo-1497366811353-6870744d04b2','photo-1457369804613-52c61a468e7d'];
const get=u=>new Promise((res,rej)=>https.get(u,{headers:{'User-Agent':'Mozilla/5.0'}},r=>{
  if(r.statusCode>=300&&r.statusCode<400&&r.headers.location)return get(r.headers.location).then(res).catch(rej);
  if(r.statusCode!==200)return rej(new Error('HTTP '+r.statusCode));
  const c=[];r.on('data',d=>c.push(d));r.on('end',()=>res(Buffer.concat(c)));}).on('error',rej));
(async()=>{
let n=0;
for(const id of IDS){
  const url=`https://images.unsplash.com/${id}?w=1400&q=80&auto=format&fit=crop`;
  try{const buf=await get(url);
    if(buf.length<20000){console.log('SMALL',id,buf.length);continue;}
    n++;fs.writeFileSync(`site/assets/img/office-${String(n).padStart(2,'0')}.jpeg`,buf);
    console.log('OK office-'+String(n).padStart(2,'0'),id,Math.round(buf.length/1024)+'KB');
  }catch(e){console.log('FAIL',id,e.message);}
}
console.log('downloaded:',n);})();
