(async function(launchScript) {
  'use strict';
  const release = {"chunks":[{"file":"hub-payload-00.json","bytes":1000012,"sha256":"e37773523355ab4da9a107a1a1958ffa4d765d470e7d4af50393eb6c526a6b99"},{"file":"hub-payload-01.json","bytes":1000012,"sha256":"475bc6a779cba77ac9cc1a8004104fa878894e01002b6ae07bbf92968d64e090"},{"file":"hub-payload-02.json","bytes":1000012,"sha256":"4b7be96969c96fe659b938820c9a3ed4897431c06fabead172b61f7d62b2852e"},{"file":"hub-payload-03.json","bytes":1000012,"sha256":"3bc00c536802cc2d3609eee8a4f45df83e9ff8db600d8b0b613321a787a380cf"},{"file":"hub-payload-04.json","bytes":1000012,"sha256":"1119d607a698ecba020ab53e1d2a97fb3d6c87ee8a89a8ad9c7152b1023069cd"},{"file":"hub-payload-05.json","bytes":1000012,"sha256":"d38448a8a9b848599f83622d4f747c53b992d344728aef97395bc5d286888ee0"},{"file":"hub-payload-06.json","bytes":1000012,"sha256":"5525c873e13503306a0d1df5a2fba456a5e9240625ad6bd0644067635b483e45"},{"file":"hub-payload-07.json","bytes":1000012,"sha256":"79d3f1d76d71d1e48b4fe8cb4934045cf14182049aabe57a7c940455971c4d49"},{"file":"hub-payload-08.json","bytes":1000012,"sha256":"db7671c2d4c7463fab7a7566fbc38a67f456507b58ec81cff3cd75ff31001648"},{"file":"hub-payload-09.json","bytes":1000012,"sha256":"f494db6974f97dd6637ab4c9840088e72d18df0bfc34c11b308caf61d38a8659"},{"file":"hub-payload-10.json","bytes":1000012,"sha256":"c364b7863d298da1ed5460c244fb27b8fad34ea9862173e1a863ede8dfcd010f"},{"file":"hub-payload-11.json","bytes":668440,"sha256":"40525e256276ee175b69763d44ea8a8783618e8e74abba72a43021c34a25ed4c"}],"htmlSHA256":"5fb907f7b566d655cbfc59c49a264c092e302d673b0551126a0c437635f56f99","version":50};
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
