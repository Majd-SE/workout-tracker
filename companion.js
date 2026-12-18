(function(){
  'use strict';
  const messages={
    today:'أهلاً! أنا موتشي، جاهزة أرافقك اليوم.',
    exercise:'يلا نتمرّن خطوة خطوة. موتشي معك!',
    progress:'مجموعة حلوة! خدي راحتك وكمّلي بهدوء.',
    done:'يا سلام! موتشي تحتفل بإنجازك 🎉',
    rest:'يوم راحة هادئ. خلّينا نتمدد ونتنفس براحة.',
    pain:'موتشي جنبك. خدي راحتك، ولا تكملي إذا كان في ألم.',
    week:'موتشي تتابع تقدمك معك أسبوعاً بعد أسبوع.',
    food:'سجّلي أكلك وشعورك على راحتك.',
    tips:'إعداداتك ونسختك الاحتياطية هون.',
    set:'رائع! خلصت مجموعة، خدي استراحة قصيرة.',
    water:'شربة مي لطيفة، موتشي بتشجعك!',
    waterGoal:'وصلتي لهدف المي اليوم. موتشي فخورة فيك!',
    meal:'انحفظت الوجبة. متابعة الأكل بتسهّل ملاحظة الأنماط.',
    recovery:'الراحة جزء من التمرين. موتشي بتتمنى لك يوماً هادئاً.',
    status:'انحفظ شعورك لليوم. خدي الأمور على مهلك.',
    undo:'تم التراجع عن آخر خطوة.',
    restEnd:'خلصت الراحة. كمّلي لما تكوني جاهزة.',
    yogaDone:'يا سلام، موتشي تتأمل معك 🧘‍♀️',
    yogaSkip:'ولا يهمك، اليوغا اختيارك. موتشي معك بكل الأحوال.',
    tap:'أنا موتشي! أنا معك في التمرين والراحة وكل خطواتك.',
    tap2:'كمّلي على مهلك، كل خطوة صغيرة بتفرق.',
    tap3:'أنا فخورة بالتزامك اليوم! خدي نفس وكمّلي.',
    tap4:'موتشي معك، والإنجاز بيبدأ بخطوة.'
  };
  const poseByMood={today:'welcome',exercise:'exercise',progress:'exercise',done:'celebrate',
    rest:'yoga',pain:'unwell',week:'thinking',food:'heart',tips:'cool',set:'welcome',
    water:'heart',waterGoal:'celebrate',meal:'heart',recovery:'yoga',status:'thinking',
    undo:'thinking',restEnd:'cool',yogaDone:'yoga',yogaSkip:'thinking',tap:'welcome',
    tap2:'heart',tap3:'celebrate',tap4:'cool'};
  const panel=document.getElementById('companion');
  const message=document.getElementById('companion-message');
  const art=document.getElementById('companion-art');
  const talk=document.getElementById('companion-talk');
  if(!panel||!message||!art)return;
  let lastMood='',reactTimer,tapIndex=0;
  function setMood(mood){
    const pose=poseByMood[mood]||'welcome';
    if(mood===lastMood)return;
    lastMood=mood;
    const data=window.MOCHI_POSES?.[pose];
    if(!data)return;
    art.setAttribute('aria-label','موتشي '+({
      welcome:'ترحب بك',exercise:'تتمرن',celebrate:'تحتفل',yoga:'تتأمل',
      unwell:'تتعاطف معك',thinking:'تفكر',heart:'تشجعك',cool:'تبدو واثقة'
    }[pose]||'معك'));
    art.innerHTML='<svg viewBox="0 0 '+data.width+' '+data.height+'" role="img" aria-label="'+data.label+'" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="mochi-silhouette"><path d="'+data.path+'"/></clipPath></defs><image href="assets/mochi/reference.png" x="'+data.offsetX+'" y="'+data.offsetY+'" width="1536" height="1024" preserveAspectRatio="none" clip-path="url(#mochi-silhouette)"/></svg>';
    panel.dataset.mood=mood;
  }
  function say(key){
    if(panel.hidden)return;
    message.textContent=messages[key]||messages.today;
    const yogaMood=key==='yogaDone'?'yogaDone':key==='yogaSkip'?'yogaSkip':'';
    setMood(yogaMood||key);
    panel.classList.remove('is-reacting');
    if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
      void panel.offsetWidth;panel.classList.add('is-reacting');
      clearTimeout(reactTimer);reactTimer=setTimeout(()=>panel.classList.remove('is-reacting'),900);
    }
  }
  function context({enabled=true,tab='today',mode='today',yoga=null}={}){
    panel.hidden=!enabled;
    const slot=document.getElementById('companion-slot');
    if(enabled&&slot)slot.appendChild(panel);
    const key=tab==='today'?mode:({week:'week',food:'food',tips:'tips'}[tab]||'today');
    setMood(tab==='today'&&mode==='rest'?(yoga===true?'yogaDone':'rest'):
      tab==='today'&&yoga===false&&!['pain','done'].includes(mode)?'yogaSkip':key);
    if(key!==panel.dataset.context){
      panel.dataset.context=key;message.textContent=messages[key]||messages.today;
    }
  }
  function sayTap(){const keys=['tap','tap2','tap3','tap4'];say(keys[tapIndex++%keys.length])}
  talk.addEventListener('click',sayTap);
  art.addEventListener('click',sayTap);
  window.MochiCompanion={context,say};
})();
