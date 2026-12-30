(function(){
  'use strict';
  const APP_ID='033d535b-c378-4037-9db2-d10cd87154f9';
  const SITE_URL='https://majd-se.github.io/workout-tracker/';
  let sdk=null,state='idle',notice='',script=null,queued=false,initFailed=false;
  function refresh(){
    const button=document.getElementById('water-push-button');
    const status=document.getElementById('water-push-status');
    if(!button||!status)return;
    let text=notice, label='تفعيل إشعارات المي', disabled=false;
    if(state==='idle'||state==='loading'){text='جاري تجهيز خدمة الإشعارات…';disabled=true}
    else if(state==='error'){text=notice||'تعذّر تحميل خدمة الإشعارات. حاول مجددًا عند توفر الإنترنت.';label='إعادة المحاولة'}
    else if(state==='local'){text='افتح رابط الموقع عبر HTTPS لتفعيل الإشعارات.';disabled=true}
    else if(!sdk.Notifications.isPushSupported()){
      text='على الآيفون افتح الموقع من أيقونته على الشاشة الرئيسية، وعلى iOS 16.4 أو أحدث.';disabled=true;
    }else if(typeof Notification!=='undefined'&&Notification.permission==='denied'){
      text='الإشعارات محظورة. اسمح بها من إعدادات المتصفح أو إعدادات إشعارات الآيفون.';disabled=true;
    }else if(sdk.User.PushSubscription.optedIn){
      label='إيقاف إشعارات المي';text=notice||'الإشعارات مفعّلة على هذا الجهاز.';
    }else{text=notice||'فعّل الإشعارات على هذا الجهاز لاستقبال تذكير المي.'}
    button.textContent=label;button.disabled=disabled;status.textContent=text;
  }
  function load(){
    if(state==='loading'||state==='ready'||state==='local')return;
    if(location.protocol!=='https:'&&!['localhost','127.0.0.1'].includes(location.hostname)){
      state='local';refresh();return;
    }
    state='loading';notice='';refresh();
    window.OneSignalDeferred=window.OneSignalDeferred||[];
    if(!queued){
      queued=true;
      window.OneSignalDeferred.push(async OneSignal=>{
        try{
          const worker=new URL('push/onesignal/OneSignalSDKWorker.js',SITE_URL);
          const scope=new URL('./',worker).pathname;
          await OneSignal.init({appId:APP_ID,serviceWorkerPath:worker.pathname.slice(1),
            serviceWorkerParam:{scope},autoResubscribe:true,notifyButton:{enable:false},
            promptOptions:{slidedown:{prompts:[{type:'push',autoPrompt:false}]}},
            welcomeNotification:{title:'تذكير المي',message:'موتشي بتذكّرك تشرب كاسة مي 💧',url:SITE_URL}});
          sdk=OneSignal;state='ready';notice='';
          sdk.User.PushSubscription.addEventListener('change',()=>{notice='';refresh()});
          sdk.Notifications.addEventListener('permissionChange',()=>{notice='';refresh()});
        }catch(e){initFailed=true;state='error';notice='تعذّر تشغيل خدمة الإشعارات. أعد تحميل الصفحة للمحاولة.'}
        refresh();
      });
    }
    if(script)script.remove();
    script=document.createElement('script');script.src='https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js';script.async=true;
    script.onerror=()=>{state='error';notice='تعذّر تحميل خدمة الإشعارات. تحقق من الإنترنت وحاول مجددًا.';refresh()};
    document.head.appendChild(script);
  }
  function toggle(){
    if(state==='error'){if(initFailed){location.reload();return}load();return}
    if(state!=='ready'||!sdk)return;
    notice='';
    try{
      const result=sdk.User.PushSubscription.optedIn?sdk.User.PushSubscription.optOut():sdk.User.PushSubscription.optIn();
      Promise.resolve(result).then(()=>refresh()).catch(()=>{notice='تعذّر تغيير الإشعارات. حاول مجددًا.';refresh()});
    }catch(e){notice='تعذّر تغيير الإشعارات. حاول مجددًا.';refresh()}
  }
  window.WaterPush={refresh,toggle};
  load();
})();
