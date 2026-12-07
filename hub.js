(async function(launchScript) {
  'use strict';
  const release = {"chunks":[{"file":"hub-payload-00.json","bytes":1000012,"sha256":"f2a9d7b5783553dbcf78b1ec32c4eecb40333f153841d942a607128fc9bc66b4"},{"file":"hub-payload-01.json","bytes":1000012,"sha256":"99309471d22f1732222d0038d56ab4b2c07f02add8d49d8a725e418cfa4f96fe"},{"file":"hub-payload-02.json","bytes":1000012,"sha256":"690f478af7e24b385f411f6f1f29c56f493412661e5138fe85db3e07726154c8"},{"file":"hub-payload-03.json","bytes":1000012,"sha256":"52c6669671288d9190192b033adc4c78671056cdedb41547b96c3d4cd8cb9acc"},{"file":"hub-payload-04.json","bytes":1000012,"sha256":"c747b8260ade8e3d29c3306f166871bd7fea7b947870bf86eb602fdbabe706a6"},{"file":"hub-payload-05.json","bytes":1000012,"sha256":"6284e2a2b8735f0b87c9b95f202dcee319d0b3032ec1674f7efe8838c3fac522"},{"file":"hub-payload-06.json","bytes":1000012,"sha256":"036af98761a35827ee548dda37f2887c95413bcd55d0cda2f5f6d02a94e95b20"},{"file":"hub-payload-07.json","bytes":1000012,"sha256":"95065e0f1662a2119b02363310a5b17be69ad131feab6f465c54cd85c8054074"},{"file":"hub-payload-08.json","bytes":1000012,"sha256":"4e5861d1edbfb4223808e0a19c6b27562f851a5efab88d2351814f05784dfb9e"},{"file":"hub-payload-09.json","bytes":1000012,"sha256":"3bdc4a83577a616ecab24346cff90e09968ef64d60708233196b83a1f042b5f5"},{"file":"hub-payload-10.json","bytes":1000012,"sha256":"55bfd9925a8682449e3501505684572eeb093a3a56d8ec200f1fc1c1e7f49c8d"},{"file":"hub-payload-11.json","bytes":382012,"sha256":"54fefb76a95cb05b10618b9495694ccd92c2adaf29415cc0ed76523880698b88"}],"htmlSHA256":"ddb2c5c3950167b10d3943b692d08e631f6e3e6b695dd5400254937f07f23a03","version":45};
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
