/* Golden Service Quest · persistent restaurant desktop shell
   The desktop is a mission-aware workspace. Applications appear only when
   their professional scope is introduced by the active case. */
(function(){
"use strict";
var app=document.getElementById("app");
var baseRender=window.render, baseHandle=window.handleAction;
var CATALOG={
1:[
 ["browser","Browser","⌕",2],["business","Business plan","▤",26],["property","Property","⌂",3],["studio","Interior studio","▦",4],["finance","Finance","€",27],["grants","Grant office","✦",28]
],
2:[
 ["mail","Messages","✉",null],["calendar","Calendar","▦",null],["finance","Finance","€",null],["suppliers","Suppliers","⇄",7],["inventory","Inventory","▤","receiving"]
],
3:[
 ["mail","Messages","✉",null],["calendar","Calendar","▦",null],["finance","Finance","€",null],["menu","Menu studio","▧",6],["recipes","Recipe lab","♨",15]
],
4:[
 ["mail","Messages","✉",null],["calendar","Calendar","▦",null],["reservations","Reservations","▦",9],["pos","POS & orders","▣",10],["staff","Team","♙",8],["kitchen","Kitchen pass","♨",11],["guestcare","Guest care","♡",14]
],
5:[["mail","Messages","✉",null],["safety","Safety & HACCP","✓",12]],
6:[["mail","Messages","✉",null],["calendar","Calendar","▦",null],["events","Events","◇",13],["delivery","Delivery","⇢",15]],
7:[["mail","Messages","✉",null],["calendar","Calendar","▦",null],["reputation","Reputation","★",20]]
};
var LABELS={1:"Founder workspace",2:"Supply chain office",3:"Menu development",4:"Restaurant operations",5:"Safety command",6:"Events & delivery",7:"Restaurant review"};
function esc(v){return String(v==null?"":v).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function current(){return Number(S.academy&&S.academy.activeCase)||0}
function currentIndex(){return Number(S.academy&&S.academy.caseRouteIndex&&S.academy.caseRouteIndex[current()])||0}
function route(){
 var routes={
 1:[{view:2},{view:3},{view:4},{view:27},{view:28},{view:26}],
 2:[{view:7},{workspace:"receiving"}],
 3:[{view:6},{view:15}],
 4:[{view:8},{view:9},{view:10},{view:11},{view:14}],
 5:[{view:12}],
 6:[{view:13},{view:15}],
 7:[{view:20}]
 };
 return routes[current()]||[];
}
function appsFor(id){return CATALOG[id]||[]}
function appState(item,id){
 var tasks=route(),idx=tasks.findIndex(function(t){return t.view===item[3]||(item[3]==="receiving"&&t.workspace==="receiving")});
 if(item[3]===null)return "utility";
 if(idx<0)return "locked";
 if(idx<=currentIndex())return "available";
 return "locked";
}
function frame(content){
 var id=current();if(!id||!CATALOG[id]||S.view===18||S.view===24)return content;
 var items=appsFor(id),active=items.filter(function(x){return appState(x,id)==="available"}).length;
 var icons=items.map(function(x){
  var state=appState(x,id);
  return '<button class="gsq-app-icon '+state+'" data-action="gsq-desktop-open" data-app="'+esc(x[0])+'" '+(state==="locked"?'disabled aria-disabled="true"':'')+'><span>'+x[2]+'</span><b>'+esc(x[1])+'</b></button>';
 }).join("");
 var cash=typeof money==="function"?money((Number(S.funds)||0)-(Number(S.spent)||0)):"";
 return '<div class="gsq-desktop"><header class="gsq-desktop-bar"><div class="gsq-desktop-brand"><span class="gsq-desktop-mark">✦</span><span>GOLDEN SERVICE QUEST<small>RESTAURANT OPERATING SYSTEM</small></span></div><div class="gsq-desktop-context"><span>CASE '+String(id).padStart(2,"0")+' / 07</span><b>'+esc(LABELS[id])+'</b></div><div class="gsq-desktop-user"><span>'+esc(S.name||"Player")+'</span><b>'+esc(cash)+'</b><button data-action="gsq-desktop-home" title="Mission workspace">⌂</button></div></header><div class="gsq-desktop-body"><aside class="gsq-desktop-dock"><div class="gsq-dock-caption">WORKSPACE</div>'+icons+'<div class="gsq-dock-spacer"></div><button class="gsq-app-icon utility" data-action="gsq-desktop-home"><span>⌂</span><b>Mission</b></button></aside><main class="gsq-desktop-window"><div class="gsq-window-chrome"><span class="gsq-window-dots"><i></i><i></i><i></i></span><span>'+esc(LABELS[id])+' · '+active+' applications available</span><span class="gsq-window-status">● SAVED VIA LMS</span></div><div class="gsq-window-content">'+content+'</div></main></div><footer class="gsq-desktop-taskbar"><span>● RESTAURANT SYSTEM ONLINE</span><span>'+new Date().toLocaleDateString("en-GB")+'</span></footer></div>';
}
window.render=function(){
 baseRender();
 if(current() && S.view!==18 && S.view!==24){
  var legacyDashboard=app.querySelector(".dashboard");
  if(legacyDashboard) legacyDashboard.remove();
  var legacyRibbon=app.querySelector(".academy-return-ribbon");
  if(legacyRibbon) legacyRibbon.remove();
 }
 if(!app.querySelector(".gsq-desktop")) app.innerHTML=frame(app.innerHTML);
};
function openApp(button){
 var id=current(),key=button.dataset.app,items=appsFor(id),item=items.find(function(x){return x[0]===key});
 if(!item)return true;
 if(item[3]===null){toast("This workspace utility will be connected to the case storyline.", "good");return true;}
 var tasks=route(),idx=tasks.findIndex(function(t){return t.view===item[3]||(item[3]==="receiving"&&t.workspace==="receiving")});
 if(idx<0||idx>currentIndex()){toast("This application unlocks when the previous mission task is complete.","error");return true;}
 S.academy.caseRouteIndex[id]=idx;
 if(item[3]==="receiving"){S.view=19;save();window.render();if(typeof opsOpenWorkspace==="function")opsOpenWorkspace("receiving");return true;}
 S.view=Number(item[3]);save();window.render();window.scrollTo(0,0);return true;
}
window.handleAction=function(button){
 if(button&&button.dataset){
  if(button.dataset.action==="gsq-desktop-open")return openApp(button);
  if(button.dataset.action==="gsq-desktop-home"){S.view=19;save();window.render();window.scrollTo(0,0);return true;}
 }
 return baseHandle(button);
};
if(S.academy&&Number(S.academy.activeCase)>0)window.render();
})();