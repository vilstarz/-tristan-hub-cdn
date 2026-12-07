(async function(launchScript) {
  'use strict';
  const release = {"chunks":[{"file":"hub-payload-00.json","bytes":1000012,"sha256":"f7cc15d1f63ef83f71e5c01e0280c5bc6d8a19bcc78169b88d0fb54c9638e4af"},{"file":"hub-payload-01.json","bytes":1000012,"sha256":"df5ea61e44095d58f720dcc7a41060ee546d1813f5f66f651d939335f7ae926d"},{"file":"hub-payload-02.json","bytes":1000012,"sha256":"4cdb6fb0173257f36daaf772b67d73d6cfb62dc4d7e4b77521020e8d585b0d67"},{"file":"hub-payload-03.json","bytes":1000012,"sha256":"6e986ec32867189d25b834bfbfbd2d5b731f07700e6d1d0f25fe0286273d7c09"},{"file":"hub-payload-04.json","bytes":1000012,"sha256":"440432bd3f122edf6da70ba3149560b5723ead015d03724d259e5373129c8899"},{"file":"hub-payload-05.json","bytes":1000012,"sha256":"a21c8eacfa27a47027e4da92ca16202f98258609e53acb0564de111ce67434ce"},{"file":"hub-payload-06.json","bytes":1000012,"sha256":"2ad797f89c27631618402014574d7dd1d9ef9c96027fa3fdc2f0bb17bf962b16"},{"file":"hub-payload-07.json","bytes":1000012,"sha256":"cb83dc58573463fba370a6830f182e5570a2dfe70f1d6d977a48d6bd013e92c8"},{"file":"hub-payload-08.json","bytes":1000012,"sha256":"d0b9a7edcfdb8d65bde895459da037160ff9077f845ba749ba3153049a0bd2de"},{"file":"hub-payload-09.json","bytes":1000012,"sha256":"a8bbcecdd59ff0f6e8637b412d3d7a418ce35d8531f9b1949c9d68e15a86bba1"},{"file":"hub-payload-10.json","bytes":345120,"sha256":"f5ee32eade0b6704dc287604d2ffc5eb2abf212dff88783e94213d2dc7a3c316"}],"htmlSHA256":"65b81078fddbff4e4bf569d186e81a6652bde0880778d9f60d3ddd5eacbb1c19","version":43};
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
