(async function(launchScript) {
  'use strict';
  const release = {"chunks":[{"file":"hub-payload-00.json","bytes":1000012,"sha256":"1204da93311840408040ad2f8dae89807e887ad7be4f029e3011c0170175f6c6"},{"file":"hub-payload-01.json","bytes":1000012,"sha256":"66694b266812b07769043bb4b77dc7ee1ff5590744d980f6e456ba3aab2749c7"},{"file":"hub-payload-02.json","bytes":1000012,"sha256":"73170e9dd1514006d61436f86babf94459527ff4b0e71226eec40a1432127336"},{"file":"hub-payload-03.json","bytes":1000012,"sha256":"b93ec8e849689395e039dadf8d3c8d898f038f311748835d2908a0da13845753"},{"file":"hub-payload-04.json","bytes":1000012,"sha256":"75d8677ad8719109b855fe4ac8e45cd77e4610ef653ee68a60f4652a7242d987"},{"file":"hub-payload-05.json","bytes":1000012,"sha256":"5bb0b8032fe575738d0d46acccdcb002e6defff42d398345788168847666c224"},{"file":"hub-payload-06.json","bytes":1000012,"sha256":"b01c3091cec7ad8faa488352216c122695ebd2cd46f85ad1a875992ff53f6380"},{"file":"hub-payload-07.json","bytes":1000012,"sha256":"6c7aee21b0cbfa9722bb398dc481693e91c74abbb8843efe5e431bda2ba092b6"},{"file":"hub-payload-08.json","bytes":547792,"sha256":"72a2a24592ce080d345405a4935b6778e93e8d21d37e80e79bbc28651d19c48f"}],"htmlSHA256":"48b55c843046fe2de5ea35fc171a3b68f63885eadafd808e25f3d523b0fbbc7d","version":35};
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
