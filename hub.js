(async function(launchScript) {
  'use strict';
  const release = {"chunks":[{"file":"hub-payload-00.json","bytes":1000012,"sha256":"0c913a08ef9bc5d30796732bce74193b89baadf869077b90510cfa3f71c1009c"},{"file":"hub-payload-01.json","bytes":1000012,"sha256":"03d91c315d32f438d75c4b7f7c6ed88b942956bd4b3dc04768a753e60c1424b8"},{"file":"hub-payload-02.json","bytes":1000012,"sha256":"d9858e1812c65f28666c54fd1c43a84028ce0ccf77207d7c014dda8ce5c2eb6f"},{"file":"hub-payload-03.json","bytes":1000012,"sha256":"8f6f914277a1f221bf0b2f7bf22d739670aeba72aa25728dc171012d883b64c9"},{"file":"hub-payload-04.json","bytes":1000012,"sha256":"abfeafbd61b42fa711a0f690b760fe46b06a7afa92cdc82d3f1f2a5a9b63685d"},{"file":"hub-payload-05.json","bytes":1000012,"sha256":"12ae0b5d5f5e3d829ab54fd0e93753540609473c3df366f5a8149c89582be5e8"},{"file":"hub-payload-06.json","bytes":1000012,"sha256":"0e1b5b2160ef21b34cf71e82fa662733d17b11a3deba7bcd6ae81788c27e9896"},{"file":"hub-payload-07.json","bytes":1000012,"sha256":"725389b2846fb22bda8aec5a61c5aff0a5b2261e2705619e293a695f9932ee1c"},{"file":"hub-payload-08.json","bytes":1000012,"sha256":"cf4d9752c6549b9e72eafac43382859506a183ce8ddf1ade415611e0d0243bf9"},{"file":"hub-payload-09.json","bytes":1000012,"sha256":"d7275a9c408edaac95af70a342df8681f27d46eb7e25f39cc2f45b21b33cf2d3"},{"file":"hub-payload-10.json","bytes":1000012,"sha256":"582a83719fb01adc348a351a3220f9120e6ae444ac4154ace6aa969854b14dfd"},{"file":"hub-payload-11.json","bytes":417112,"sha256":"971020c293ecbb92b128f0c2cb7768f595960d7c8fa22257f592d8b6d67d2bbb"}],"htmlSHA256":"68ed5169ab7c51f4af0d28ab3f773492cd5b4638d275f7d1082fd76d347d7869","version":47};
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
