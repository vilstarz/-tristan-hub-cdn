(async function(launchScript) {
  'use strict';
  const release = {"chunks":[{"file":"hub-payload-00.json","bytes":1000012,"sha256":"b5ea8066428d10aaac1bd2fdd108f5e8275242e7a5be6beaf0dcc83d3b678ff3"},{"file":"hub-payload-01.json","bytes":1000012,"sha256":"bea82d2e0fb3066e09ad7837a1675771b028a83ec7f43ad880712eea14419b77"},{"file":"hub-payload-02.json","bytes":1000012,"sha256":"bce2c65b2e75c945e0d8396cd807c760f412b4c8b803146741f47543363991a3"},{"file":"hub-payload-03.json","bytes":1000012,"sha256":"599bf3d551ac1f384eba4d5d4e9eb3fb5c45d5812834f3f2a8bc090acaedae8e"},{"file":"hub-payload-04.json","bytes":1000012,"sha256":"b8dc7f5251454cee791e0f864cc0ee6f806077cf1305055927059d0e76f29c9c"},{"file":"hub-payload-05.json","bytes":1000012,"sha256":"4605d6af5391a98dd105e416cb7625b5ed3fc67fccef028787ad9acae953b856"},{"file":"hub-payload-06.json","bytes":1000012,"sha256":"ec47e3fcbd29e856fa0eaadb4165ff912f568a3e5ca18ff2730bb390c1c6d045"},{"file":"hub-payload-07.json","bytes":1000012,"sha256":"4cb2d360ace13ff5666d8c8409a74e79c5970fbbf5c1a1bc2d1c0da83b41f545"},{"file":"hub-payload-08.json","bytes":1000012,"sha256":"03d44d8ab817836db2ef74429ffcc3f2643771fa01befb3b74be460510c72d74"},{"file":"hub-payload-09.json","bytes":1000012,"sha256":"f99e0a7d478a93af8a42ff09cb5d5cbf41116a0c1e0b321a1518f0d23570a458"},{"file":"hub-payload-10.json","bytes":1000012,"sha256":"01371e783bb94a0eff63d3dbc721cc181213717d1a5dd4c1427b44efc247b04e"},{"file":"hub-payload-11.json","bytes":79572,"sha256":"5bb56de2eed299b9891e0a0f33b13fbb65bef68e0891de822503a009bde63637"}],"htmlSHA256":"a78a4ede927522fc934e18e452a45d5a316106dff04ef6f9f61721394ac2fa9e","version":40};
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
