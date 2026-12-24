/* Course speech input: transcript only, no grading or persistent audio. */
(function(){
'use strict';
let active=null,consented=false;
function sessionConsent(){
 if(window.EA?.voiceConsent)return EA.voiceConsent(); // 説明は全画面で共通（common.js）
 if(consented)return true;
 try{if(sessionStorage.getItem('course_voice_notice')==='1'){consented=true;return true;}}catch(e){}
 if(typeof window.confirm==='function'&&!window.confirm('音声認識はブラウザの機能を使用し、音声が認識サービスに送信される場合があります。アプリは録音・認識した英文を保存しません。マイクを使用しますか？'))return false;
 consented=true;try{sessionStorage.setItem('course_voice_notice','1');}catch(e){}return true;
}
function cancel(){
 const old=active;active=null;
 if(old){clearTimeout(old.guard);try{old.rec?.abort();}catch(e){}old.button.disabled=false;old.button.textContent='🎙 マイクで回答';old.status.textContent='音声認識を終了しました。';}
}
function controls(id,esc,value){
 return '<div style="display:grid;gap:.5rem;margin:.55rem 0"><button type="button" class="btn btn-secondary" data-act="mic">🎙 マイクで回答</button><p id="'+id+'Status" role="status" class="muted" style="margin:0"></p><textarea id="'+id+'" lang="en" aria-label="認識された英文" rows="2" style="width:100%;box-sizing:border-box;font:inherit;padding:.7rem;border:1px solid var(--border);border-radius:10px;background:transparent;color:var(--text)" placeholder="認識された英文（編集可）">'+esc(value)+'</textarea></div>';
}
function finish(after){
 const token=active;if(!token)return false;
 if(after)token.after=after;
 if(token.stopping)return true;
 token.stopping=true;token.button.disabled=true;token.status.textContent='認識結果を確定しています…';
 // 回答ボタンで停止を求めた場合だけ保険。話している時間に制限は設けない。
 token.guard=setTimeout(()=>{if(active===token){try{token.rec?.abort();}catch(e){}token.done('音声認識を終了しました。認識された英文を確認してください。');}},3500);
 try{token.rec?.stop();}catch(e){token.done('音声認識を終了しました。');}
 return true;
}
function start(id,button,onText,opts={}){
 if(active)return false;
 const input=document.getElementById(id), status=document.getElementById(id+'Status');
 if(!input||!status||!button)return false;
 if(!EA.recognitionSupported||!EA.createRecognizer){status.textContent='音声認識非対応です。Chrome / Safari または手入力をお試しください。';opts.onUnavailable?.();return false;}
 if(!sessionConsent()){status.textContent='音声認識を使用しませんでした。手入力でも練習できます。';opts.onUnavailable?.();return false;}
 const token={rec:null,button,status,guard:null,after:null,stopping:false};active=token;
 const valid=()=>active===token;
 const done=msg=>{if(!valid())return;active=null;clearTimeout(token.guard);button.disabled=false;button.textContent='🎙 もう一度話す';status.textContent=msg;opts.onDone?.();token.after?.();};
 token.done=done;
 const put=value=>{if(valid()){input.value=value;onText(value);}};
 try{
  token.rec=EA.createRecognizer({lang:'en-US',continuous:opts.continuous===true,onInterim:put,onFinal:alts=>{put(alts[0]);done('認識完了。英文を確認して回答例へ進みましょう。');},onError:done,onSpeechStart:()=>{if(valid())opts.onSpeechStart?.();},onState:listening=>{if(valid()&&listening){status.textContent='聞き取り中…（話し終えたら終了または回答例へ）';opts.onReady?.();}}});
  if(!token.rec){done('音声認識を利用できません。');return false;}
  button.textContent='■ 音声認識を終了';status.textContent='マイクを準備しています…';token.rec.start();return valid();
 }catch(e){done('音声認識を開始できませんでした。');return false;}
}
function toggle(id,button,onText,opts){
 if(active)return finish();
 return start(id,button,onText,opts);
}
window.addEventListener?.('pagehide',cancel);
window.COURSE_VOICE={controls,toggle,start,finish,cancel,isActive:()=>!!active};
})();
