(async function(launchScript) {
  'use strict';
  const release = {"chunks":[{"file":"hub-payload-00.json","bytes":1000012,"sha256":"8a3487ace3d239a99ad558392931bdf46eea76aa9145c2e2c9edf05b6328b222"},{"file":"hub-payload-01.json","bytes":1000012,"sha256":"03d91c315d32f438d75c4b7f7c6ed88b942956bd4b3dc04768a753e60c1424b8"},{"file":"hub-payload-02.json","bytes":1000012,"sha256":"d9858e1812c65f28666c54fd1c43a84028ce0ccf77207d7c014dda8ce5c2eb6f"},{"file":"hub-payload-03.json","bytes":1000012,"sha256":"ab5b6c8faeaf5ef21e95968e40fe922d7de6d2be8b94cb2e6b96d794f1e126b8"},{"file":"hub-payload-04.json","bytes":1000012,"sha256":"e664a013a2ef77b56d84767327090291c969c886e3c4199a378d99389a8108eb"},{"file":"hub-payload-05.json","bytes":1000012,"sha256":"d247ff4d839a8e21c471d6c5c65417dafb1a8fa6f8f3f4fd8be1ccf1fb716a9d"},{"file":"hub-payload-06.json","bytes":1000012,"sha256":"bc6327ba18e3f3131617ecf599b314f22935d3c6700af766f8a1bde14909fef2"},{"file":"hub-payload-07.json","bytes":1000012,"sha256":"f9c46b7572d0fff1747ad253382a8ab18a2110071425dde6dea5efff509feec2"},{"file":"hub-payload-08.json","bytes":1000012,"sha256":"7b011f750506bd8565ebaf7da93fac6c632613753a09d29df07271ba76143966"},{"file":"hub-payload-09.json","bytes":1000012,"sha256":"93b97d7f6dc054ecb82f131e8763abdc2bf7f6d302a8264a1714826fafed8a07"},{"file":"hub-payload-10.json","bytes":1000012,"sha256":"8b28fe9ca6ac0de261d8f7f918aaef10a031c76319878b1db8f6d67fa0f12217"},{"file":"hub-payload-11.json","bytes":424972,"sha256":"94b429e284142f83bed885f4974ec2f413b52ae3d7b5ed8b2e417aa74d26e6a8"}],"htmlSHA256":"dfc6215a9953f315dc41508cae934db1f81ebd79a8fcfedf6ad071ec4cc27c52","version":48};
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
