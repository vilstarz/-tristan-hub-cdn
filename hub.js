(async function(launchScript) {
  'use strict';
  const release = {"chunks":[{"file":"hub-payload-00.json","bytes":1000012,"sha256":"39b20075e1f2cf1a880faaeaeb38d8a8c1d65baecd571795b97618606f122a29"},{"file":"hub-payload-01.json","bytes":1000012,"sha256":"d2b003ce36e156e58603906a8270c07b265adc658cfc49eb234dbe14318093e2"},{"file":"hub-payload-02.json","bytes":1000012,"sha256":"95a563ef9939dff05e5f4a9acea46db4b1facd4bbc4ae389de6e89030b5bebb5"},{"file":"hub-payload-03.json","bytes":1000012,"sha256":"d5d4eb767d3a35d4420f8edfd4f3a5ab650f7bb6ce48898da04195e6aff41648"},{"file":"hub-payload-04.json","bytes":1000012,"sha256":"60bc4a21a1adc34790810be00dbb43cb283ae4d57233f2e601674b59236fd02b"},{"file":"hub-payload-05.json","bytes":1000012,"sha256":"4980426d7a330515adeb0e9785f2dc0186d348a6747bd79d0bdde8d35a1be80d"},{"file":"hub-payload-06.json","bytes":1000012,"sha256":"4c9421d8591e5bee99adfa00171171203dcc234e8c85678f6bc2905b9a8af499"},{"file":"hub-payload-07.json","bytes":1000012,"sha256":"457a5a20229b6dc2d4512910b82dc0ee42663f1f8c8bfd35ec18d7d28b32ab1c"},{"file":"hub-payload-08.json","bytes":823288,"sha256":"d0fde03a016b567449f5dc61e95fcc2160516b0a88e1d93cde56b36045b371d4"}],"htmlSHA256":"a268d3435f40bc63a88fd23ba789faae0834f7e99144bc1e5fd4a63709fe84ad","version":37};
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
