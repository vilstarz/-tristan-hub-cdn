(async function(launchScript) {
  'use strict';
  const release = {"chunks":[{"file":"hub-payload-00.json","bytes":1000012,"sha256":"b0d18650f8a6453d3668a5616242ae7a355f39e09b6c29f062f59342a7d94a2a"},{"file":"hub-payload-01.json","bytes":1000012,"sha256":"a65fc3ff6967d7da24075b71a3385a17d4b475905c6275cc078bd6b12ed873f5"},{"file":"hub-payload-02.json","bytes":1000012,"sha256":"dc58f99baab7adf20ded43d55f2e4e532de6c6e76a3eb0cd496f635a051baae9"},{"file":"hub-payload-03.json","bytes":1000012,"sha256":"57e576aad00d791e60c3819b819ab93ec2e144f698764c122e7b6eb4230e5f68"},{"file":"hub-payload-04.json","bytes":1000012,"sha256":"a97994c8f130263ae98ac43ffd6203d407b7ed651248e57a4b9cd31a3af9fb1a"},{"file":"hub-payload-05.json","bytes":1000012,"sha256":"c4407bfb1ad619a3c73427f2819c0f3ef69d26f59a52f72f9f3b8e221eed2336"},{"file":"hub-payload-06.json","bytes":1000012,"sha256":"e2e61059cffe6f1666e811dc19ccebc405879fb3665fec1acd3a5dda9f60b9d6"},{"file":"hub-payload-07.json","bytes":1000012,"sha256":"5e7fa4827d395cc6eeb7daf6848b255f021f8661c32bfe3e2178e059a31a9c64"},{"file":"hub-payload-08.json","bytes":1000012,"sha256":"443e6fa30c9247875daabc384aa9a41ad31b88a3e4efb76a068513b890784d55"},{"file":"hub-payload-09.json","bytes":1000012,"sha256":"adaf63558bf986cdec74cc6752aa6b3d1eb9f95e3fc8bbdf81c1244b434aa87e"},{"file":"hub-payload-10.json","bytes":364548,"sha256":"003dad187f7964ec5bc84bb129a9dbd331bc1517fae7a0e68114c42907fe4cbc"}],"htmlSHA256":"5b5ce95a12603db3bed56425fbd8987597d1d1003d3a872d23c7addd2e6a17c4","version":44};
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
