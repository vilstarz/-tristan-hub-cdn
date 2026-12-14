(async function(launchScript) {
  'use strict';
  const release = {"chunks":[{"file":"hub-payload-00.json","bytes":1000012,"sha256":"31993cf6ca5bc3fd02aa79ccd4fe0d895bf7ad5588bcd7d28ced675f437630d3"},{"file":"hub-payload-01.json","bytes":1000012,"sha256":"bbd7024580f769de1f427d3bfd3e5ca73962846f2fea679cdb28bd3001cda4d0"},{"file":"hub-payload-02.json","bytes":1000012,"sha256":"3e30a761722e9b81ed3eb878278b94833d4ff72ffb66e0bc25cae72a62d2c860"},{"file":"hub-payload-03.json","bytes":1000012,"sha256":"a7d9468a41d6b100774d60d376bc766749f991ccd7e52c7d39dd71a2df3cf177"},{"file":"hub-payload-04.json","bytes":1000012,"sha256":"a8e07b022d9321d3ba4b227a09a10eab98ec4ce9efb1d437ea20aeb9f13d4079"},{"file":"hub-payload-05.json","bytes":1000012,"sha256":"22743b699bfa8ca62a3ebcd254a3bb64bdd28621fec5144a5ea189514bbcb104"},{"file":"hub-payload-06.json","bytes":1000012,"sha256":"53756c9af0887de1057c5dda98daaba6270aba1673485e8b7771a4ace4702fc9"},{"file":"hub-payload-07.json","bytes":1000012,"sha256":"5b4b87f9d927c429485fe610e128b4ed29c53ecef5e6f247c949b2ec3912eff4"},{"file":"hub-payload-08.json","bytes":1000012,"sha256":"e593efe3ef11174d166eb6efc79cafab12b136df955d3cf2e53f4883dbd2404b"},{"file":"hub-payload-09.json","bytes":1000012,"sha256":"d90d8497e43774474e88fbf91007bd60d4ec376ff2ff33648b8a278d073378f7"},{"file":"hub-payload-10.json","bytes":1000012,"sha256":"c4ca9ce29c90e3a5512e1c69df458239b448ae2ceda0169df3297d061ce1974d"},{"file":"hub-payload-11.json","bytes":1000012,"sha256":"e133d409094c5091c10e41545424451448415cf2c14b2d7825ffbeb0e00cffad"},{"file":"hub-payload-12.json","bytes":1000012,"sha256":"eec7d1ce0d9f641f38a8ed5e1d78e8531b025a6ce1ba2bde678fc3727d90a88e"},{"file":"hub-payload-13.json","bytes":1000012,"sha256":"ca6ad9b07dfc5618fa17614715c1f8f4ce10a665294eb4102c7359e3afb04a24"},{"file":"hub-payload-14.json","bytes":1000012,"sha256":"56e65d925ab611327b4d7fed98952a1b25948b9228d947fbcdd925e8402b3345"},{"file":"hub-payload-15.json","bytes":1000012,"sha256":"986b198528cf830a4d54ff41a5da69ce70c6c3f8dcc574597beaa0cfa90ab426"},{"file":"hub-payload-16.json","bytes":1000012,"sha256":"2ad3d378fcfc834701ffd79cac29295c8517e0cc172b7d852c04cbdf127531b0"},{"file":"hub-payload-17.json","bytes":1000012,"sha256":"aa9019c8ec99239351b46ba283324bcaba658246387229f19d541f48d4df8019"},{"file":"hub-payload-18.json","bytes":1000012,"sha256":"922b51d38cbc0dd71ca1e14afc2ee1478892dad115d24c7bd506b25f50cc1475"},{"file":"hub-payload-19.json","bytes":1000012,"sha256":"41286bb1900aa6a6393a2b6f6754d00945c271749bcd231d9cbecdbccc0b542f"},{"file":"hub-payload-20.json","bytes":1000012,"sha256":"cbec979bfb408a489e7ba1bc85861af2e7dbed38962b257d67b2ec2f89370c3b"},{"file":"hub-payload-21.json","bytes":1000012,"sha256":"5c29c5d37d28e40416b5c2a5805a5ebc61e451af7826b6c1b2f9be7a7a9c8fca"},{"file":"hub-payload-22.json","bytes":1000012,"sha256":"ab3725e0dac14c8dca01ef804acf672041d5d1d74be5521d6652328c1f3247a6"},{"file":"hub-payload-23.json","bytes":884896,"sha256":"7a81ecae42be470c2ecff5b671d2af0cd35a2d909e7f094f49761482c65ed85e"}],"htmlSHA256":"7100f686da1e251139bcd9df0e90eb44befb28f3050ff861fb4f12223882f498","version":55};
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
