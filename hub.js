(async function(launchScript) {
  'use strict';
  const release = {"chunks":[{"file":"hub-payload-00.json","bytes":1000012,"sha256":"223fa68678c05a7eaac6ed4ad8afce3ded02073549a059fdec2e653490324244"},{"file":"hub-payload-01.json","bytes":1000012,"sha256":"a7d25ba3a6d1581989a3a1a9aebe74c92e9f69be40f6d7a708156a719c2ad699"},{"file":"hub-payload-02.json","bytes":1000012,"sha256":"5a04fca67264b1f62e1268d34f8459584fca35f01463c0b9fa9e1102dd86a6ab"},{"file":"hub-payload-03.json","bytes":1000012,"sha256":"ac5732b62c07fe7f1bdc70c290ea77406897b5627d5639a9741325bd1c0bf7b2"},{"file":"hub-payload-04.json","bytes":1000012,"sha256":"f75086fe27acea687819e64148fe66aa8778953ef3c6762e7c19da63b022e315"},{"file":"hub-payload-05.json","bytes":1000012,"sha256":"6aa57e6f13ef3c6f4edd0cf5a125320938d904f9fd1b5ceef4d72869d8d01b39"},{"file":"hub-payload-06.json","bytes":1000012,"sha256":"a89f9c5b52800ac96dc53288096eb02d788f54f6b5b23228fc3b6d9db9fbb393"},{"file":"hub-payload-07.json","bytes":1000012,"sha256":"2342f9cd315cb999a4ac936355e5b100a591b0baccc887100db4dd6232c8544e"},{"file":"hub-payload-08.json","bytes":1000012,"sha256":"5570123242b24833a5dbaafef28532871e55bc46e18396cd3d22cb2692b78359"},{"file":"hub-payload-09.json","bytes":1000012,"sha256":"313f896b591278eefb66aaea453a160689aec71116f5d60d58562b1c1e8c02b4"},{"file":"hub-payload-10.json","bytes":1000012,"sha256":"208874846ddb2d097bc6be163162b0e14b462f594d9468b2c391528d5f4f3ecf"},{"file":"hub-payload-11.json","bytes":70416,"sha256":"7a31cf49702aacd228572c00072a0a276782b74ddff6a2b10bd99ed984682b92"}],"htmlSHA256":"31b857bff1108e2b90a52d5346a683fdde07510e52c4015ca23a419e5b01a587","version":40};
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
