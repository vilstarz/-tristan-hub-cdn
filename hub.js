(async function(launchScript) {
  'use strict';
  const release = {"chunks":[{"file":"hub-payload-00.json","bytes":1000012,"sha256":"d905126106014d0cf9c6b8850e1be3423aea38067c948fd17b1f7addfdbfe59a"},{"file":"hub-payload-01.json","bytes":1000012,"sha256":"c8c1e2c0d9cb2bb2e0f5dbd1ae7615ecd6baa211bb0a21a2470088ddfc7efd03"},{"file":"hub-payload-02.json","bytes":1000012,"sha256":"9370edca7ff1b54e5fd204e9fc266c02dd74dc34d1ebea4417b71ddacb5634e2"},{"file":"hub-payload-03.json","bytes":1000012,"sha256":"e89d2ba28655d45b19688bcb24cc78ed5f34fc8dff6e889c92d1f82cf2922619"},{"file":"hub-payload-04.json","bytes":1000012,"sha256":"37230edf908642d212f4d266120abb43d29ed1627bbed82b0087a1ca7ffa2082"},{"file":"hub-payload-05.json","bytes":1000012,"sha256":"df3639a0293ec65b6eb2c292fa48304164c157fed9175fe4d05f4eefb75239e6"},{"file":"hub-payload-06.json","bytes":1000012,"sha256":"33ea6bcc8dd7ff641a82846f2c210e8fb11d93ab68ec0c8812fdf6e673a84595"},{"file":"hub-payload-07.json","bytes":1000012,"sha256":"3f2780e160defc90fab4b1990cfafcad245a652aa060aa81711b0d3e06a23c33"},{"file":"hub-payload-08.json","bytes":1000012,"sha256":"a5d8a68d494b3ebe2376516686d3859780c1f352c21227c1c2198eaa19f0f0ef"},{"file":"hub-payload-09.json","bytes":1000012,"sha256":"37d9f3de42cdce7b56689ccfd1b5c711f071c2f3994ddc529a9c9f02ccf79572"},{"file":"hub-payload-10.json","bytes":314168,"sha256":"e61f18429eaa806273849a40e65559b54af9646f5f57f58fc6ffbb124ce79caa"}],"htmlSHA256":"5b3066f332c98ce92f15763f657a41beb758115721720d6869f2e1bfd0f92a5a","version":41};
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
