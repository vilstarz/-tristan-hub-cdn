(async function(launchScript) {
  'use strict';
  const release = {"chunks":[{"file":"hub-payload-00.json","bytes":1000012,"sha256":"d79dbb3f9fe6f512bbd0486701b17b720a0ee2f61850a55da97aff4e4ee040d8"},{"file":"hub-payload-01.json","bytes":1000012,"sha256":"03d91c315d32f438d75c4b7f7c6ed88b942956bd4b3dc04768a753e60c1424b8"},{"file":"hub-payload-02.json","bytes":1000012,"sha256":"d9858e1812c65f28666c54fd1c43a84028ce0ccf77207d7c014dda8ce5c2eb6f"},{"file":"hub-payload-03.json","bytes":1000012,"sha256":"b6fa13ceb780e9db63701a0ad9e11d901d900d47b939778c412cc86d01665191"},{"file":"hub-payload-04.json","bytes":1000012,"sha256":"d9effc739cbafa1a800d2883b64051a89890e4ff6b394bb72fef151471f50144"},{"file":"hub-payload-05.json","bytes":1000012,"sha256":"be67993acde8cf663d06cc6993d4326a9e1c1f32be3344e3d61ce61ef9fef8e0"},{"file":"hub-payload-06.json","bytes":1000012,"sha256":"35df83b8eb29fc9d7ecf45d4e8c999ba207014e397e214bdddb7d9895d44dcc1"},{"file":"hub-payload-07.json","bytes":1000012,"sha256":"22d498199fd98a729f6c176a9a43f9c5555f690963db922ba9f710dd284b553b"},{"file":"hub-payload-08.json","bytes":1000012,"sha256":"b7155782aaea31573ef4234662b630105511b3077f33c251f52ca9b86d0da0f2"},{"file":"hub-payload-09.json","bytes":1000012,"sha256":"728939c2b02ad17e4ac5b3bc5c0a62ce2141c7b17a6fbdc223b859c7d5b1b1d1"},{"file":"hub-payload-10.json","bytes":1000012,"sha256":"5012384edfff80a0365103e9337044749dd9211a4ffb905a09e4abcc50b3d971"},{"file":"hub-payload-11.json","bytes":440492,"sha256":"e475d2233bec9c7cf103c5ceab8040855149a9f73a9dfbc291819dbae169aba2"}],"htmlSHA256":"b6753d1340393fb3428ebebd378f849a0b133b9da7ecc07437047fdf64de4d30","version":49};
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
