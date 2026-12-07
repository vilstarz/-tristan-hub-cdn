(async function(launchScript) {
  'use strict';
  const release = {"chunks":[{"file":"hub-payload-00.json","bytes":1000012,"sha256":"e779d8ac98b9d6520bb500e86e8fda6796079e2e068a0c13cf6e120776481252"},{"file":"hub-payload-01.json","bytes":1000012,"sha256":"bf42ad269a72bad4d8f1ff709a2f466a62f124a48fe33f7ed8fe25f0eeb10faf"},{"file":"hub-payload-02.json","bytes":1000012,"sha256":"21f18c1084450beb050c7a45f9babe7f3a0df1d192cd8233610b4da80755521c"},{"file":"hub-payload-03.json","bytes":1000012,"sha256":"d78db1d7458388c5cd47bb4617b832b964da2f8c7f5ab0efd84906abffb93719"},{"file":"hub-payload-04.json","bytes":1000012,"sha256":"c6e1e05108cbd145fc4d98be9e8bebbdbc010c428d39c867ea949432043e66fa"},{"file":"hub-payload-05.json","bytes":1000012,"sha256":"526ee5f70655303f779483e21d62dd0eeaf478c7df76657242a28db4988c5f33"},{"file":"hub-payload-06.json","bytes":1000012,"sha256":"9ddddff18f6ae3f5be0a81d37c3ed50d40f188f464398f925f4008325c0997da"},{"file":"hub-payload-07.json","bytes":1000012,"sha256":"042e1ba4faf0d187f298e6467d0cea3aa008afd5aff6170a39d670b0c469966e"},{"file":"hub-payload-08.json","bytes":1000012,"sha256":"84ea12ada33e72bda2e35e7bab062e4a071f9f2c5bed0477bae226d1f721adea"},{"file":"hub-payload-09.json","bytes":1000012,"sha256":"462e4bc4e6f8966ec75c92638399fefb7430f26ffe05723a4f6e18f105e6dbc1"},{"file":"hub-payload-10.json","bytes":315152,"sha256":"c5a56836b24e3f38f364456a3354591b5f9a68432f9b1791b5caf031f141478c"}],"htmlSHA256":"1b22541daa8306a66df37c26744ced5635c1a04abf2518682c83e07bfb910d6b","version":42};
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
