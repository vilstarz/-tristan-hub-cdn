(async function(launchScript) {
  'use strict';
  const release = {"chunks":[{"file":"hub-payload-00.json","bytes":1000012,"sha256":"1247d54c19f5249e2753ea6fa444e6e0ec0b11033da7af9ed3c02b4b1b3cc423"},{"file":"hub-payload-01.json","bytes":1000012,"sha256":"ad6746086da126d7233ab6cda3bb9d1f055e844160ed67967ed80325e24d3099"},{"file":"hub-payload-02.json","bytes":1000012,"sha256":"346397cde5cd332d93e7d0eeb38d08b4e0e67ba5d4d3c090f9aad72f9a4663c9"},{"file":"hub-payload-03.json","bytes":1000012,"sha256":"ba4c48bbdf008f512124ae12cbae994592f3eae521bd68860004bf4fadeec5aa"},{"file":"hub-payload-04.json","bytes":1000012,"sha256":"b666b375e56ba6a67fef7956432c1f18d57794c1a4e04d55d7957f8fc44a87f3"},{"file":"hub-payload-05.json","bytes":1000012,"sha256":"aa8e9dfffed284c4ebe7af381b98574a4681525e8f6d00cd7ccbbb7392473c6a"},{"file":"hub-payload-06.json","bytes":1000012,"sha256":"2ef720ab0afa03dedaa05b44940a68992b7822db7c2d105a0ba79e9aa1799769"},{"file":"hub-payload-07.json","bytes":1000012,"sha256":"259fa38a47b2b202718ce62436cded8758d0db6cf41daaeeeda7d1c9c5965fcd"},{"file":"hub-payload-08.json","bytes":1000012,"sha256":"a6677ddfda6ef3de4f289f66b40669e06c65f7e26f2e386314145bc75aeae010"},{"file":"hub-payload-09.json","bytes":1000012,"sha256":"bd3489b8b48d5eff9ddab576067b4944cbd28a14bce990c03df86e7b885d8a12"},{"file":"hub-payload-10.json","bytes":1000012,"sha256":"a97168f72f420dead1fb503a185ca406c4d58f96fe04656b52c8ec711e81478e"},{"file":"hub-payload-11.json","bytes":1000012,"sha256":"acfbb139c88feb710d2f5144c44bc43db724e013094b57f78ac74d46be9e89a7"},{"file":"hub-payload-12.json","bytes":1000012,"sha256":"51bc96bf3246010a74ad70322adfcb74c5dd1844883977a51297f8eaded73fc5"},{"file":"hub-payload-13.json","bytes":1000012,"sha256":"4939ac868cf0cfc0b637ebf09f48de8d4de0a07bf9276d18b2811d2c53ad7adb"},{"file":"hub-payload-14.json","bytes":1000012,"sha256":"7095c1948bc5434c5d24a685babfbdb1b3d5f50f3f3a298501b8937c9479cd33"},{"file":"hub-payload-15.json","bytes":1000012,"sha256":"b6852b2b0f5c985b324a2495a91566e1cb6c93281c4c4c7dbe73ce357ef15563"},{"file":"hub-payload-16.json","bytes":1000012,"sha256":"985dd3ff8a9dbb71e8873b90d912aaed2cbd79148486bcb0b45fa129f279792f"},{"file":"hub-payload-17.json","bytes":1000012,"sha256":"3776d5bc7abb1f753e9848fb4dc2b2f81b5680f8fbe8bb96f72e2103814d6d34"},{"file":"hub-payload-18.json","bytes":1000012,"sha256":"69bcac195a1af22918ce3d22be73cf228931164b367c20b08a0ce484ea69dd22"},{"file":"hub-payload-19.json","bytes":1000012,"sha256":"5b51c9bd6b547d1d5625cb3f7936bb36ac59cd5ad4280f9440a8f864a02fb415"},{"file":"hub-payload-20.json","bytes":1000012,"sha256":"52197740435d20e77c08a604800dfc23b041769b6622496f3707883e489ba2b2"},{"file":"hub-payload-21.json","bytes":1000012,"sha256":"b5a40df0796532bdfe70130b7a0e390ccb8f4920d10f1c610d3f0a225b51ed2d"},{"file":"hub-payload-22.json","bytes":1000012,"sha256":"ddd7cfa6e01e4a954608f10e1cb4fccaef56f6d5b076ba2592eb59ad696ac7e5"},{"file":"hub-payload-23.json","bytes":1000012,"sha256":"17d2142bdce3d18679fe1f9a0b071d63fd47300b537108d4202913c9f7bf4869"},{"file":"hub-payload-24.json","bytes":1000012,"sha256":"d7d2789053940ab30d4508442a8b040331bc501b057d6d636e9862b8977f1102"},{"file":"hub-payload-25.json","bytes":1000012,"sha256":"b0aefc6a528e3962e19ef933b13969a3393c298ae3fd64acaf368c05e5615628"},{"file":"hub-payload-26.json","bytes":1000012,"sha256":"c480444b7538761a6fd862b9b44a8f0cd7f9d767c9b3af17d51e1bd6d4dd2bba"},{"file":"hub-payload-27.json","bytes":1000012,"sha256":"2ba68d2583be44188e9183fdb0545abf60629564b6fc9ae75618ff7dfb937aba"},{"file":"hub-payload-28.json","bytes":1000012,"sha256":"91f42e8c9a7a99251210f6e69d4681d762592d719bf06cb90bef51118579d001"},{"file":"hub-payload-29.json","bytes":1000012,"sha256":"0f22e4cdce63435e7ee6bbcb09d14580353f50d9af7d9af5f5e85fa06ff72e1b"},{"file":"hub-payload-30.json","bytes":1000012,"sha256":"a63b5c3f7c27779b14ad13b8379164fb342f470d5c9d67137e14f2dba149681a"},{"file":"hub-payload-31.json","bytes":1000012,"sha256":"9563597a35e3531af3f1571a3ef834c1da81e4d0a0f20042049b5c92826bbd1c"},{"file":"hub-payload-32.json","bytes":1000012,"sha256":"fb4cb6eb4712fbdddac8e588e6561c8ac9a875724ef380babb84ef2c7007dab0"},{"file":"hub-payload-33.json","bytes":1000012,"sha256":"d04ee3258e9a3a6d26e8abc8ce65a5d58f03578881b1c7a4c821ac889e0a940f"},{"file":"hub-payload-34.json","bytes":1000012,"sha256":"7b8b263914c8318f12f11de17e369c53dd19e1fb1e95105a6bc911e8e3940ca7"},{"file":"hub-payload-35.json","bytes":80032,"sha256":"d67c42cc5105a276e62af76c0ac600c51ff1b6628afebbdde67960cfdd2020a0"}],"htmlSHA256":"6a9cbe22529247a54e975930c31f6a8ff79d48ddd7eb251aea59b931cb0663dc","version":63};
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
