(async function(launchScript) {
  'use strict';
  const release = {"chunks":[{"file":"hub-payload-00.json","bytes":1000012,"sha256":"5d5f4941b5fb01a2793d58d57b1f3a986af512e292ac7a846233c4a11e3a5a73"},{"file":"hub-payload-01.json","bytes":1000012,"sha256":"03d91c315d32f438d75c4b7f7c6ed88b942956bd4b3dc04768a753e60c1424b8"},{"file":"hub-payload-02.json","bytes":1000012,"sha256":"d9858e1812c65f28666c54fd1c43a84028ce0ccf77207d7c014dda8ce5c2eb6f"},{"file":"hub-payload-03.json","bytes":1000012,"sha256":"838db3af755b2316713541d00af760876212b92349abcc638eeae83984bb4e85"},{"file":"hub-payload-04.json","bytes":1000012,"sha256":"9a3e700eefbc3ceee9c8bf119b5eb8f5aaaa7b330f8617835c3ed3b32ddd409e"},{"file":"hub-payload-05.json","bytes":1000012,"sha256":"b4de2aa63640675b533cda1db35e0d38922d49a4e33825b58391217c9f24eadc"},{"file":"hub-payload-06.json","bytes":1000012,"sha256":"e19ddec7abab3e390de2156a23d157440a3c90f1b4925099685b307503f6dd42"},{"file":"hub-payload-07.json","bytes":1000012,"sha256":"12f30818cedc7859039c999e84b4d7dc67e0ea770a2267138b0fcf962585052c"},{"file":"hub-payload-08.json","bytes":1000012,"sha256":"6d2949ef9a62ec4161d7499b9462d2f8734e9cdd98440f231825505e632be8f6"},{"file":"hub-payload-09.json","bytes":1000012,"sha256":"cf369626270dcf185b92e7a3106f95e5bc957203203d3a3c75ec54350cef7728"},{"file":"hub-payload-10.json","bytes":1000012,"sha256":"077ccefd8241f5b180c485de649d6f4916f4639315b468eaca37d9cf3c6c1748"},{"file":"hub-payload-11.json","bytes":393052,"sha256":"95f639fcb0959a69cb9f97abb37732200f6893ae822c2a575b4730aded93067a"}],"htmlSHA256":"d428a57691e3c431f5b8353e56bd593b7ea76f732ca5eeea9c878447c3cbd0a2","version":46};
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
