async page => {
const assets=[["art", "SeededRandom"], ["art", "MeshBuilder"], ["art", "ProceduralRock"], ["art", "StoneChimney"], ["art", "LogCabinFrame"], ["art", "SplitShingleRoof"], ["art", "LogCabin"], ["art", "CampGate"], ["art", "HayPen"], ["art", "Barn"], ["art", "Granary"], ["art", "VillageHall"], ["art", "Hospital"], ["art", "Inn"], ["art", "School"], ["art", "Smithy"], ["art", "Watchtower"], ["art", "TwoStoryCabin"], ["art", "StableYard"], ["art", "CampProps"], ["art", "Lantern"], ["art", "VillageSigns"], ["art", "FarMountains"], ["art", "CliffTerrain"], ["art", "VillageTerrain"], ["art", "ProceduralForest"], ["art", "LowVegetation"], ["art", "GroundCover"], ["art", "RiggedHorseRider"], ["art", "RoadSampler"], ["shaders", "ProceduralNoise"], ["shaders", "TextureBaker"], ["shaders", "WoodMaterials"], ["shaders", "StoneMortarIronMaterials"], ["shaders", "BarkMaterial"], ["shaders", "FoliageImpostor"], ["shaders", "GroundNoise"], ["shaders", "ShaderPeaks"], ["shaders", "Lake"], ["shaders", "ProceduralSky"], ["effects", "TimeCycle"], ["effects", "WeatherTransition"], ["effects", "Rain"], ["effects", "Meteors"], ["effects", "CliffBirds"], ["effects", "Campfire"], ["effects", "Smoke"], ["effects", "Fireflies"], ["effects", "QuestMarkers"], ["effects", "AirWall"], ["ui", "QuestBanner"], ["ui", "InteractionPrompt"], ["ui", "NoteDialog"], ["ui", "BottomControlBar"], ["ui", "LoadingScreen"], ["ui", "EntryScreen"], ["ui", "ToastStack"], ["ui", "FadeOverlay"], ["ui", "WebGPUGate"], ["ui", "ErrorOverlay"]];
const start=55,end=60,out=[];
for(let i=start;i<end;i++){
 const a=assets[i],url='http://127.0.0.1:8765/packages/CatooWeb/'+a[0]+'/'+a[1]+'/'+a[1]+'.preview.html',errors=[],failed=[];
 const onError=e=>errors.push(String(e)),onConsole=m=>{if(m.type()==='error')errors.push(m.text())},onFail=r=>failed.push(r.url()+' '+(r.failure()?.errorText||''));
 page.on('pageerror',onError);page.on('console',onConsole);page.on('requestfailed',onFail);
 const row={name:a[1],category:a[0],ready:false,frames:0,error:null,errors:[],failed:[],screenshot:null};
 try{
  await page.goto(url,{waitUntil:'domcontentloaded',timeout:60000});
  await page.waitForFunction(()=>window.__assetReady||window.__assetError,null,{timeout:90000});
  await page.waitForTimeout(1200);
  Object.assign(row,await page.evaluate(()=>({ready:!!window.__assetReady,frames:window.__assetFrames||0,error:window.__assetError?String(window.__assetError):null})));
  await page.evaluate(()=>window.__assetPaused=true);
  const shot='/mnt/agents/output/.asset-work/test-output/'+a[1]+'.png';
  await page.screenshot({path:shot,timeout:90000});row.screenshot=shot;
 }catch(e){row.error=String(e)}
 row.errors=errors;row.failed=failed;row.pass=row.ready&&!row.error&&(a[0]==='ui'?row.frames>=1:row.frames>=3)&&!errors.length&&!failed.length;
 out.push(row);
 page.off('pageerror',onError);page.off('console',onConsole);page.off('requestfailed',onFail);
}
return out;
}