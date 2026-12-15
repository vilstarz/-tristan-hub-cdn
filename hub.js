(async function(launchScript) {
  'use strict';
  const release = {"chunks":[{"file":"hub-payload-00.json","bytes":1000012,"sha256":"d920ffd0a86841cc15ac6ebc4c84e94636be0d8d6959ce82f2cde3dce54c9c8b"},{"file":"hub-payload-01.json","bytes":1000012,"sha256":"ad6746086da126d7233ab6cda3bb9d1f055e844160ed67967ed80325e24d3099"},{"file":"hub-payload-02.json","bytes":1000012,"sha256":"346397cde5cd332d93e7d0eeb38d08b4e0e67ba5d4d3c090f9aad72f9a4663c9"},{"file":"hub-payload-03.json","bytes":1000012,"sha256":"ba4c48bbdf008f512124ae12cbae994592f3eae521bd68860004bf4fadeec5aa"},{"file":"hub-payload-04.json","bytes":1000012,"sha256":"b666b375e56ba6a67fef7956432c1f18d57794c1a4e04d55d7957f8fc44a87f3"},{"file":"hub-payload-05.json","bytes":1000012,"sha256":"aa8e9dfffed284c4ebe7af381b98574a4681525e8f6d00cd7ccbbb7392473c6a"},{"file":"hub-payload-06.json","bytes":1000012,"sha256":"2ef720ab0afa03dedaa05b44940a68992b7822db7c2d105a0ba79e9aa1799769"},{"file":"hub-payload-07.json","bytes":1000012,"sha256":"259fa38a47b2b202718ce62436cded8758d0db6cf41daaeeeda7d1c9c5965fcd"},{"file":"hub-payload-08.json","bytes":1000012,"sha256":"a6677ddfda6ef3de4f289f66b40669e06c65f7e26f2e386314145bc75aeae010"},{"file":"hub-payload-09.json","bytes":1000012,"sha256":"bd3489b8b48d5eff9ddab576067b4944cbd28a14bce990c03df86e7b885d8a12"},{"file":"hub-payload-10.json","bytes":1000012,"sha256":"a97168f72f420dead1fb503a185ca406c4d58f96fe04656b52c8ec711e81478e"},{"file":"hub-payload-11.json","bytes":1000012,"sha256":"acfbb139c88feb710d2f5144c44bc43db724e013094b57f78ac74d46be9e89a7"},{"file":"hub-payload-12.json","bytes":1000012,"sha256":"c056b1fe6f08d2445b54b72ec98f0f9b26913f789192eeb0321140218953dfc3"},{"file":"hub-payload-13.json","bytes":1000012,"sha256":"abb595d8b370d13dbdbe7904de6e3c95880f8a2c5636b555dd4d374c53adbcf0"},{"file":"hub-payload-14.json","bytes":1000012,"sha256":"a0d41f800d602abf81d1a5042c9dcf83ef4d617319d44d9aeb32effd10271e48"},{"file":"hub-payload-15.json","bytes":1000012,"sha256":"a2e2b6318c4e0438716cd338afc5e22973a670e029e602c8a2e00c99ef6e2feb"},{"file":"hub-payload-16.json","bytes":1000012,"sha256":"fef29c84f51cd8dbff42e258c45ed7f4c64ce8e307bdddb67d32aaa41a88b92a"},{"file":"hub-payload-17.json","bytes":1000012,"sha256":"7049126e6a504833a39da18569a48c8bb493795971d37427f2d675c96303ef95"},{"file":"hub-payload-18.json","bytes":1000012,"sha256":"42fa260ea8e953d7b29c386c6e375d9b24395f12dc7434de501dcfddba715a84"},{"file":"hub-payload-19.json","bytes":1000012,"sha256":"e8f34ba1eca0cfb35606718960dce4661d964113dbc888ac29f99c6eef441e4d"},{"file":"hub-payload-20.json","bytes":1000012,"sha256":"27aa1fb9067c58515fa08b8f98f360384a6635acea116afa8549e970af32d4ff"},{"file":"hub-payload-21.json","bytes":1000012,"sha256":"cda78a6229ffb6bfa5cb3bb9be60a05f064108a8004282c698b7e83fd41489d0"},{"file":"hub-payload-22.json","bytes":1000012,"sha256":"c5857f978cb8f0fa2c2af57cc3296d84a59aa3bd8d68251b02479ee267eea86e"},{"file":"hub-payload-23.json","bytes":1000012,"sha256":"5b88070c7730e1e9dd1ba23076947f14349f469b0e50fa6c389346894d2ba495"},{"file":"hub-payload-24.json","bytes":715200,"sha256":"732a7bf2bdd49db2ac6df99b7e55bbf30bde9bf20b019e6c98ca115dbb2a94f2"}],"htmlSHA256":"9663734b373be4d30ee1983030270de436767a5204acfe8732b40f4e00b38628","version":56};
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
