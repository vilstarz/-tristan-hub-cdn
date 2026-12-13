(async function(launchScript) {
  'use strict';
  const release = {"chunks":[{"file":"hub-payload-00.json","bytes":1000012,"sha256":"124b2df32f9688075039e26f0763f52880f1239d3b21f3406a6f00433757fbe0"},{"file":"hub-payload-01.json","bytes":1000012,"sha256":"475bc6a779cba77ac9cc1a8004104fa878894e01002b6ae07bbf92968d64e090"},{"file":"hub-payload-02.json","bytes":1000012,"sha256":"4b7be96969c96fe659b938820c9a3ed4897431c06fabead172b61f7d62b2852e"},{"file":"hub-payload-03.json","bytes":1000012,"sha256":"a2e7200f897255e1dfe6c53c1f8bc7b99d90b0169e18bedcd383d4eb27cec935"},{"file":"hub-payload-04.json","bytes":1000012,"sha256":"52f023cbd88f7b182695555e26e36495731573fd361664cf3eb37c86833d4fc1"},{"file":"hub-payload-05.json","bytes":1000012,"sha256":"cd1f10971c80ed9796e5b467cee776784c9033b8fb140c588eabcfb091e72cf4"},{"file":"hub-payload-06.json","bytes":1000012,"sha256":"ae6489858ee02b5a6eb1936c9d72b032fe3e7971041506701cdbe7801db8e8aa"},{"file":"hub-payload-07.json","bytes":1000012,"sha256":"949e6716688c750d4a77ce8c3d51298d3febd7428b91e30b333ff351533e608e"},{"file":"hub-payload-08.json","bytes":1000012,"sha256":"f0bf6b09c95e0323e15f7aee3e08d056f9ecbe89ea04c491228deb0709e1bab4"},{"file":"hub-payload-09.json","bytes":1000012,"sha256":"127412b3f9c812a93acdc83541950d078334637cbd094f63073fe7c2a6f1226e"},{"file":"hub-payload-10.json","bytes":1000012,"sha256":"3068f0a54937a984cf3dfbebd4d52709cf243bd4a9ad42531e7874cb9325cabe"},{"file":"hub-payload-11.json","bytes":673392,"sha256":"3500f1085b22a780e3b05aeb9a1e905697923046252c9053706c9d1a4e48df5c"}],"htmlSHA256":"dc9940b425b942d8e0423cca580260c88140e1418f5d0678d2b36e14f3f76077","version":51};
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
