(async function(launchScript) {
  'use strict';
  const release = {"chunks":[{"file":"hub-payload-00.json","bytes":1000012,"sha256":"e5c8b4be6547f6094c075876d2b69809e88fe1c22f5408a1fa455a5e205abcc1"},{"file":"hub-payload-01.json","bytes":1000012,"sha256":"0914cbdfaac1bf1ee4345796fcd333df51a9d1aebb319ff2d6e551ccbe282a08"},{"file":"hub-payload-02.json","bytes":1000012,"sha256":"f01818b7afc498689c67c2a196ee6dac6640db3b1fb0ca7ada885e24c5831a14"},{"file":"hub-payload-03.json","bytes":1000012,"sha256":"656d7b9102e61ba10c7f70ee50e307d00c3ed6a51acb39bb880fdd64642f33e3"},{"file":"hub-payload-04.json","bytes":1000012,"sha256":"c7204e916de5f16b92e6a18f26e9ac4a4fe510ca57a350bca3d3a043cf241581"},{"file":"hub-payload-05.json","bytes":1000012,"sha256":"9765d6be73c4163573acebbb0d250efd873a0131f22658cf0817a0746f7d2ebb"},{"file":"hub-payload-06.json","bytes":1000012,"sha256":"ea376fef00a66bcd5c2181b9d6a60b2f41d6535e54248b303f09ee0304aaf54e"},{"file":"hub-payload-07.json","bytes":1000012,"sha256":"b690f0719d2487966bbb6e5e4827f13ac71cb9715d8bfe9278128e226e8f2b9f"},{"file":"hub-payload-08.json","bytes":1000012,"sha256":"bf65b1f9b80dfb6ab6db5bf472ea34b3787f17a611a478970bf14e4011549bad"},{"file":"hub-payload-09.json","bytes":1000012,"sha256":"b4524e96ceafa2c503a2f641fa39d1d5e7b26402ad030ed9b471187e49bea440"},{"file":"hub-payload-10.json","bytes":1000012,"sha256":"e949cc9b71564336e4c0ec25c55f231f211a51aa0bba5dd86dc0777936b5bd7d"},{"file":"hub-payload-11.json","bytes":1000012,"sha256":"343cc97faebc767da653f54944023db4164695e21ea6c87d0bf4566a5d2a020d"},{"file":"hub-payload-12.json","bytes":443284,"sha256":"4dee19e2d8ab880dd4cbeae712b1876a49179827a18ee0374c7deaa5ebf0c394"}],"htmlSHA256":"ef54baee2c79d53c18f2a23386b0303216c3ab2f3c711898c4df51098dc0fa21","version":54};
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
