(async function(launchScript) {
  'use strict';
  const release = {"chunks":[{"file":"hub-payload-00.json","bytes":1000012,"sha256":"6c626622f0e6e3faec1e9865b3d37b73d27e1279ff17175b52ad52b801a6bd55"},{"file":"hub-payload-01.json","bytes":1000012,"sha256":"ad6746086da126d7233ab6cda3bb9d1f055e844160ed67967ed80325e24d3099"},{"file":"hub-payload-02.json","bytes":1000012,"sha256":"346397cde5cd332d93e7d0eeb38d08b4e0e67ba5d4d3c090f9aad72f9a4663c9"},{"file":"hub-payload-03.json","bytes":1000012,"sha256":"ba4c48bbdf008f512124ae12cbae994592f3eae521bd68860004bf4fadeec5aa"},{"file":"hub-payload-04.json","bytes":1000012,"sha256":"b666b375e56ba6a67fef7956432c1f18d57794c1a4e04d55d7957f8fc44a87f3"},{"file":"hub-payload-05.json","bytes":1000012,"sha256":"aa8e9dfffed284c4ebe7af381b98574a4681525e8f6d00cd7ccbbb7392473c6a"},{"file":"hub-payload-06.json","bytes":1000012,"sha256":"2ef720ab0afa03dedaa05b44940a68992b7822db7c2d105a0ba79e9aa1799769"},{"file":"hub-payload-07.json","bytes":1000012,"sha256":"259fa38a47b2b202718ce62436cded8758d0db6cf41daaeeeda7d1c9c5965fcd"},{"file":"hub-payload-08.json","bytes":1000012,"sha256":"a6677ddfda6ef3de4f289f66b40669e06c65f7e26f2e386314145bc75aeae010"},{"file":"hub-payload-09.json","bytes":1000012,"sha256":"bd3489b8b48d5eff9ddab576067b4944cbd28a14bce990c03df86e7b885d8a12"},{"file":"hub-payload-10.json","bytes":1000012,"sha256":"a97168f72f420dead1fb503a185ca406c4d58f96fe04656b52c8ec711e81478e"},{"file":"hub-payload-11.json","bytes":1000012,"sha256":"acfbb139c88feb710d2f5144c44bc43db724e013094b57f78ac74d46be9e89a7"},{"file":"hub-payload-12.json","bytes":1000012,"sha256":"07464e21dc31aed2dc5182f50b9e641ea710a10f9cd4152163ee81a0d857aa16"},{"file":"hub-payload-13.json","bytes":1000012,"sha256":"682ea86be0d9ee0c3c6880769ac0e9f0b559aaff97de657b7f38fb02831b76da"},{"file":"hub-payload-14.json","bytes":1000012,"sha256":"570630bb7ee735a75bc994a4694a87c07a9b387ed616720c79be7573b3eae677"},{"file":"hub-payload-15.json","bytes":1000012,"sha256":"f968c0e866723db38d8c2d53836c7db6df4921cccf07f6b692ee4892e2277032"},{"file":"hub-payload-16.json","bytes":1000012,"sha256":"7541ba1c73b3f485675004ebdcfd504c85a86b799645c633c3f548af8e13d150"},{"file":"hub-payload-17.json","bytes":1000012,"sha256":"1ed8f0c8cb706c1a0dc85ef45d22ca70239bfe722b14c174ae9ebe947145a25b"},{"file":"hub-payload-18.json","bytes":1000012,"sha256":"1bd7c06b477be8202e77554b8c6bc816aa8021c7b253fcbcc6e9fc9b2959e57c"},{"file":"hub-payload-19.json","bytes":1000012,"sha256":"d0a6c9e9097fd12c3c97ba0b914d62af00b0eafdd310ab083a48079024804b2d"},{"file":"hub-payload-20.json","bytes":1000012,"sha256":"3748b9d205e453e33f7c6763a5ec8d56d85ba19d4bc6a818fb8e502d41a65afa"},{"file":"hub-payload-21.json","bytes":1000012,"sha256":"d66848998b2300303a2da3d0495dbe6393849977a622c1f522af1f211d15d112"},{"file":"hub-payload-22.json","bytes":1000012,"sha256":"96f306f4108d7172c0eaa1fb16b9e92088fa0dfab7848ecccaf29493fce0083d"},{"file":"hub-payload-23.json","bytes":1000012,"sha256":"7e940f77f36084c847c3a01179a02236aac4368577882cd7850fdcf6bcf1dccf"},{"file":"hub-payload-24.json","bytes":1000012,"sha256":"bc5c9f3feab9dc3653598ee224eac58b05f17600f08f8b5ee8fd6ade7d1f1d81"},{"file":"hub-payload-25.json","bytes":1000012,"sha256":"ff70b4a2ae89e278d341b243ec15c11b5708f312dd5b921763c8cd46469534e5"},{"file":"hub-payload-26.json","bytes":1000012,"sha256":"9595166ff17a6819cb907bdeb003b04686ecaf9e0e7596f0a4475d937feca3e3"},{"file":"hub-payload-27.json","bytes":1000012,"sha256":"e99a9c6241c0ccc616888925a2186ff69f7b11308155f4548bb518ce0f25aa70"},{"file":"hub-payload-28.json","bytes":1000012,"sha256":"6bdb908c7eecc1265ae8e57a5cc5732fb42185ed88437c85608b3e27a7730e28"},{"file":"hub-payload-29.json","bytes":1000012,"sha256":"5bd60ec06620a9dd481ce085d0bb3473d9e43d560b17bce82c17379743e47061"},{"file":"hub-payload-30.json","bytes":1000012,"sha256":"3a6f8bba11124c99e7046e6a10b388f63d1aaa33785f51200bcca7ab2a9a6f47"},{"file":"hub-payload-31.json","bytes":1000012,"sha256":"c08299f942c28feb4f40ee53df2fd36dcedb85029710145f8720c806757ba2d7"},{"file":"hub-payload-32.json","bytes":1000012,"sha256":"09b02e09d468087f2c0c2040b4a17a9d77eabc1b073ed7562da257c1bc1ae5d7"},{"file":"hub-payload-33.json","bytes":655132,"sha256":"4ccd5c184cbcef575685546081163f7a7ce63aca45828aa4f16aa8a9823fe1bf"}],"htmlSHA256":"53e6a5c49881737f14f4e6a69d0e277303b5a991cac14661fe59a0e3eaf1c22c","version":59};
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
