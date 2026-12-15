(function(root){
  async function send(payload,{fetcher=fetch,timeout=15000}={}){
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),timeout);
    try{
      const response=await fetcher('https://formsubmit.co/ajax/smileeric.yoo@gmail.com',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(payload),signal:controller.signal,credentials:'omit'});
      if(!response.ok)throw new Error('HTTP '+response.status);
      const data=await response.json();
      if(data.success!==true&&data.success!=='true')throw new Error('SERVICE_REJECTED');
      return {accepted:true,activation:/activat|confirm|verif/i.test(String(data.message||''))};
    }finally{clearTimeout(timer);}
  }
  const api={send};if(typeof module==='object'&&module.exports)module.exports=api;else root.KbiosInquiry=api;
})(typeof globalThis!=='undefined'?globalThis:this);
