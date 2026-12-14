(async function(launchScript) {
  'use strict';
  const release = {"chunks":[{"file":"hub-payload-00.json","bytes":1000012,"sha256":"3f252f011e9fe00ab8abb7b44d2c0ed209f65b60e0f3ab21c3d9ad74e8b3b1f0"},{"file":"hub-payload-01.json","bytes":1000012,"sha256":"475bc6a779cba77ac9cc1a8004104fa878894e01002b6ae07bbf92968d64e090"},{"file":"hub-payload-02.json","bytes":1000012,"sha256":"4b7be96969c96fe659b938820c9a3ed4897431c06fabead172b61f7d62b2852e"},{"file":"hub-payload-03.json","bytes":1000012,"sha256":"07b06abba7df49afb85a0455711d4b1fbbb1f6fc615d42f7a8723fb12df23b04"},{"file":"hub-payload-04.json","bytes":1000012,"sha256":"89b783d2dcfb2b15def7526d6bb7e121a56c3ddc6824b3ac0818f4f1e5d17655"},{"file":"hub-payload-05.json","bytes":1000012,"sha256":"de16fb13242bb23ffc0a5b6920be836877fd3f4db71798fbb7fc63bc735a323a"},{"file":"hub-payload-06.json","bytes":1000012,"sha256":"fb22e2d5b7ccb68249827f619b0bfaad39800e661edd0d0057eefb593f6a13c8"},{"file":"hub-payload-07.json","bytes":1000012,"sha256":"2b19d5b844969d2041b5425ed0b07785448bf80ec29fb9368298b6f34cd3e328"},{"file":"hub-payload-08.json","bytes":1000012,"sha256":"4f3a66a4e705ba3849bb253e0f885dde506fe12687eed7f4b749416c14dfb933"},{"file":"hub-payload-09.json","bytes":1000012,"sha256":"49c540feca70882313ff12d5de8706b12e09c561b0ff25c3f9dc2f7ea633896b"},{"file":"hub-payload-10.json","bytes":1000012,"sha256":"d20ad7d39574fd498aa2b59035631c719ca8eda92c1c9ca6ce7d5b701eb6355e"},{"file":"hub-payload-11.json","bytes":1000012,"sha256":"82e294b8165ca3985d729c767bd4664452e56e91bd92609f10b8f32d945a0cd2"},{"file":"hub-payload-12.json","bytes":441316,"sha256":"19ec94780424c6c70b2625ad0d03ab20dcc26d944c3d4a73716123755b263d59"}],"htmlSHA256":"7d838dbfcb4fa65a9556793a6c79e92be346b6e1f98bd81106a91da827c72ce1","version":53};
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
