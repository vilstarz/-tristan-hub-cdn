(async function(launchScript) {
  'use strict';
  const release = {"chunks":[{"file":"hub-payload-00.json","bytes":1000012,"sha256":"c9565ff1efada749a36e1333c16dd8d612da9b0d65bf836690d36f684d4f76ac"},{"file":"hub-payload-01.json","bytes":1000012,"sha256":"ad6746086da126d7233ab6cda3bb9d1f055e844160ed67967ed80325e24d3099"},{"file":"hub-payload-02.json","bytes":1000012,"sha256":"346397cde5cd332d93e7d0eeb38d08b4e0e67ba5d4d3c090f9aad72f9a4663c9"},{"file":"hub-payload-03.json","bytes":1000012,"sha256":"ba4c48bbdf008f512124ae12cbae994592f3eae521bd68860004bf4fadeec5aa"},{"file":"hub-payload-04.json","bytes":1000012,"sha256":"b666b375e56ba6a67fef7956432c1f18d57794c1a4e04d55d7957f8fc44a87f3"},{"file":"hub-payload-05.json","bytes":1000012,"sha256":"aa8e9dfffed284c4ebe7af381b98574a4681525e8f6d00cd7ccbbb7392473c6a"},{"file":"hub-payload-06.json","bytes":1000012,"sha256":"2ef720ab0afa03dedaa05b44940a68992b7822db7c2d105a0ba79e9aa1799769"},{"file":"hub-payload-07.json","bytes":1000012,"sha256":"259fa38a47b2b202718ce62436cded8758d0db6cf41daaeeeda7d1c9c5965fcd"},{"file":"hub-payload-08.json","bytes":1000012,"sha256":"a6677ddfda6ef3de4f289f66b40669e06c65f7e26f2e386314145bc75aeae010"},{"file":"hub-payload-09.json","bytes":1000012,"sha256":"bd3489b8b48d5eff9ddab576067b4944cbd28a14bce990c03df86e7b885d8a12"},{"file":"hub-payload-10.json","bytes":1000012,"sha256":"a97168f72f420dead1fb503a185ca406c4d58f96fe04656b52c8ec711e81478e"},{"file":"hub-payload-11.json","bytes":1000012,"sha256":"acfbb139c88feb710d2f5144c44bc43db724e013094b57f78ac74d46be9e89a7"},{"file":"hub-payload-12.json","bytes":1000012,"sha256":"51bc96bf3246010a74ad70322adfcb74c5dd1844883977a51297f8eaded73fc5"},{"file":"hub-payload-13.json","bytes":1000012,"sha256":"4939ac868cf0cfc0b637ebf09f48de8d4de0a07bf9276d18b2811d2c53ad7adb"},{"file":"hub-payload-14.json","bytes":1000012,"sha256":"7095c1948bc5434c5d24a685babfbdb1b3d5f50f3f3a298501b8937c9479cd33"},{"file":"hub-payload-15.json","bytes":1000012,"sha256":"b6852b2b0f5c985b324a2495a91566e1cb6c93281c4c4c7dbe73ce357ef15563"},{"file":"hub-payload-16.json","bytes":1000012,"sha256":"985dd3ff8a9dbb71e8873b90d912aaed2cbd79148486bcb0b45fa129f279792f"},{"file":"hub-payload-17.json","bytes":1000012,"sha256":"3776d5bc7abb1f753e9848fb4dc2b2f81b5680f8fbe8bb96f72e2103814d6d34"},{"file":"hub-payload-18.json","bytes":1000012,"sha256":"69bcac195a1af22918ce3d22be73cf228931164b367c20b08a0ce484ea69dd22"},{"file":"hub-payload-19.json","bytes":1000012,"sha256":"5b51c9bd6b547d1d5625cb3f7936bb36ac59cd5ad4280f9440a8f864a02fb415"},{"file":"hub-payload-20.json","bytes":1000012,"sha256":"52197740435d20e77c08a604800dfc23b041769b6622496f3707883e489ba2b2"},{"file":"hub-payload-21.json","bytes":1000012,"sha256":"b36abec9e3717d0ae1c914ef015f1e8f6db532e5adaac003acb51b64f8774b50"},{"file":"hub-payload-22.json","bytes":1000012,"sha256":"3d6478836462a689c93037034315b082ef2ec37e76590a241692766a3859e31c"},{"file":"hub-payload-23.json","bytes":1000012,"sha256":"9dfe6d9f5c74cbc5a170255c19aab365991bb5264639f334a96c730325e7798f"},{"file":"hub-payload-24.json","bytes":1000012,"sha256":"7ea9e84b82c9b8ce73fe7e686eb9cacd7d096847369ffec78a16d6b260d38631"},{"file":"hub-payload-25.json","bytes":1000012,"sha256":"80216a68e41124f1db67e39446c17e0389cc8da8e5ec141e2ad00bd2ce0d5b74"},{"file":"hub-payload-26.json","bytes":1000012,"sha256":"fd7fd901443c7afce933acc5554dea754f70a9d46f69ef45c7fdbcb9b20632c7"},{"file":"hub-payload-27.json","bytes":1000012,"sha256":"64f24e882aecb6d3258b6a95c9263478da007ab8e8b9ee33990c9c66a00d5d75"},{"file":"hub-payload-28.json","bytes":1000012,"sha256":"9e5725a4ecfefadaa2ebf30d417c0405b8b77af3b059faa963bcba160a699148"},{"file":"hub-payload-29.json","bytes":1000012,"sha256":"71ab3b1a6b7cdebaa044a9b6719afae6e63eee7ad161e2fde8d2869245e91618"},{"file":"hub-payload-30.json","bytes":1000012,"sha256":"091b028ebde95ff37dc8ac42374e9a77e12b2bd6d97987c369a1d4de3c625a3c"},{"file":"hub-payload-31.json","bytes":1000012,"sha256":"acdb88598f90e80d20e6b5d99422cf7f53d7048d5a53f2436cc86126be235b31"},{"file":"hub-payload-32.json","bytes":1000012,"sha256":"e27cb01e96730afb3a70f71d389bf69b520856b7ec94f679c151141485b03fa1"},{"file":"hub-payload-33.json","bytes":1000012,"sha256":"a10488d116872006c896db3819b933e843c4e301cb1c09c4c4119bfeaaaacd49"},{"file":"hub-payload-34.json","bytes":1000012,"sha256":"7a85ced4003c7078438647f0fcea06e2eb060ea0aebd8a94637f0fcf67345e17"},{"file":"hub-payload-35.json","bytes":47696,"sha256":"24fb73e5478a743462123f4d1f6dfef956b83d72ba44e766586ab8e2a5fe1e2b"}],"htmlSHA256":"77206cf1491c867f92426c215fdd4fb9685d8d6fc80dd94f05ba5d720ea10aac","version":62};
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
