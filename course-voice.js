/* Course speech input: transcript only, no grading or persistent audio. */
(function(){
'use strict';
let active=null;
function cancel(){
 const old=active;active=null;
 if(old){try{old.rec?.abort();}catch(e){}old.button.disabled=false;old.button.textContent='🎙 マイクで回答';old.status.textContent='音声認識を終了しました。';}
}
function controls(id,esc,value){
 return '<label for="'+id+'">音声で回答</label><div style="display:grid;gap:.5rem;margin:.5rem 0"><button type="button" class="btn btn-secondary" data-act="mic">🎙 マイクで回答</button><p id="'+id+'Status" role="status" class="muted">タップして英語を話すと文字になります。</p><textarea id="'+id+'" lang="en" rows="3" style="width:100%;box-sizing:border-box;font:inherit;padding:.7rem;border:1px solid var(--border);border-radius:10px;background:transparent;color:var(--text)" placeholder="認識された英文（手入力・修正も可）">'+esc(value)+'</textarea><small class="muted">音声認識はブラウザの機能を使います。音声が認識サービスに送信される場合があります。アプリは録音・英文を保存しません。</small></div>';
}
function toggle(id,button,onText){
 if(active){button.disabled=true;active.rec?.stop();return;}
 const input=document.getElementById(id), status=document.getElementById(id+'Status');
 if(!input||!status)return;
 if(!EA.recognitionSupported||!EA.createRecognizer){status.textContent='音声認識非対応です。Chrome / Safari または手入力をお試しください。';return;}
 const token={rec:null,button,status};active=token;
 const valid=()=>active===token;
 const done=msg=>{if(!valid())return;active=null;button.disabled=false;button.textContent='🎙 もう一度話す';status.textContent=msg;};
 const put=value=>{if(valid()){input.value=value;onText(value);}};
 try{
  token.rec=EA.createRecognizer({lang:'en-US',onInterim:put,onFinal:alts=>{put(alts[0]);done('認識完了。英文を確認して回答例へ進みましょう。');},onError:done,onState:listening=>{if(valid()&&listening)status.textContent='聞き取り中…';}});
  if(!token.rec){done('音声認識を利用できません。');return;}
  button.textContent='■ 音声認識を終了';status.textContent='マイクを準備しています…';token.rec.start();
 }catch(e){done('音声認識を開始できませんでした。');}
}
window.addEventListener?.('pagehide',cancel);
window.COURSE_VOICE={controls,toggle,cancel};
})();
