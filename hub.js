(async function(launchScript) {
  'use strict';
  const release = {"chunks":[{"file":"hub-payload-00.json","bytes":1000012,"sha256":"61ffe9c1ec5db51b0a207bbbe187a6fab9ce710c64457b50179d930cb893ed50"},{"file":"hub-payload-01.json","bytes":1000012,"sha256":"ad6746086da126d7233ab6cda3bb9d1f055e844160ed67967ed80325e24d3099"},{"file":"hub-payload-02.json","bytes":1000012,"sha256":"346397cde5cd332d93e7d0eeb38d08b4e0e67ba5d4d3c090f9aad72f9a4663c9"},{"file":"hub-payload-03.json","bytes":1000012,"sha256":"ba4c48bbdf008f512124ae12cbae994592f3eae521bd68860004bf4fadeec5aa"},{"file":"hub-payload-04.json","bytes":1000012,"sha256":"b666b375e56ba6a67fef7956432c1f18d57794c1a4e04d55d7957f8fc44a87f3"},{"file":"hub-payload-05.json","bytes":1000012,"sha256":"aa8e9dfffed284c4ebe7af381b98574a4681525e8f6d00cd7ccbbb7392473c6a"},{"file":"hub-payload-06.json","bytes":1000012,"sha256":"2ef720ab0afa03dedaa05b44940a68992b7822db7c2d105a0ba79e9aa1799769"},{"file":"hub-payload-07.json","bytes":1000012,"sha256":"259fa38a47b2b202718ce62436cded8758d0db6cf41daaeeeda7d1c9c5965fcd"},{"file":"hub-payload-08.json","bytes":1000012,"sha256":"a6677ddfda6ef3de4f289f66b40669e06c65f7e26f2e386314145bc75aeae010"},{"file":"hub-payload-09.json","bytes":1000012,"sha256":"bd3489b8b48d5eff9ddab576067b4944cbd28a14bce990c03df86e7b885d8a12"},{"file":"hub-payload-10.json","bytes":1000012,"sha256":"a97168f72f420dead1fb503a185ca406c4d58f96fe04656b52c8ec711e81478e"},{"file":"hub-payload-11.json","bytes":1000012,"sha256":"acfbb139c88feb710d2f5144c44bc43db724e013094b57f78ac74d46be9e89a7"},{"file":"hub-payload-12.json","bytes":1000012,"sha256":"4d572ef0308ad15f6958133616a567f8bf86964ac47407e4cb8f2186cd8d457b"},{"file":"hub-payload-13.json","bytes":1000012,"sha256":"f4be445e98a29173d98cd91a3c7ddce609250d51f20ac9598dcd09b805b9a9dd"},{"file":"hub-payload-14.json","bytes":1000012,"sha256":"ac565283c1572dccabc478921a3ba705e7cf79c97cfbae90357dbe2d208f4ba2"},{"file":"hub-payload-15.json","bytes":1000012,"sha256":"df550a6e7646ec33a5c81deb0d744958bd5e42d68531617670b5fa0f192a003e"},{"file":"hub-payload-16.json","bytes":1000012,"sha256":"0ac3ed27311a3a54bf9561361ec1c6ea7ea6a3e022b19ef884c1f6dbd398c2c1"},{"file":"hub-payload-17.json","bytes":1000012,"sha256":"b1840f98e012924077c5ba3defa98ef657f6781b6462b8004071c255ff91d750"},{"file":"hub-payload-18.json","bytes":1000012,"sha256":"d222f67770ad1311d9b5633dafdedbd8cbfa7decd1921a639e87799aa403f7c2"},{"file":"hub-payload-19.json","bytes":1000012,"sha256":"7aaf02906d2cd55e1c5cc7a5892fa8f1244903c5f4675e73c7a33a4d110684ca"},{"file":"hub-payload-20.json","bytes":1000012,"sha256":"2db1e67ed1b61c323e4190a877164f77ebb97786a77aac85c8e4eee978bdb8b6"},{"file":"hub-payload-21.json","bytes":1000012,"sha256":"32362d13bf0c7c4ac3fada008655f784c6dbac03e4f032c650dc019a1b7d4b16"},{"file":"hub-payload-22.json","bytes":1000012,"sha256":"c7b259f9dbde80275c904461a990bab47eaa9ab7f70106fa68750cde3e839cdd"},{"file":"hub-payload-23.json","bytes":1000012,"sha256":"b755ff4c385606b3df6630b3bfad9ab08514c441f5489613711f9f0801e41a21"},{"file":"hub-payload-24.json","bytes":1000012,"sha256":"6f6f5013e4e8238e8744be9569b10e7be1349b95bc7b2c373c6d278035124d4c"},{"file":"hub-payload-25.json","bytes":1000012,"sha256":"6856d2f4027d5861895f7de4cedf394162c354ce8814300992f13f1f1b4a146d"},{"file":"hub-payload-26.json","bytes":1000012,"sha256":"017f9f1e6ffd02baadc3e315ce719ad3de8dcf2cb58c21c6a374f66dc47fba00"},{"file":"hub-payload-27.json","bytes":1000012,"sha256":"2398b418656de29b52394906954a60ce0f9daf9267c508bfa4830d6df891a2b9"},{"file":"hub-payload-28.json","bytes":1000012,"sha256":"3e8040b49c9860206e9e2e494036a9e2277ae1326527bdd80f27287b93fa2ee0"},{"file":"hub-payload-29.json","bytes":1000012,"sha256":"5c5bb24a78069cda8a1ba64bd1bcee6f4a42f92439aa36be2b022f615fd65d7f"},{"file":"hub-payload-30.json","bytes":1000012,"sha256":"9be3e61e16a6a4412ed4da0004d60167c3fc2ee340397838dcef71d064a5a71a"},{"file":"hub-payload-31.json","bytes":1000012,"sha256":"6b6c6977e7954592ca0b7e6b3403322fb6a9a708fa20f76c599054aa94b50e1e"},{"file":"hub-payload-32.json","bytes":1000012,"sha256":"5f1662640bedd5131bc4ee8ceed1a607a5495a967a88e72985952f253eac4844"},{"file":"hub-payload-33.json","bytes":694500,"sha256":"0cd2e1094381a7dce918203b77a6589176f68d2369fa73051569358cfc039844"}],"htmlSHA256":"aa2fa597f99c3b9692059e71e8aeeba8263ec4e33839963b8a2015dcf2e11310","version":58};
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
