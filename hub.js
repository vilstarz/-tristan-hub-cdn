(async function(launchScript) {
  'use strict';
  const release = {"chunks":[{"file":"hub-payload-00.json","bytes":1000012,"sha256":"3e510591a5f47b222596240b8c016a73e45b72cf5257191bfc52b3b23300ac21"},{"file":"hub-payload-01.json","bytes":1000012,"sha256":"ad6746086da126d7233ab6cda3bb9d1f055e844160ed67967ed80325e24d3099"},{"file":"hub-payload-02.json","bytes":1000012,"sha256":"346397cde5cd332d93e7d0eeb38d08b4e0e67ba5d4d3c090f9aad72f9a4663c9"},{"file":"hub-payload-03.json","bytes":1000012,"sha256":"ba4c48bbdf008f512124ae12cbae994592f3eae521bd68860004bf4fadeec5aa"},{"file":"hub-payload-04.json","bytes":1000012,"sha256":"b666b375e56ba6a67fef7956432c1f18d57794c1a4e04d55d7957f8fc44a87f3"},{"file":"hub-payload-05.json","bytes":1000012,"sha256":"aa8e9dfffed284c4ebe7af381b98574a4681525e8f6d00cd7ccbbb7392473c6a"},{"file":"hub-payload-06.json","bytes":1000012,"sha256":"2ef720ab0afa03dedaa05b44940a68992b7822db7c2d105a0ba79e9aa1799769"},{"file":"hub-payload-07.json","bytes":1000012,"sha256":"259fa38a47b2b202718ce62436cded8758d0db6cf41daaeeeda7d1c9c5965fcd"},{"file":"hub-payload-08.json","bytes":1000012,"sha256":"a6677ddfda6ef3de4f289f66b40669e06c65f7e26f2e386314145bc75aeae010"},{"file":"hub-payload-09.json","bytes":1000012,"sha256":"bd3489b8b48d5eff9ddab576067b4944cbd28a14bce990c03df86e7b885d8a12"},{"file":"hub-payload-10.json","bytes":1000012,"sha256":"a97168f72f420dead1fb503a185ca406c4d58f96fe04656b52c8ec711e81478e"},{"file":"hub-payload-11.json","bytes":1000012,"sha256":"acfbb139c88feb710d2f5144c44bc43db724e013094b57f78ac74d46be9e89a7"},{"file":"hub-payload-12.json","bytes":1000012,"sha256":"60d64b61f6cdb6c63219257b2b383a7cc066d21bfc3af7815d87efd37c183176"},{"file":"hub-payload-13.json","bytes":1000012,"sha256":"16e0b63a66894a0500aa6afb1095ec1930d7aafe6d069e5401334a8b760733d1"},{"file":"hub-payload-14.json","bytes":1000012,"sha256":"775c6d1a9a14a5f689e8f7dc3bc885b8e37d71d62e360a25949c839d21287669"},{"file":"hub-payload-15.json","bytes":1000012,"sha256":"9c1d475bd61e186cbb12551f49039adae985143a30b6a549afa1316b4e30b16f"},{"file":"hub-payload-16.json","bytes":1000012,"sha256":"1761e90a63111ddd5ed0f55c1b1eb1c4c2ec1dff820e405849122abeda419b99"},{"file":"hub-payload-17.json","bytes":1000012,"sha256":"baccf321a86c76d0f79caf8ac9541ddc6563583f2d87744fbd7e11a33614518d"},{"file":"hub-payload-18.json","bytes":1000012,"sha256":"cd1b6dac33df04bb0ab970d52d9e859d53783a492fb72c3f212e01f3d3c4f939"},{"file":"hub-payload-19.json","bytes":1000012,"sha256":"120f71df0a18946f21e4c62ee8e7bbe176e0227ca5d403d15e5bd0ef26a11313"},{"file":"hub-payload-20.json","bytes":1000012,"sha256":"bd7fe2e3fc5208cbb8b99692171acca1094b1bacb686ef54c509fd60df140489"},{"file":"hub-payload-21.json","bytes":1000012,"sha256":"23f51efd3039001bacdfba5ace7cacbfcbbf7a87a6e84b787330f2ed528e197f"},{"file":"hub-payload-22.json","bytes":1000012,"sha256":"86d5edf1c930e0fa4717aacbdd61837f485ca8ab1c700ca37c53283973735895"},{"file":"hub-payload-23.json","bytes":1000012,"sha256":"742d2458036909b6f143b316a9510863bec2ced3e560544046f619a7df276eb6"},{"file":"hub-payload-24.json","bytes":1000012,"sha256":"193db473dc554005bb931b16088a616ecbc4918351da497f6e6aec3a264de46d"},{"file":"hub-payload-25.json","bytes":1000012,"sha256":"91d9fa8ee6a63e2172f2611ca78d2c9388d553e3462e809748880e8a37f348ef"},{"file":"hub-payload-26.json","bytes":1000012,"sha256":"4dcebc0bb5821ad214dab52e35cb0feab0bbfae35616a5efb72a117337ef688d"},{"file":"hub-payload-27.json","bytes":1000012,"sha256":"9ff424e63ce32165e8b67d4131660529c9f15d12f3fe8479f95e5f9d9a445ba3"},{"file":"hub-payload-28.json","bytes":1000012,"sha256":"1bd488ee7ebf6ce65dbae60869862ed0b801d2c2f14ebec31cc057de8c24c19e"},{"file":"hub-payload-29.json","bytes":1000012,"sha256":"4a2771a6b9d5899ed864f64ea269e02e12f044951f821272e41229e6eecec1fe"},{"file":"hub-payload-30.json","bytes":1000012,"sha256":"0f1a7e14289bdb868f932a792a54c5459a2b0e5a81c321856e08f405e464c1c0"},{"file":"hub-payload-31.json","bytes":1000012,"sha256":"0f7dbb698c54b17e0bc7788ff1d8f5659769a5094c161bd961c10f6fda38f487"},{"file":"hub-payload-32.json","bytes":764028,"sha256":"08d22193235b56e91822686ee67a8054882f88182e0b37f1cf506bcb8b18ebf7"}],"htmlSHA256":"b4405a1af60102ca1a34ac003e8420faad981c5e2e3cc67ca164a821447d8012","version":57};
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
