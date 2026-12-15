(async function(launchScript) {
  'use strict';
  const release = {"chunks":[{"file":"hub-payload-00.json","bytes":1000012,"sha256":"ee98525f107220319a321bfbd54eb625f0aa7b01e4ce1b41f076386486a8dd8a"},{"file":"hub-payload-01.json","bytes":1000012,"sha256":"ad6746086da126d7233ab6cda3bb9d1f055e844160ed67967ed80325e24d3099"},{"file":"hub-payload-02.json","bytes":1000012,"sha256":"346397cde5cd332d93e7d0eeb38d08b4e0e67ba5d4d3c090f9aad72f9a4663c9"},{"file":"hub-payload-03.json","bytes":1000012,"sha256":"ba4c48bbdf008f512124ae12cbae994592f3eae521bd68860004bf4fadeec5aa"},{"file":"hub-payload-04.json","bytes":1000012,"sha256":"b666b375e56ba6a67fef7956432c1f18d57794c1a4e04d55d7957f8fc44a87f3"},{"file":"hub-payload-05.json","bytes":1000012,"sha256":"aa8e9dfffed284c4ebe7af381b98574a4681525e8f6d00cd7ccbbb7392473c6a"},{"file":"hub-payload-06.json","bytes":1000012,"sha256":"2ef720ab0afa03dedaa05b44940a68992b7822db7c2d105a0ba79e9aa1799769"},{"file":"hub-payload-07.json","bytes":1000012,"sha256":"259fa38a47b2b202718ce62436cded8758d0db6cf41daaeeeda7d1c9c5965fcd"},{"file":"hub-payload-08.json","bytes":1000012,"sha256":"a6677ddfda6ef3de4f289f66b40669e06c65f7e26f2e386314145bc75aeae010"},{"file":"hub-payload-09.json","bytes":1000012,"sha256":"bd3489b8b48d5eff9ddab576067b4944cbd28a14bce990c03df86e7b885d8a12"},{"file":"hub-payload-10.json","bytes":1000012,"sha256":"a97168f72f420dead1fb503a185ca406c4d58f96fe04656b52c8ec711e81478e"},{"file":"hub-payload-11.json","bytes":1000012,"sha256":"acfbb139c88feb710d2f5144c44bc43db724e013094b57f78ac74d46be9e89a7"},{"file":"hub-payload-12.json","bytes":1000012,"sha256":"5dd61dae43798cf9d4ecd5b2fe19ed22113bce56339f97a6d4068ad3c55ffedb"},{"file":"hub-payload-13.json","bytes":1000012,"sha256":"ccd7f320b6cf42293fcde228f2ff808762f2ea1dd4b3b8e7544397fd4cb91e58"},{"file":"hub-payload-14.json","bytes":1000012,"sha256":"a574f3a5f2a9a41507c41988bac3895d21e90f5a1931a07202c239c4cce82ae2"},{"file":"hub-payload-15.json","bytes":1000012,"sha256":"99776c25e9e93d00d6b6001fcefc221bbea737a045e68f434b5acd9ac0042718"},{"file":"hub-payload-16.json","bytes":1000012,"sha256":"adc18a5f9034f0c74a30629427c5e095d1c484d0707aa841d7e6b0d9c2807527"},{"file":"hub-payload-17.json","bytes":1000012,"sha256":"38a8e5dfd8760a4eb4c17b916c299e6dfec9110dfc3d3eee714180ec163a8d2b"},{"file":"hub-payload-18.json","bytes":1000012,"sha256":"9e54ed15db5bfc0ea2a55a1a7b98a952c2dca1047a9f96df4a065ac17b397db4"},{"file":"hub-payload-19.json","bytes":1000012,"sha256":"9810d416d17e88a0dc19d96b0d91cb70d0511e4b2509a3827fcc08e9552bd892"},{"file":"hub-payload-20.json","bytes":1000012,"sha256":"346d820edf36d64aa23cc9114e3bbd57493a698b169bc6da7b8d775d78977f13"},{"file":"hub-payload-21.json","bytes":1000012,"sha256":"167c1fcdb9ba4ec49f77b3a00cb7f7169a1763de92d13f56b3db865523156fe9"},{"file":"hub-payload-22.json","bytes":1000012,"sha256":"ba93c57f64fe2af2cc1c94bc3f20b1494642893f71bc34471a303ed2f9317da2"},{"file":"hub-payload-23.json","bytes":1000012,"sha256":"2622d6bc2a56b9bde022fb0247c397deb6d1d24781db637585355f60059dcce7"},{"file":"hub-payload-24.json","bytes":1000012,"sha256":"5457af9895b16b6f3cc1472204dba1522f0bdcb1fc848e00cbfb1591ccb5a995"},{"file":"hub-payload-25.json","bytes":1000012,"sha256":"0d8f605a8bae63d660d747c624e9e5e5970f8883a16cc06ac9e93238969883e0"},{"file":"hub-payload-26.json","bytes":1000012,"sha256":"e60ea6148a005220b6b6d981834c15cdb99162dcee9ca4be5241588f2de31889"},{"file":"hub-payload-27.json","bytes":1000012,"sha256":"865615ecc042f09bb13959f6b2ef437e72474c425cf602932747866ed123e522"},{"file":"hub-payload-28.json","bytes":1000012,"sha256":"6e86d750d5cb4e97a981d106f9544e26ce853564e9f76aa3f736144f9a5fab25"},{"file":"hub-payload-29.json","bytes":1000012,"sha256":"048f02e76f4b97094352cbe9335f3fd544ae28e5a2d245dfcb338e3c1429f98d"},{"file":"hub-payload-30.json","bytes":1000012,"sha256":"e78ac2aadc71baf1b79067543a52f7d2ff6f5f11ff564fae447d5787ce1caf6a"},{"file":"hub-payload-31.json","bytes":1000012,"sha256":"d179b46a30e16b7eed93527338c8b46f45b3b3d1ae76e026740969a04b54f533"},{"file":"hub-payload-32.json","bytes":1000012,"sha256":"b8e3734a8998b23a59343deb97846b7ae4b3401a2b4cb1ab59b7fa2245b32a4a"},{"file":"hub-payload-33.json","bytes":656012,"sha256":"3d7b108ff152f0034c440bde1028470ac7d499b631b6973e23b47bb138756491"}],"htmlSHA256":"fd1d4aa8504b66cd6753d3ba00f2bbe55f9ead5c48ebcd514ee447f554511821","version":60};
  const base = new URL('.', launchScript.src);
  const credentials = {gemini:launchScript.dataset.geminiKey || '',puter:launchScript.dataset.puterToken || '',youtube:launchScript.dataset.youtubeKey || ''};
  const status = document.createElement('p');
  status.textContent = 'Opening Tristan Hub...';
  status.setAttribute('role','status');
  (document.body || document.documentElement).append(status);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 60000);
  const sha256 = async bytes => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),n=>n.toString(16).padStart(2,'0')).join('');
  try {
    if (typeof DecompressionStream !== 'function' || !crypto.subtle) throw Error('Use an updated browser with HTTPS to open this hub.');
    let next=0, completed=0;
    const parts = new Array(release.chunks.length);
    async function download() {
      while(next < release.chunks.length) {
        const index=next++, chunk=release.chunks[index];
        const response=await fetch(new URL(chunk.file,base),{signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer'});
        if(!response.ok)throw Error('Hub download failed (HTTP '+response.status+'). Please reload.');
        const bytes=await response.arrayBuffer();
        if(bytes.byteLength!==chunk.bytes || await sha256(bytes)!==chunk.sha256)throw Error('The hub download failed its integrity check. Please reload.');
        const value=JSON.parse(new TextDecoder().decode(bytes));
        if(typeof value.data!=='string' || !/^[A-Za-z0-9+/=]+$/.test(value.data))throw Error('The hub download was not valid.');
        parts[index]=value.data;
        status.textContent='Opening Tristan Hub... '+(++completed)+' / '+release.chunks.length;
      }
    }
    await Promise.all([download(),download(),download()]);
    const binary=atob(parts.join('')), bytes=new Uint8Array(binary.length);
    for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
    const restored=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    if(await sha256(restored)!==release.htmlSHA256)throw Error('The restored hub failed its integrity check. Please reload.');
    let html=new TextDecoder('utf-8',{fatal:true}).decode(restored);
    if(credentials.gemini || credentials.puter || credentials.youtube) {
      const match=html.match(/(<script type="application\/json" id="hub-data">)([\s\S]*?)(<\/script>)/);
      if(!match)throw Error('The hub app bundle is missing.');
      const data=JSON.parse(match[2]);
      function configure(id,entries){
        if(!entries.some(([,value])=>value))return;
        const app=data.apps.find(app=>app.id===id);if(!app)throw Error('A configured hub app is missing.');
        let source=new TextDecoder().decode(Uint8Array.from(atob(app.html),c=>c.charCodeAt(0)));
        for(const [name,value]of entries){
          if(!value)continue;
          const marker='const '+name+" = '';";
          if(!source.includes(marker))throw Error('The '+id+' connection configuration is missing.');
          source=source.replace(marker,'const '+name+' = '+JSON.stringify(value).replaceAll('<','\\u003c')+';');
        }
        const encoded=new TextEncoder().encode(source), blocks=[];
        for(let i=0;i<encoded.length;i+=32768)blocks.push(String.fromCharCode(...encoded.subarray(i,i+32768)));
        app.html=btoa(blocks.join(''));app.bytes=encoded.length;
      }
      configure('study',[['GEMINI_API_KEY',credentials.gemini],['SHARED_PUTER_API_TOKEN',credentials.puter]]);
      configure('music',[['TRISTAN_MUSIC_YOUTUBE_KEY',credentials.youtube]]);
      html=html.replace(match[0],match[1]+JSON.stringify(data).replaceAll('<','\\u003c')+match[3]);
    }
    clearTimeout(timeout);
    document.open();document.write(html);document.close();
  } catch(error) {
    controller.abort();
    status.textContent=error.name==='AbortError' ? 'The hub download timed out. Check your connection and reload.' : error.message || 'Could not open the hub.';
  } finally { clearTimeout(timeout); }
})(document.currentScript);
