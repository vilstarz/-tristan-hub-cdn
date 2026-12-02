(async function(launchScript) {
  'use strict';
  const release = {"chunks":[{"file":"hub-payload-00.json","bytes":1000012,"sha256":"655e8b246d5820d99b1e4cc7e43a1ab685fec83d7bf0f5e3c20619601abb1b6a"},{"file":"hub-payload-01.json","bytes":1000012,"sha256":"e33c6f4d2ce9c07c83e929c22a2f74eafe788e0a53c02cd8f8fc15c17ac43a9b"},{"file":"hub-payload-02.json","bytes":1000012,"sha256":"bbb6701ece4cf9b384d134a5becef5f8409942e69edb0b9c8b498ce4ecf2d021"},{"file":"hub-payload-03.json","bytes":1000012,"sha256":"49dbc136cbaf96c91c0f38b9a29e02e8654c974ffd04b38ca034294c7e42406d"},{"file":"hub-payload-04.json","bytes":1000012,"sha256":"2edd6746b463fc32d60bc420c503295aac82e157f38e8b4e132e5277b0aef1b4"},{"file":"hub-payload-05.json","bytes":1000012,"sha256":"0a9fccd604b61de137ff3779bab403c6156602dbba654e444c76ba3bc8328007"},{"file":"hub-payload-06.json","bytes":1000012,"sha256":"1d11b58406b1d9104339828055751600fcc10aecb37d42e61c06d55e59a1c1ac"},{"file":"hub-payload-07.json","bytes":1000012,"sha256":"14483fc72108f167a561452537149a786fd15db6baf6cbc4b7f1e2c5b6d613a7"},{"file":"hub-payload-08.json","bytes":663216,"sha256":"7b9b70f617198e152d606de4f34d904a2edd5324e55c5af358cee798cd366695"}],"htmlSHA256":"cac7ae6ab987de3d84c197bb2a32b4c5576dfccfc2760daf4d6024af71bd7477","version":36};
  const base = new URL('.', launchScript.src);
  const credentials = {gemini:launchScript.dataset.geminiKey || '',puter:launchScript.dataset.puterToken || ''};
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
    if(credentials.gemini || credentials.puter) {
      const match=html.match(/(<script type="application\/json" id="hub-data">)([\s\S]*?)(<\/script>)/);
      if(!match)throw Error('The hub app bundle is missing.');
      const data=JSON.parse(match[2]), study=data.apps.find(app=>app.id==='study');
      let source=new TextDecoder().decode(Uint8Array.from(atob(study.html),c=>c.charCodeAt(0)));
      for(const [name,value] of [['GEMINI_API_KEY',credentials.gemini],['SHARED_PUTER_API_TOKEN',credentials.puter]]) {
        const marker='const '+name+" = '';";
        if(!source.includes(marker))throw Error('The AI connection configuration is missing.');
        source=source.replace(marker,'const '+name+' = '+JSON.stringify(value).replaceAll('<','\\u003c')+';');
      }
      const encoded=new TextEncoder().encode(source), blocks=[];
      for(let i=0;i<encoded.length;i+=32768)blocks.push(String.fromCharCode(...encoded.subarray(i,i+32768)));
      study.html=btoa(blocks.join('')); study.bytes=encoded.length;
      html=html.replace(match[0],match[1]+JSON.stringify(data).replaceAll('<','\\u003c')+match[3]);
    }
    clearTimeout(timeout);
    document.open();document.write(html);document.close();
  } catch(error) {
    controller.abort();
    status.textContent=error.name==='AbortError' ? 'The hub download timed out. Check your connection and reload.' : error.message || 'Could not open the hub.';
  } finally { clearTimeout(timeout); }
})(document.currentScript);
