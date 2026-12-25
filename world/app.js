(()=>{var Xg=Object.create;var Tf=Object.defineProperty;var qg=Object.getOwnPropertyDescriptor;var $g=Object.getOwnPropertyNames;var Yg=Object.getPrototypeOf,Zg=Object.prototype.hasOwnProperty;var Af=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Jg=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of $g(e))!Zg.call(i,s)&&s!==t&&Tf(i,s,{get:()=>e[s],enumerable:!(n=qg(e,s))||n.enumerable});return i};var Ef=(i,e,t)=>(t=i!=null?Xg(Yg(i)):{},Jg(e||!i||!i.__esModule?Tf(t,"default",{value:i,enumerable:!0}):t,i));var Qm=Af((iT,Cu)=>{(function(i){"use strict";var e=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],t=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],n=function(m){return String(m??"").replace(/[&<>"']/g,function(x){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]})},s=[[76,101,111,110,97],[76,111,103,97,110],[77,97,108,99,111,108,109]].map(function(m){return String.fromCharCode.apply(null,m)}).join("|"),r=function(m,x){return new RegExp("\\b"+m+"("+s+")"+x+"\\b","g")},a=function(m){return String(m??"").replace(r("","'s"),"the kids'").replace(r("",""),"the kids").replace(/\bHark's\b/g,"our").replace(/\bHark\b/g,"us")},o=function(m){return n(a(m))},l=function(m){return m.getUTCFullYear()+"-"+String(m.getUTCMonth()+1).padStart(2,"0")+"-"+String(m.getUTCDate()).padStart(2,"0")},c=function(m){return new Date(m+"T12:00:00Z")},h=function(m,x){var T=c(m);return T.setUTCDate(T.getUTCDate()+x),l(T)},f=function(m){return c(m).getUTCDay()},d=function(m){if(!/^\d{4}-\d{2}-\d{2}$/.test(m||""))return n(m||"");var x=c(m);return t[x.getUTCDay()]+" "+e[x.getUTCMonth()]+" "+x.getUTCDate()},v=function(){try{var m=new Intl.DateTimeFormat("en-CA",{timeZone:"America/Los_Angeles",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date);if(/^\d{4}-\d{2}-\d{2}$/.test(m))return m}catch{}return l(new Date)},g=".bmd{font:14px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#e6ebf1}.bmd *{box-sizing:border-box}.bmd-crumbs{display:flex;flex-wrap:wrap;gap:2px 4px;align-items:center;margin:0 0 8px;font:700 11px/1.6 ui-monospace,Menlo,monospace;letter-spacing:.04em;text-transform:uppercase;color:#8b95a1}.bmd-crumbs button{all:unset;cursor:pointer;color:#7ef4ff;padding:2px 0;max-width:46vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bmd-crumbs button:focus-visible{outline:2px solid #e8b53a}.bmd-crumbs i{font-style:normal;color:#56606b}.bmd h3{margin:0 0 4px;font-size:19px;line-height:1.25;font-weight:780;letter-spacing:-.01em;overflow-wrap:anywhere}.bmd .bmd-sub{margin:0 0 10px;color:#a9b3be;font-size:13px}.bmd h4{margin:14px 0 6px;font:800 10.5px/1.2 ui-monospace,Menlo,monospace;letter-spacing:.14em;text-transform:uppercase;color:var(--bk,#e8b53a)}.bmd-row{all:unset;box-sizing:border-box;display:grid;grid-template-columns:1fr auto;gap:2px 8px;width:100%;padding:9px 10px;margin:0 0 6px;border:1px solid rgba(255,255,255,.09);border-left:3px solid var(--k,#56606b);border-radius:10px;background:rgba(255,255,255,.03);cursor:default;min-width:0}button.bmd-row{cursor:pointer}button.bmd-row:hover{background:rgba(255,255,255,.06)}button.bmd-row:focus-visible{outline:2px solid #e8b53a;outline-offset:1px}.bmd-row b{font-weight:700;color:#f2f5f8;min-width:0;overflow-wrap:anywhere}.bmd-row small{grid-column:1/-1;color:#a9b3be;font-size:12.5px;line-height:1.4;overflow-wrap:anywhere}.bmd-row .go{color:#7ef4ff;font-weight:800}.bmd-tag{display:inline-block;align-self:start;padding:2px 7px;border-radius:999px;font:800 9.5px/1.5 ui-monospace,Menlo,monospace;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap;border:1px solid currentColor;color:#9aa3ae}.bmd-tag.done{color:#4dffb8}.bmd-tag.sched{color:#7ef4ff}.bmd-tag.now{color:#e8b53a}.bmd-tag.past{color:#ff8a5c}.bmd-tag.est{color:#b48cff}.bmd-tag.wait{color:#e8b53a}.bmd-tag.idle{color:#8b95a1}.bmd-goal{display:grid;grid-template-columns:1fr auto;gap:3px 8px;margin:0 0 8px}.bmd-goal span{font-size:13px;color:#cdd5de}.bmd-goal b{font:800 13px/1.3 ui-monospace,Menlo,monospace;color:#f2f5f8}.bmd-bar{grid-column:1/-1;height:6px;border-radius:4px;background:rgba(255,255,255,.08);overflow:hidden}.bmd-bar i{display:block;height:100%;background:var(--bk,#e8b53a);border-radius:4px}.bmd dl{display:grid;grid-template-columns:minmax(84px,30%) 1fr;gap:6px 10px;margin:0}.bmd dt{color:#8b95a1;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;padding-top:1px}.bmd dd{margin:0;overflow-wrap:anywhere;color:#e6ebf1}.bmd code{font:12.5px ui-monospace,Menlo,monospace;color:#f6d98a;background:rgba(232,181,58,.08);padding:1px 5px;border-radius:5px}.bmd-tl{list-style:none;margin:0;padding:0}.bmd-tl li{position:relative;padding:0 0 10px 18px;font-size:13.5px}.bmd-tl li::before{content:'';position:absolute;left:4px;top:6px;width:7px;height:7px;border-radius:50%;background:var(--k,#56606b)}.bmd-tl li::after{content:'';position:absolute;left:7px;top:15px;bottom:-2px;width:1px;background:rgba(255,255,255,.12)}.bmd-tl li:last-child::after{display:none}.bmd-tl em{display:block;font:700 11px/1.5 ui-monospace,Menlo,monospace;font-style:normal;color:#8b95a1}.bmd-links{display:flex;flex-wrap:wrap;gap:6px}.bmd-links a{color:#7ef4ff;text-decoration:none;border:1px solid rgba(126,244,255,.35);border-radius:999px;padding:4px 10px;font-size:12.5px}.bmd-q{display:block;width:100%;margin:4px 0 8px;padding:10px 12px;border-radius:10px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.05);color:#f2f5f8;font:16px/1.2 system-ui,sans-serif}.bmd-q:focus{outline:2px solid #e8b53a}.bmd-chips{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 8px}.bmd-chip{min-height:34px;padding:4px 10px;border-radius:999px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.04);color:#cdd5de;font:600 12.5px/1.2 system-ui,sans-serif;cursor:pointer}.bmd-chip b{color:#f6d98a}.bmd-chip.on{border-color:#e8b53a;background:rgba(232,181,58,.15);color:#f6d98a}.bmd-r[hidden]{display:none}.bmd-note{margin:6px 0 0;font-size:12px;color:#8b95a1;line-height:1.45}.bmd-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:6px}.bmd-kpi{padding:8px;border:1px solid rgba(255,255,255,.09);border-radius:10px;background:rgba(255,255,255,.03)}.bmd-kpi b{display:block;font-size:18px;font-weight:800;color:#f2f5f8}.bmd-kpi span{font-size:11.5px;color:#a9b3be}";function w(m){var x=m.data||{},T=x.campaign||{},I=m.board||[],A=x.history||{board:{},rel:{}},F=x.who||{groups:[],rows:[]},P={};(F.groups||[]).forEach(function(V){P[V[0]]={id:V[0],label:V[1],front:V[2],cards:V[3]||[]}});var p={"punch-a":["punch","Batch A"],"punch-a2":["punch","Batch A2"],"punch-b1":["punch","Batch B wave 1"],"punch-b2":["punch","Batch B wave 2"],"punch-b3":["punch","Batch B wave 3"],radar:["radar",""],rof:["rof",""],th:["texthired",""],"th-old":["texthired",""],larkpost:["larkpost","Batch B"],"bk-uk":["books","UK & Ireland"],"bk-asia":["books","International (Asia)"],"bk-gulf":["books","International (Gulf & India)"],"bk-nae":["books","North America East"],"bk-naw":["books","North America West"],"bk-auq":["books","Australia QLD/VIC"],"bk-aun":["books","Australia NSW"],"bk-nz":["books","New Zealand"]};function C(V,M){return(F.rows||[]).filter(function(S){return S[0]===V&&(!M||S[1]===M)})}function G(V){var M={sent:0,scheduled:0,other:0};return V.forEach(function(S){S[9]==="sent"?M.sent++:S[9]==="scheduled"?M.scheduled++:M.other++}),M}function O(V){var M=G(V),S=[];return M.sent&&S.push(M.sent+" sent"),M.scheduled&&S.push(M.scheduled+" scheduled (not sent yet)"),M.other&&S.push(M.other+" replied/bounced/other"),V.length+" recipients \xB7 "+S.join(" \xB7 ")}function z(V,M,S){var H=C(V,M);return H.length?Xe("who:"+V+(M?":"+M:""),"Who's been emailed: "+(P[V]?P[V].label:V)+(M?" \xB7 "+M:""),O(H),"",S||"#7ef4ff"):""}var X=m.link||function(V){return"#"+V},k=m.today||v(),K=T.fronts||[],Z={};K.forEach(function(V){(V.items||[]).forEach(function(M){M.front=V.id,Z[M.id]=M})}),(T.shared||[]).forEach(function(V){V.front="",Z[V.id]=V});var me=function(V){return K.filter(function(M){return M.id===V})[0]},ie=function(V){return String(V||"").toLowerCase().replace(/&amp;/g,"&").replace(/[^a-z0-9]+/g," ").trim()},be=function(V){return ie(String(V||"").split(/[:(]/)[0])};function de(V){var M=ie(V),S=be(V),H=I.filter(function($){return ie($.name)===M})[0];return H||(H=I.filter(function($){return be($.name)===S&&S.length>3})[0]),H||(H=I.filter(function($){return S.length>5&&ie($.name).indexOf(S)===0})[0]),H}function _e(V){var M=x.store||{},S=ie(V),H=be(V);for(var $ in M)if(ie($)===S)return M[$];for($ in M)if(be($)===H&&H.length>3)return M[$];return null}function We(V){var M=ie(V);return K.filter(function(S){return(S.board||[]).some(function(H){return ie(H)===M})})[0]}function Be(V){var M=(T.weeks||[]).filter(function(S){return V>=S.start&&V<=S.end})[0];return M?M.n:0}function rt(V){return k>V.end?'<span class="bmd-tag idle">Week over</span>':k>=V.start?'<span class="bmd-tag now">This week</span>':'<span class="bmd-tag sched">Upcoming</span>'}function he(V,M){return V==="done"?'<span class="bmd-tag done">Done</span>':M<k?'<span class="bmd-tag past">Date passed \xB7 not confirmed</span>':M===k?'<span class="bmd-tag now">Today</span>':'<span class="bmd-tag sched">Scheduled</span>'}var Me=function(V,M){var S=f(M);return V.days==="Mon-Thu"?S>=1&&S<=4:S>=1&&S<=5};function se(V,M){if(!V.perDay||!V.start||M<V.start||!Me(V,M))return 0;for(var S=(V.leads||0)-(V.sent||0),H=V.start;H<M&&S>0;)Me(V,H)&&(S-=Math.min(V.perDay,S)),H=h(H,1);return Math.max(0,Math.min(V.perDay,S))}function Qe(V){if(!V.perDay||!V.start)return"";for(var M=(V.leads||0)-(V.sent||0),S=V.start,H=0;M>0&&H<400;){if(Me(V,S)&&(M-=V.perDay),M<=0)return S;S=h(S,1),H++}return""}function Pe(V){return V>=T.start&&V<=T.end}function tt(V){var M=f(V);return M>=1&&M<=5}function gt(V,M){var S=[];if(K.forEach(function($){if(!(M&&$.id!==M)){var J=[],De=[];if(($.items||[]).forEach(function(Ae){if((Ae.steps||[]).forEach(function(b){b[0]===V&&J.push({t:Ae.name+": "+b[1],sub:Ae.ref,tag:he(b[2],V),go:"item:"+Ae.id})}),Ae.id!=="f1-cold"){var L=se(Ae,V);L&&J.push({t:Ae.name+": about "+L+" new first emails",sub:Ae.ref+" \xB7 estimate from the daily limit",tag:'<span class="bmd-tag est">Est.</span>',go:"item:"+Ae.id})}}),(T.dated||[]).forEach(function(Ae){Ae[0]===V&&Ae[2]===$.id&&!(Z[Ae[3]]&&(Z[Ae[3]].steps||[]).some(function(L){return L[0]===V}))&&J.push({t:Ae[1],tag:he("",V),go:Ae[3]?"item:"+Ae[3]:""})}),Pe(V)&&tt(V)){if($.coldPerDay){var ee=T.light&&T.light[V];J.push({t:ee?"No new cold emails planned ("+ee+")":"Send at least "+$.coldPerDay+" new cold emails (Jeremy OKs the morning batch)",tag:ee?'<span class="bmd-tag idle">Light day</span>':V<k?'<span class="bmd-tag past">Count not logged</span>':V===k?'<span class="bmd-tag now">Today</span>':'<span class="bmd-tag sched">Planned</span>',go:"item:f1-cold"})}($.daily||[]).forEach(function(Ae){/2 new cold/.test(Ae)||De.push(Ae)}),De.length&&J.push({t:"Daily routine",sub:De.join(" \xB7 "),tag:'<span class="bmd-tag idle">Routine</span>'})}J.length&&S.push({f:$,L:J})}}),!M){var H=[];(T.shared||[]).forEach(function($){($.steps||[]).forEach(function(De){De[0]===V&&H.push({t:$.name+": "+De[1],sub:$.ref,tag:he(De[2],V),go:"item:"+$.id})});var J=se($,V);J&&H.push({t:$.name+": about "+J+" new first emails",sub:$.ref+" \xB7 estimate",tag:'<span class="bmd-tag est">Est.</span>',go:"item:"+$.id})}),(T.dated||[]).forEach(function($){$[0]===V&&!$[2]&&H.push({t:$[1],tag:he("",V)})}),H.length&&S.push({f:{id:"",name:"Also on this day",color:"#9aa3ae"},L:H})}return S}function Xe(V,M,S,H,$){var J="<b>"+o(M)+"</b>"+(H||(V?'<span class="go" aria-hidden="true">\u203A</span>':""))+(S?"<small>"+o(S)+"</small>":"");return V?'<button type="button" class="bmd-row" data-go="'+n(V)+'" style="--k:'+($||"#56606b")+'">'+J+"</button>":'<div class="bmd-row" style="--k:'+($||"#56606b")+'">'+J+"</div>"}function bt(V,M){var S=V.target?Math.min(100,Math.round(100*(V.actual||0)/V.target)):0;return'<div class="bmd-goal" style="--bk:'+M+'"><span>'+o(V.label)+"</span><b>"+(V.actual||0)+" / "+V.target+'</b><div class="bmd-bar" role="img" aria-label="'+S+'% of goal"><i style="width:'+S+'%"></i></div></div>'}function xt(V){return(V||[]).length?'<div class="bmd-links">'+V.map(function(M){var S=/^https?:/.test(M[1]);return'<a href="'+n(M[1])+'"'+(S?' target="_blank" rel="noopener"':"")+">"+o(M[0])+(S?" \u2197":"")+"</a>"}).join("")+"</div>":""}function Se(V){var M=[];return V.leads!=null&&M.push([V.leads,"leads"]),V.sent!=null&&M.push([V.sent,"first emails sent"]),V.leads!=null&&V.sent!=null&&M.push([Math.max(0,V.leads-V.sent),"not sent yet"]),V.replies!=null&&M.push([V.replies,"replies"]),M.length?'<div class="bmd-grid">'+M.map(function(S){return'<div class="bmd-kpi"><b>'+n(S[0])+"</b><span>"+n(S[1])+"</span></div>"}).join("")+"</div>":""}var Le={};Le.camp=function(){var V=(T.weeks||[]).filter(function(S){return k>=S.start&&k<=S.end})[0],M="<h3>Campaign: "+o(T.name)+'</h3><p class="bmd-sub">'+d(T.start)+" \u2192 "+d(T.end)+" \xB7 tap any line to go one level deeper</p>";return M+=Xe("day:"+(k<T.start?T.start:k>T.end?T.end:k),k<T.start?"Day 1: "+d(T.start):k>T.end?"Last day: "+d(T.end):"Today: "+d(k),"Every task and send for the day, by front",V?'<span class="bmd-tag now">Week '+V.n+"</span>":"","#e8b53a"),M+="<h4>Fronts</h4>"+K.map(function(S){var H=S.goals||[],$=H.slice(0,3).map(function(J){return J.label+" "+(J.actual||0)+"/"+J.target}).join(" \xB7 ");return Xe("front:"+S.id,S.name+" \xB7 "+S.title,$,"",S.color)}).join(""),M+="<h4>Weeks</h4>"+(T.weeks||[]).map(function(S){return Xe("week::"+S.n,"Week "+S.n+" \xB7 "+d(S.start)+" \u2013 "+d(S.end),K.map(function(H){return H.name.replace(/^Front \d · /,"")+": "+((H.weeks||{})[S.n]||{}).milestone}).join(" | ").slice(0,160)+"\u2026",rt(S),"#7ef4ff")}).join(""),M+="<h4>Recipients</h4>"+Xe("who","Who's been emailed (every project)",(F.rows||[]).length+" recipients \xB7 names, cities, send dates, channel, status","","#7ef4ff"),M+="<h4>Shared capacity</h4>"+(T.shared||[]).map(function(S){return Xe("item:"+S.id,S.name,S.ref+" \xB7 "+S.status,"","#b48cff")}).join(""),M+="<h4>One-time unblocks \xB7 Jeremy</h4>"+(T.unblocks||[]).map(function(S){return Xe("",S[0],S[1],'<span class="bmd-tag wait">Open</span>',"#e8b53a")}).join(""),M+'<p class="bmd-note">'+o(x.asOfNote||"")+"</p>"},Le.front=function(V){var M=me(V);if(!M)return"<p>Not found.</p>";var S='<div style="--bk:'+M.color+'"><h3>'+o(M.name)+'</h3><p class="bmd-sub">'+o(M.title)+"</p>";S+="<h4>Month goals \xB7 by "+d(T.end)+"</h4>"+(M.goals||[]).map(function($){var J=bt($,M.color);if($.proj){var De=0;$.proj.forEach(function(ee){var Ae=Z[ee];if(Ae)for(var L=Ae.start;L<=T.end;L=h(L,1))De+=se(Ae,L)}),J+='<p class="bmd-note" style="margin:-4px 0 10px">Projected by '+d(T.end)+": about "+De+` from the campaigns' daily limits <span class="bmd-tag est">Est.</span></p>`}return J}).join(""),M.revenue&&(S+='<div class="bmd-goal" style="--bk:'+M.color+'"><span>Revenue from this front</span><b>$'+(M.revenue.actual||0)+'</b></div><p class="bmd-note">'+o(M.revenue.note)+"</p>"),S+="<h4>Weekly milestones</h4>"+(T.weeks||[]).map(function($){var J=(M.weeks||{})[$.n]||{};return Xe("week:"+M.id+":"+$.n,"W"+$.n+" \xB7 "+d($.start)+" \u2013 "+d($.end),J.milestone,rt($),M.color)}).join(""),S+="<h4>Underlying items</h4>"+(M.items||[]).map(function($){return Xe("item:"+$.id,$.name,$.ref+" \xB7 "+$.status+($.leads!=null?" \xB7 "+($.sent||0)+"/"+$.leads+" sent":""),"",M.color)}).join("");var H=(F.groups||[]).filter(function($){return $[2]===M.id});return H.length&&(S+="<h4>Who's been emailed</h4>"+H.map(function($){return z($[0],"",M.color)}).join("")),S+="<h4>Daily routine</h4>"+(M.daily||[]).map(function($){return Xe("",$,"","",M.color)}).join(""),S+="<h4>Project cards</h4>"+(M.board||[]).map(function($){var J=de($);return J?Xe("card:"+J.name,J.name,J.status,"",M.color):""}).join(""),S+"</div>"},Le.week=function(V,M){var S=(T.weeks||[]).filter(function(L){return L.n===+M})[0];if(!S)return"<p>Not found.</p>";var H=V?[me(V)]:K,$="<h3>Week "+S.n+(V?" \xB7 "+o(H[0].name):"")+'</h3><p class="bmd-sub">'+d(S.start)+" \u2013 "+d(S.end)+" "+rt(S)+"</p>";H.forEach(function(L){var b=(L.weeks||{})[S.n]||{},j=b.targets||{};$+='<h4 style="--bk:'+L.color+'">'+o(L.name)+" \xB7 milestone</h4>"+Xe(V?"":"week:"+L.id+":"+S.n,b.milestone||"\u2014",Object.keys(j).map(function(ye){var ve=(L.goals||[]).filter(function(Fe){return Fe.k===ye})[0];return(ve?ve.label:ye)+": target "+j[ye]}).join(" \xB7 "),"",L.color)}),$+="<h4>Days</h4>";for(var J=S.start;J<=S.end;J=h(J,1)){var De=gt(J,V),ee=De.reduce(function(L,b){return L+b.L.length},0),Ae=J===k?'<span class="bmd-tag now">Today</span>':J<k?'<span class="bmd-tag idle">Past</span>':"";$+=Xe("day:"+J+(V?":"+V:""),d(J)+(tt(J)?"":" \xB7 weekend"),ee?ee+" tasks \xB7 "+De.map(function(L){return L.f.name.replace(/^Front \d · /,"")}).join(", "):"Nothing scheduled",Ae,J===k?"#e8b53a":tt(J)?"#7ef4ff":"#56606b")}return $},Le.day=function(V,M){var S=gt(V,M),H=Be(V),$="<h3>"+d(V)+(M?" \xB7 "+o(me(M).name):"")+'</h3><p class="bmd-sub">'+(H?"Week "+H+" of the January campaign":Pe(V)?"":"Outside the campaign dates")+(V===k?' <span class="bmd-tag now">Today</span>':"")+"</p>";S.length||($+=Xe("","Nothing scheduled",tt(V)?"":"Weekend: only follow-ups that are already scheduled","","#56606b")),S.forEach(function(ee){$+='<h4 style="--bk:'+ee.f.color+'">'+o(ee.f.name)+"</h4>"+ee.L.map(function(Ae){return Xe(Ae.go||"",Ae.t,Ae.sub||"",Ae.tag,ee.f.color)}).join("")});var J=h(V,-1),De=h(V,1);return $+='<h4>More days</h4><div class="bmd-grid">'+Xe("day:"+J+(M?":"+M:""),"\u2039 "+d(J),"","","#56606b")+Xe("day:"+De+(M?":"+M:""),d(De)+" \u203A","","","#56606b")+"</div>",$},Le.item=function(V){var M=Z[V];if(!M)return"<p>Not found.</p>";var S=me(M.front),H=S?S.color:"#b48cff",$='<div style="--bk:'+H+'"><h3>'+o(M.name)+'</h3><p class="bmd-sub">'+o(M.kind)+(S?" \xB7 "+o(S.name):"")+"</p>";$+="<dl><dt>Status</dt><dd>"+o(M.status)+"</dd><dt>System / id</dt><dd><code>"+o(M.ref)+"</code></dd><dt>Date</dt><dd>"+d(M.date)+"</dd>",M.perDay&&($+="<dt>Pace</dt><dd>"+M.perDay+" new a "+(M.days==="Mon-Thu"?"day (Mon\u2013Thu)":"weekday")+"</dd>");var J=Qe(M);if(J&&($+="<dt>All first emails out</dt><dd>about "+d(J)+' <span class="bmd-tag est">Est.</span></dd>'),$+="</dl>"+(Se(M)?"<h4>Numbers</h4>"+Se(M):""),M.note&&($+='<p class="bmd-note">'+o(M.note)+"</p>"),(M.steps||[]).length&&($+='<h4>Timeline</h4><ul class="bmd-tl">'+M.steps.map(function(j){return'<li style="--k:'+(j[2]==="done"?"#4dffb8":"#7ef4ff")+'"><em>'+d(j[0])+"</em>"+o(j[1])+" "+he(j[2],j[0])+"</li>"}).join("")+"</ul>"),M.perDay&&M.start){for(var De=[],ee=M.start,Ae=0;De.length<8&&Ae<60;){var L=se(M,ee);L&&De.push([ee,L]),ee=h(ee,1),Ae++}De.length&&($+='<h4>Projected sends <span class="bmd-tag est">Est.</span></h4>'+De.map(function(j){return Xe("day:"+j[0],d(j[0])+": about "+j[1]+" new","","",H)}).join(""))}var b=p[V];return b&&($+="<h4>Recipients</h4>"+z(b[0],b[1],H)),S&&($+="<h4>Up a level</h4>"+Xe("front:"+S.id,S.name,S.title,"",H)),$+"</div>"},Le.card=function(V){var M=de(V);if(!M)return"<p>Not found.</p>";var S={live:"#4dffb8",go:"#4dffb8",wait:"#e8b53a",build:"#b48cff",unclear:"#9aa3ae"}[M.tone]||"#9aa3ae",H=_e(M.name),$=We(M.name),J=(A.board||{})[M.name]||[],De=(x.blockers||{})[M.name];!De&&/paid apps agreement/i.test((M.status||"")+" "+(M.next||""))&&(De="Apple Paid Apps Agreement (Jeremy signs it in App Store Connect \u203A Business)"),!De&&M.tone==="wait"&&(De="Waiting \xB7 see next step");var ee='<div style="--bk:'+S+'"><h3>'+o(M.name)+'</h3><p class="bmd-sub">'+o([M.stage||M.lane,M.type,M.money].filter(Boolean).join(" \xB7 "))+"</p>";ee+='<dl><dt>Status</dt><dd><span class="bmd-tag" style="color:'+S+'">'+o(M.tone==="live"||M.tone==="go"?"Live":M.tone==="wait"?"Waiting":M.tone==="build"?"Building":"Unclear")+"</span> "+o(M.status)+"</dd>",ee+="<dt>Next step</dt><dd>"+o(M.next||"Not recorded")+"</dd><dt>Blocker</dt><dd>"+o(De||"None recorded")+"</dd>",M.who&&(ee+="<dt>For</dt><dd>"+o(M.who)+"</dd>"),ee+="<dt>Updated</dt><dd>"+d(M.updated)+"</dd></dl>",H&&(ee+="<h4>Store ids</h4><dl>"+(H.apple?"<dt>App Store</dt><dd><code>Apple ID "+n(H.apple)+"</code></dd>":"")+(H.bundle?"<dt>Bundle</dt><dd><code>"+n(H.bundle)+"</code></dd>":"")+"</dl>"),J.length&&(ee+='<h4>Status history</h4><ul class="bmd-tl">'+J.slice().reverse().map(function(b,j){return'<li style="--k:'+(j?"#56606b":S)+'"><em>'+d(b[0])+(j?"":" \xB7 now")+"</em>"+o(b[1])+"</li>"}).join("")+"</ul>"),M.what&&(ee+='<h4>Details</h4><p style="margin:0;color:#cdd5de">'+o(M.what)+"</p>"),$&&(ee+="<h4>January campaign</h4>"+Xe("front:"+$.id,$.name,$.title,"",$.color)+($.items||[]).filter(function(b){return/Dojo Punch/.test(M.name)?/punch/.test(b.id):/TextHired/.test(M.name)?/^th/.test(b.id):/Real or Fake/.test(M.name)?b.id==="rof":/Books/.test(M.name)?/^bk/.test(b.id):/Bella/.test(M.name)?b.id==="radar":!1}).map(function(b){return Xe("item:"+b.id,b.name,b.ref+" \xB7 "+b.status,"",$.color)}).join(""));var Ae=(F.groups||[]).filter(function(b){return(b[3]||[]).some(function(j){return ie(j)===ie(M.name)})});Ae.length&&(ee+="<h4>Who's been emailed</h4>"+Ae.map(function(b){return z(b[0],"",S)}).join(""));var L=(M.links||[]).slice();return m.cardLink&&L.push(m.cardLink(M)),L.length&&(ee+="<h4>Links</h4>"+xt(L)),ee+"</div>"},Le.rel=function(V){var M=(A.rel||{})[V]||[],S=de(V),H=_e(V),$="<h3>"+o(V)+'</h3><p class="bmd-sub">Release tracker</p>';return M.length&&($+="<dl><dt>Status now</dt><dd>"+o(M[M.length-1][1])+"</dd></dl>"),H&&($+="<h4>Store ids</h4><dl>"+(H.apple?"<dt>App Store</dt><dd><code>Apple ID "+n(H.apple)+"</code></dd>":"")+(H.bundle?"<dt>Bundle</dt><dd><code>"+n(H.bundle)+"</code></dd>":"")+"</dl>"),M.length>1&&($+='<h4>Status history</h4><ul class="bmd-tl">'+M.slice().reverse().map(function(J,De){return'<li style="--k:'+(De?"#56606b":"#7ef4ff")+'"><em>'+(De?"seen ":"")+d(J[0])+(De?"":" \xB7 now")+"</em>"+o(J[1])+"</li>"}).join("")+"</ul>"),S?$+="<h4>Project card</h4>"+Xe("card:"+S.name,S.name,S.next?"Next: "+S.next:S.status,"","#e8b53a"):H||($+='<p class="bmd-note">No project card or store ids recorded for this row.</p>'),$};var ke={sent:["done","Sent"],scheduled:["sched","Scheduled"],replied:["now","Replied"],bounced:["past","Bounced"],"opted out":["past","Opted out"],won:["done","Won"],"auto-reply":["idle","Auto-reply"],"not confirmed":["idle","Not confirmed"]};function Je(V){return V[2]==="sent"?V[0]+" "+d(V[1])+" \u2713 sent":V[2]==="from"?V[0]+" scheduled \xB7 campaign starts "+d(V[1])+" (not sent yet)":V[2]==="rel"?V[0]+" "+V[1].replace("+","")+" days after Email 1 (automatic, skipped if they reply)":V[0]+" "+d(V[1])+(V[1]<k?" \xB7 date passed, not confirmed":" \xB7 scheduled (not sent yet)")}Le.who=function(V,M){if(!V){var ee=`<h3>Who's been emailed</h3><p class="bmd-sub">Every recipient, by project. `+o(F.note||"")+"</p>";return ee+(F.groups||[]).map(function(j){var ye=C(j[0]);if(!ye.length)return"";var ve=me(j[2]);return Xe("who:"+j[0],j[1],O(ye),"",ve?ve.color:"#9aa3ae")}).join("")}var S=P[V]||{label:V},H=C(V,M),$=me(S.front),J=$?$.color:"#9aa3ae",De={};C(V).forEach(function(b){De[b[1]]=(De[b[1]]||0)+1});var ee='<div style="--bk:'+J+'"><h3>'+o(S.label)+(M?" \xB7 "+o(M):"")+'</h3><p class="bmd-sub">'+o(O(H))+"</p>",Ae=Object.keys(De);!M&&Ae.length>1&&(ee+='<div class="bmd-chips">'+Ae.map(function(b){return'<button type="button" class="bmd-chip" data-go="who:'+n(V)+":"+n(b)+'">'+o(b)+" <b>"+De[b]+"</b></button>"}).join("")+"</div>");var L={};return H.forEach(function(b){L[b[9]]=(L[b[9]]||0)+1}),ee+='<input type="search" class="bmd-q" placeholder="Find a name, business or city\u2026" aria-label="Find a recipient">',Object.keys(L).length>1&&(ee+='<div class="bmd-chips" role="group" aria-label="Filter by status"><button type="button" class="bmd-chip on" data-f="">All <b>'+H.length+"</b></button>"+Object.keys(L).map(function(b){return'<button type="button" class="bmd-chip" data-f="'+n(b)+'">'+o((ke[b]||["",b])[1])+" <b>"+L[b]+"</b></button>"}).join("")+"</div>"),ee+='<p class="bmd-note bmd-cnt" aria-live="polite"></p><div class="bmd-list">'+H.map(function(b){var j=ke[b[9]]||["idle",b[9]],ye=[b[3],b[4],b[5]].filter(Boolean).join(" \xB7 "),ve=(b[2]+" "+b[3]+" "+b[4]+" "+b[5]+" "+b[6]+" "+b[1]).toLowerCase();return'<div class="bmd-row bmd-r" data-st="'+n(b[9])+'" data-s="'+n(a(ve))+'" style="--k:'+J+'"><b>'+o(b[2])+'</b><span class="bmd-tag '+j[0]+'">'+n(j[1])+"</span><small>"+o(ye)+(ye?"<br>":"")+n(b[6])+" \xB7 "+o(b[7])+(M?"":" \xB7 "+o(b[1]))+"<br>"+(b[8]||[]).map(function(Fe){return o(Je(Fe))}).join("<br>")+"</small></div>"}).join("")+"</div>",$&&(ee+="<h4>Up a level</h4>"+Xe("front:"+$.id,$.name,$.title,"",J)),ee+"</div>"};function Ve(V){var M=V.split(":"),S=M[0];if(S==="camp")return"Campaign";if(S==="front"){var H=me(M[1]);return H?H.name.replace(/ · .*/,""):"Front"}return S==="week"?"Week "+M[2]:S==="day"?d(M[1]):S==="item"?(Z[M[1]]||{}).name||"Item":S==="who"?M[1]?M[2]||(P[M[1]]||{}).label||M[1]:"Who's been emailed":M.slice(1).join(":")}function ut(V){var M=V.split(":"),S=M[0],H=[];if((S==="camp"||S==="front"||S==="week"||S==="day"||S==="item")&&H.push("camp"),S==="front"&&H.push(V),S==="week"&&(M[1]&&H.push("front:"+M[1]),H.push(V)),S==="day"){var $=M[2],J=Be(M[1]);$&&H.push("front:"+$),J&&H.push("week:"+($||"")+":"+J),H.push(V)}if(S==="item"){var De=Z[M[1]];De&&De.front&&H.push("front:"+De.front),H.push(V)}if((S==="card"||S==="rel")&&H.push(V),S==="who"){var ee=P[M[1]];H.push("camp"),ee&&ee.front&&H.push("front:"+ee.front),M[1]&&H.push("who"),M[2]&&H.push("who:"+M[1]),H.push(V)}return H}function je(V){var M=V.split(":"),S=M[0],H;try{H=S==="front"?Le.front(M[1]):S==="week"?Le.week(M[1],M[2]):S==="day"?Le.day(M[1],M[2]):S==="item"?Le.item(M[1]):S==="card"?Le.card(M.slice(1).join(":")):S==="rel"?Le.rel(M.slice(1).join(":")):S==="who"?Le.who(M[1],M.slice(2).join(":")):Le.camp()}catch(De){H="<p>Couldn't open this level.</p>",i.console&&console.warn(De)}var $=ut(V),J=$.length>1?'<nav class="bmd-crumbs" aria-label="Drill-down path">'+$.map(function(De,ee){return ee===$.length-1?"<span>"+o(Ve(De))+"</span>":'<button type="button" data-go="'+n(De)+'">'+o(Ve(De))+"</button><i>\u203A</i>"}).join("")+"</nav>":"";return J+H}function Ct(V,M,S){if(V.__bmd||(V.__bmd=1,V.classList.add("bmd"),V.addEventListener("click",function(J){var De=J.target.closest&&J.target.closest("[data-go]");if(!(!De||!V.contains(De))){var ee=De.getAttribute("data-go");ee&&(J.preventDefault(),$(ee))}})),!V.__bmdq){V.__bmdq=1;var H=function(){var J=V.querySelector(".bmd-q"),De=V.querySelector(".bmd-chip.on[data-f]"),ee=De?De.getAttribute("data-f"):"",Ae=J?J.value.trim().toLowerCase():"",L=0,b=0;V.querySelectorAll(".bmd-r").forEach(function(ye){b++;var ve=(!ee||ye.getAttribute("data-st")===ee)&&(!Ae||ye.getAttribute("data-s").indexOf(Ae)>=0);ye.hidden=!ve,ve&&L++});var j=V.querySelector(".bmd-cnt");j&&(j.textContent=Ae||ee?L+" of "+b+" shown":"")};V.addEventListener("input",function(J){J.target.classList&&J.target.classList.contains("bmd-q")&&H()}),V.addEventListener("click",function(J){var De=J.target.closest&&J.target.closest(".bmd-chip[data-f]");De&&(V.querySelectorAll(".bmd-chip[data-f]").forEach(function(ee){ee.classList.toggle("on",ee===De),ee.setAttribute("aria-pressed",ee===De)}),H())})}function $(J){V.innerHTML=je(J),V.setAttribute("data-path",J),S&&S(J);var De=V.querySelector("h3");De&&V.__focus&&(De.setAttribute("tabindex","-1"),De.focus({preventScroll:!1}))}return $(M||"camp"),V.__focus=1,$}if(typeof document<"u"&&!document.getElementById("bmd-css")){var At=document.createElement("style");At.id="bmd-css",At.textContent=g,document.head.appendChild(At)}return{mount:Ct,html:je,card:de,today:k,items:Z,fronts:K}}i.BMDrill=w,typeof Cu<"u"&&Cu.exports&&(Cu.exports=w)})(typeof window<"u"?window:globalThis)});var tg=Af(eg=>{(function(i){"use strict";if(i.DojoA2HS)return;var e=null,t={name:"this app"},n=null,s=document,r=navigator.userAgent||"",a=/iPhone|iPad|iPod/.test(r)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,o=/SamsungBrowser/.test(r),l=/Android/.test(r),c=function(){try{return i.matchMedia("(display-mode: standalone)").matches||i.matchMedia("(display-mode: fullscreen)").matches||navigator.standalone===!0}catch{return!1}},h=".a2hs-btn{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:8px 14px;border-radius:12px;border:1px solid #bff8ff;background:linear-gradient(180deg,#7ff0ff,#2fc6d8);color:#06121c;font:800 14.5px/1.1 system-ui,-apple-system,sans-serif;cursor:pointer;box-shadow:0 0 0 2px #07101c,0 0 18px -6px #5fe3f0;-webkit-tap-highlight-color:transparent;white-space:nowrap}.a2hs-btn svg{width:18px;height:18px;flex:none}.a2hs-installed .a2hs-btn,.a2hs-installed [data-a2hs-hide]{display:none!important}.a2hs-sheet{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:flex-end;justify-content:center;background:rgba(2,6,12,.7);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}.a2hs-sheet[hidden]{display:none}.a2hs-box{width:min(520px,100%);background:linear-gradient(180deg,#102036,#0b1626);border:1px solid rgba(95,227,240,.45);border-bottom:0;border-radius:18px 18px 0 0;padding:18px 18px calc(18px + env(safe-area-inset-bottom));color:#ece4d2;font:15px/1.5 system-ui,-apple-system,sans-serif;box-shadow:0 -10px 40px rgba(0,0,0,.6)}@media(min-width:700px){.a2hs-sheet{align-items:center}.a2hs-box{border-radius:18px;border-bottom:1px solid rgba(95,227,240,.45)}}.a2hs-box h3{margin:0 0 4px;font:800 19px/1.25 system-ui,sans-serif;color:#f4efe2}.a2hs-box p{margin:0 0 10px;color:#c9d3de}.a2hs-box ol{margin:0 0 12px;padding:0;list-style:none;counter-reset:s}.a2hs-box li{counter-increment:s;display:flex;gap:12px;align-items:center;margin:0 0 10px;padding:10px 12px;border:1px solid rgba(95,227,240,.25);border-radius:12px;background:rgba(7,16,28,.6)}.a2hs-box li:before{content:counter(s);flex:none;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:#5fe3f0;color:#06121c;font:900 15px/1 system-ui,sans-serif}.a2hs-box li b{color:#a8f1f8}.a2hs-ico{display:inline-grid;place-items:center;width:26px;height:26px;border-radius:6px;background:#1b2b42;vertical-align:-7px;margin:0 2px}.a2hs-ico svg{width:17px;height:17px}.a2hs-x{width:100%;min-height:46px;border-radius:12px;border:1px solid rgba(135,150,168,.5);background:transparent;color:#ece4d2;font:700 15px/1 system-ui,sans-serif;cursor:pointer}.a2hs-alt{font-size:13px;color:#8796a8;margin-top:-4px}",f='<svg viewBox="0 0 24 24" fill="none" stroke="#7ff0ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3M7 8l5-5 5 5"/><path d="M5 12v8h14v-8"/></svg>',d='<svg viewBox="0 0 24 24" fill="none" stroke="#7ff0ff" stroke-width="2" stroke-linecap="round"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/></svg>',v='<svg viewBox="0 0 24 24" fill="#7ff0ff"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>',g='<svg viewBox="0 0 24 24" fill="none" stroke="#7ff0ff" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',w='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M12 7v7M9 11l3 3 3-3"/></svg>';function m(){if(!s.getElementById("a2hs-css")){var p=s.createElement("style");p.id="a2hs-css",p.textContent=h,(s.head||s.documentElement).appendChild(p)}}function x(){c()&&s.documentElement.classList.add("a2hs-installed")}function T(){var p=t.name;return a?"<h3>Put "+p+' on your iPhone</h3><p>Two taps and it opens full screen like an app.</p><ol><li><span>Tap <b>Share</b> <span class="a2hs-ico">'+f+'</span> (bottom bar in Safari; top right in Chrome)</span></li><li><span>Scroll and tap <b>Add to Home Screen</b> <span class="a2hs-ico">'+d+"</span>, then <b>Add</b></span></li></ol>":o?"<h3>Put "+p+' on your Samsung</h3><ol><li><span>Tap the menu <span class="a2hs-ico">'+g+'</span> at the bottom right</span></li><li><span>Tap <b>Add page to</b> \u2192 <b>Home screen</b> \u2192 <b>Add</b></span></li></ol><p class="a2hs-alt">In Chrome instead: <b>\u22EE</b> \u2192 <b>Add to Home screen</b> \u2192 <b>Install</b>.</p>':l?"<h3>Put "+p+` on your phone</h3><ol><li><span>Tap Chrome's menu <span class="a2hs-ico">`+v+'</span> at the top right</span></li><li><span>Tap <b>Add to Home screen</b> \u2192 <b>Install</b></span></li></ol><p class="a2hs-alt">Samsung Internet: <b>\u2261</b> \u2192 <b>Add page to</b> \u2192 <b>Home screen</b>.</p>':"<h3>Put "+p+' on your phone</h3><p>Open this page on your phone, then:</p><ol><li><span><b>iPhone:</b> Share <span class="a2hs-ico">'+f+'</span> \u2192 <b>Add to Home Screen</b></span></li><li><span><b>Samsung / Android:</b> Chrome <b>\u22EE</b> \u2192 <b>Add to Home screen</b> (or Samsung Internet <b>\u2261</b> \u2192 <b>Add page to</b> \u2192 <b>Home screen</b>)</span></li></ol><p class="a2hs-alt">On a computer, Chrome or Edge shows an install icon in the address bar.</p>'}function I(){m(),n||(n=s.createElement("div"),n.className="a2hs-sheet",n.hidden=!0,n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label","Add to phone"),n.innerHTML='<div class="a2hs-box"><div class="a2hs-c"></div><button type="button" class="a2hs-x">Got it</button></div>',n.addEventListener("click",function(p){(p.target===n||p.target.classList.contains("a2hs-x"))&&A()}),s.addEventListener("keydown",function(p){p.key==="Escape"&&n&&!n.hidden&&(p.stopPropagation(),A())},!0),s.body.appendChild(n)),n.querySelector(".a2hs-c").innerHTML=T(),n.hidden=!1,setTimeout(function(){var p=n.querySelector(".a2hs-x");p&&p.focus()},30)}function A(){n&&(n.hidden=!0)}function F(){if(e){var p=e;e=null;try{p.prompt(),(p.userChoice||Promise.resolve()).then(function(C){(!C||C.outcome!=="accepted")&&(e=null)})}catch{I()}return}I()}function P(p){(p||s).querySelectorAll("[data-a2hs]:not([data-a2hs-w])").forEach(function(C){C.setAttribute("data-a2hs-w","1"),C.addEventListener("click",function(G){G.preventDefault(),F()})})}i.addEventListener("beforeinstallprompt",function(p){p.preventDefault(),e=p,s.documentElement.classList.add("a2hs-can")}),i.addEventListener("appinstalled",function(){e=null,s.documentElement.classList.add("a2hs-installed"),A()}),i.DojoA2HS={icon:w,open:F,steps:I,wire:P,standalone:c,button:function(p){return'<button type="button" class="a2hs-btn" data-a2hs="1" aria-haspopup="dialog">'+w+"<span>"+(p||"Add to phone")+"</span></button>"},init:function(p){if(t=p||t,m(),x(),t.sw&&"serviceWorker"in navigator&&location.protocol==="https:")try{navigator.serviceWorker.register(t.sw,{scope:t.scope||"./"}).catch(function(){})}catch{}P()}}})(typeof window<"u"?window:eg)});var Wn={veneta:{name:"Veneta",lat:44.0471,lon:-123.3513,region:"Lane County, Oregon"},eugene:{name:"Eugene",lat:44.0554,lon:-123.1159,region:"Lane County, Oregon"},springfield:{name:"Springfield",lat:44.0538,lon:-122.9811,region:"Lane County, Oregon"},florence:{name:"Florence",lat:43.9934,lon:-124.1073,region:"Lane County coast"},junctioncity:{name:"Junction City",lat:44.2119,lon:-123.2002,region:"Lane County, Oregon"},cottagegrove:{name:"Cottage Grove",lat:43.7959,lon:-123.0572,region:"Lane County, Oregon"},creswell:{name:"Creswell",lat:43.9226,lon:-123.014,region:"Lane County, Oregon"},salem:{name:"Salem",lat:44.9429,lon:-123.0351},corvallis:{name:"Corvallis",lat:44.5646,lon:-123.262},albany:{name:"Albany",lat:44.6365,lon:-123.1059},portland:{name:"Portland",lat:45.5152,lon:-122.6784},bend:{name:"Bend",lat:44.0582,lon:-121.3153},medford:{name:"Medford",lat:42.3265,lon:-122.8756},seattle:{name:"Seattle",lat:47.6062,lon:-122.3321},boise:{name:"Boise",lat:43.615,lon:-116.2023},sacramento:{name:"Sacramento",lat:38.5816,lon:-121.4944},reno:{name:"Reno",lat:39.5296,lon:-119.8138},phoenix:{name:"Phoenix",lat:33.4484,lon:-112.074},texas:{name:"Texas metros",lat:32.7767,lon:-96.797,note:"state-level marker at Dallas\u2013Fort Worth"},losangeles:{name:"Los Angeles area",lat:34.0522,lon:-118.2437,region:"Los Angeles & Orange County"},labuniversity:{name:"Lab University",lat:44.0592,lon:-123.3712,region:"HQ grounds \xB7 Veneta",landmark:"schoolhouse"},deepexhibit:{name:"Deep Exhibit",lat:44.0548,lon:-123.3262,region:"HQ grounds \xB7 Veneta",landmark:"aquarium"}},Cf=[["^Applyline$","eugene"],["^Applyline Flyer Drop","eugene"],["^Bellicon B2B","springfield"],["^Winter Overflow Test","eugene"],["^Websites \\(Your AI Guy\\)","losangeles"],["^Bella phone answering","losangeles"],["^Google Business Profiles","losangeles"],["Keepsake","losangeles"],["^Bella monthly call report","losangeles"],["^Lab University","labuniversity"],["^Deep Exhibit","deepexhibit"]],Rf={salem:"salem",corvallis:"corvallis",albany:"albany",eugene:"eugene",springfield:"springfield",portland:"portland",bend:"bend",medford:"medford",seattle:"seattle",boise:"boise",sacramento:"sacramento",reno:"reno",phoenix:"phoenix",texas:"texas"},Pf=["eugene","springfield","florence","junctioncity","cottagegrove","creswell","veneta"],il="eugene";var Mn=Math.PI/180,Qu=180/Math.PI;function If(i,e,t){let n=i.getTime()/864e5+24405875e-1,s=(n-2451545)/36525,r=(280.46646+s*(36000.76983+s*3032e-7))%360,a=357.52911+s*(35999.05029-1537e-7*s),o=.016708634-s*(42037e-9+1267e-10*s),l=Math.sin(a*Mn)*(1.914602-s*(.004817+14e-6*s))+Math.sin(2*a*Mn)*(.019993-101e-6*s)+Math.sin(3*a*Mn)*289e-6,c=r+l,h=125.04-1934.136*s,f=c-.00569-.00478*Math.sin(h*Mn),d=23+(26+(21.448-s*(46.815+s*(59e-5-s*.001813)))/60)/60,v=d+.00256*Math.cos(h*Mn),g=Math.asin(Math.sin(v*Mn)*Math.sin(f*Mn)),w=Math.tan(v*Mn/2)**2,m=4*Qu*(w*Math.sin(2*r*Mn)-2*o*Math.sin(a*Mn)+4*o*w*Math.sin(a*Mn)*Math.cos(2*r*Mn)-.5*w*w*Math.sin(4*r*Mn)-1.25*o*o*Math.sin(2*a*Mn)),T=(i.getUTCHours()*60+i.getUTCMinutes()+i.getUTCSeconds()/60+m+4*t)%1440;T<0&&(T+=1440);let I=T/4-180;I<-180&&(I+=360);let A=e*Mn,F=Math.sin(A)*Math.sin(g)+Math.cos(A)*Math.cos(g)*Math.cos(I*Mn),P=Math.acos(Math.max(-1,Math.min(1,F))),p=Math.acos(Math.max(-1,Math.min(1,(Math.sin(A)*Math.cos(P)-Math.sin(g))/(Math.cos(A)*Math.sin(P)))))*Qu;return p=I>0?(p+180)%360:(540-p)%360,{alt:90-P*Qu,az:p}}function Lf(i){let e=(i.getTime()/864e5-10957.78)/29.530588853%1;return e<0?e+1:e}function Df(i,e){let t=6371.0088,n=i*Mn,s=e*Mn,r=Math.sin(n),a=Math.cos(n);return(o,l)=>{let c=o*Mn,h=l*Mn,f=h-s,d=r*Math.sin(c)+a*Math.cos(c)*Math.cos(f),v=Math.acos(Math.max(-1,Math.min(1,d))),g=v<1e-9?1:v/Math.sin(v);return[t*g*Math.cos(c)*Math.sin(f),-t*g*(a*Math.sin(c)-r*Math.cos(c)*Math.cos(f))]}}function Nf(){let i=window.AudioContext||window.webkitAudioContext;if(!i)return{on:!1,set(){},chime(){}};let e=new i,t=e.createGain();t.gain.value=0,t.connect(e.destination);let n=e.createGain();n.gain.value=.35,n.connect(t);let s=e.createDelay(1.5),r=e.createDelay(1.5),a=e.createGain(),o=e.createBiquadFilter();s.delayTime.value=.37,r.delayTime.value=.53,a.gain.value=.48,o.type="lowpass",o.frequency.value=2200,s.connect(r),r.connect(o),o.connect(a),a.connect(s),o.connect(n);let l=e.createGain();l.gain.value=1,l.connect(t),l.connect(s);let c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=520,c.Q.value=.7;let h=e.createGain();h.gain.value=.11,c.connect(h),h.connect(l);let f=e.createOscillator(),d=e.createGain();f.frequency.value=.045,d.gain.value=260,f.connect(d),d.connect(c.frequency),f.start(),[[55,"sawtooth",.22],[55.4,"sawtooth",.18],[82.4,"triangle",.35],[110,"triangle",.22],[164.8,"sine",.14],[220.6,"sine",.05]].forEach(([P,p,C])=>{let G=e.createOscillator(),O=e.createGain();G.type=p,G.frequency.value=P,O.gain.value=C,G.connect(O),O.connect(c),G.start()});let v=e.createBuffer(1,e.sampleRate*2,e.sampleRate),g=v.getChannelData(0);for(let P=0;P<g.length;P++)g[P]=Math.random()*2-1;let w=e.createBufferSource();w.buffer=v,w.loop=!0;let m=e.createBiquadFilter();m.type="bandpass",m.frequency.value=900,m.Q.value=.6;let x=e.createGain();x.gain.value=.012,w.connect(m),m.connect(x),x.connect(l),w.start();let T=[440,523.25,587.33,659.25,783.99,880,1046.5];function I(P,p=.5,C=0){let G=e.currentTime+C;[[1,1],[2.76,.35],[5.4,.12]].forEach(([O,z])=>{let X=e.createOscillator(),k=e.createGain();X.type="sine",X.frequency.value=P*O,k.gain.setValueAtTime(0,G),k.gain.linearRampToValueAtTime(p*z*.12,G+.01),k.gain.exponentialRampToValueAtTime(1e-4,G+3.2/O+.4),X.connect(k),k.connect(l),X.start(G),X.stop(G+4)})}let A=null,F={on:!1,set(P){F.on=P,e.state==="suspended"&&e.resume();let p=e.currentTime;if(t.gain.cancelScheduledValues(p),t.gain.setValueAtTime(t.gain.value,p),t.gain.linearRampToValueAtTime(P?.55:0,p+(P?2.5:.6)),clearTimeout(A),P){let C=()=>{I(T[Math.floor(Math.random()*5)]/2,.35),A=setTimeout(C,7e3+Math.random()*9e3)};A=setTimeout(C,2500)}},route(){F.on&&(I(T[3]/2,.22),I(T[5]/2,.16,.16),I(T[6]/2,.1,.34))},chime(P=0){if(!F.on)return;let p=T[P%T.length];I(p,.55),I(p*1.5,.3,.12)}};return F}var Tp=0,kh=1,Ap=2;var To=1,Ep=2,pa=3,Hs=0,Bn=1,Tn=2,Ms=0,ma=1,Pn=2,zh=3,Gh=4,Cp=5;var gr=100,Rp=101,Pp=102,Ip=103,Lp=104,Dp=200,Np=201,Up=202,Fp=203,Vh=204,Hh=205,Op=206,Bp=207,kp=208,zp=209,Gp=210,Vp=211,Hp=212,Wp=213,Xp=214,Vl=0,Hl=1,Wl=2,jr=3,Xl=4,ql=5,$l=6,Yl=7,Wh=0,qp=1,$p=2,as=0,Xh=1,qh=2,$h=3,Yh=4,Zh=5,Jh=6,jh=7;var Kh=300,Ss=301,Ws=302,Ao=303,Eo=304,Zl=1e3,Ii=1001,Jl=1002,mn=1003,Pc=1004;var Qh=1005;var wn=1006,Yp=1007;var ws=1008;var Zn=1009,ed=1010,td=1011,ga=1012,Ic=1013,Wi=1014,Ti=1015,_n=1016,Lc=1017,Dc=1018,vr=1020,nd=35902,id=35899,sd=1021,rd=1022,Xi=1023,ts=1026,os=1027,Nc=1028,Uc=1029,ls=1030,Fc=1031;var Oc=1033,Co=33776,Ro=33777,Po=33778,Io=33779,Bc=35840,kc=35841,zc=35842,Gc=35843,Vc=36196,Hc=37492,Wc=37496,Xc=37488,qc=37489,Lo=37490,$c=37491,Yc=37808,Zc=37809,Jc=37810,jc=37811,Kc=37812,Qc=37813,eu=37814,tu=37815,nu=37816,iu=37817,su=37818,ru=37819,au=37820,ou=37821,lu=36492,cu=36494,uu=36495,hu=36283,du=36284,Do=36285,fu=36286;var Ja=2300,jl=2301,kl=2302,Ch=2303,Rh=2400,Ph=2401,Ih=2402;var Zp=3200;var ad=0,Jp=1,li="",yi="srgb",rr="srgb-linear",ja="linear",jt="srgb";var zl=7680;var jp=519,Kp=512,Qp=513,em=514,od=515,tm=516,nm=517,ld=518,cd=519,ud=35044;var hd="300 es",Li=2e3,Ka=2001;function jg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Kg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Kg.Float16Array=Float16Array);function Qg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function im(){let i=Kr("canvas");return i.style.display="block",i}var Uf={},Qr=null;function Qa(...i){let e="THREE."+i.shift();Qr?Qr("log",e,...i):console.log(e,...i)}function sm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Tt(...i){i=sm(i);let e="THREE."+i.shift();if(Qr)Qr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function wt(...i){i=sm(i);let e="THREE."+i.shift();if(Qr)Qr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function es(...i){let e=i.join(" ");e in Uf||(Uf[e]=!0,Tt(...i))}function rm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var am={[Vl]:Vl,[Wl]:$l,[Xl]:Xl,[jr]:ql,[Hl]:Hl,[$l]:Wl,[Yl]:Yl,[ql]:jr},ns=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var eh=Math.PI/180,Kl=180/Math.PI;function Xs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xn[i&255]+Xn[i>>8&255]+Xn[i>>16&255]+Xn[i>>24&255]+"-"+Xn[e&255]+Xn[e>>8&255]+"-"+Xn[e>>16&15|64]+Xn[e>>24&255]+"-"+Xn[t&63|128]+Xn[t>>8&255]+"-"+Xn[t>>16&255]+Xn[t>>24&255]+Xn[n&255]+Xn[n>>8&255]+Xn[n>>16&255]+Xn[n>>24&255]).toLowerCase()}function Gt(i,e,t){return Math.max(e,Math.min(t,i))}function e0(i,e){return(i%e+e)%e}function th(i,e,t){return(1-t)*i+t*e}function pu(i){return Math.pow(2,Math.floor(Math.log2(i)))}function mu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function om(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=mu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function lm(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=mu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var vd=class vd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Gt(this.x,e.x,t.x),this.y=Gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Gt(this.x,e,t),this.y=Gt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vd.prototype.isVector2=!0;var Ne=vd,_i=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],v=r[a+1],g=r[a+2],w=r[a+3];if(f!==w||l!==d||c!==v||h!==g){let m=l*d+c*v+h*g+f*w;m<0&&(d=-d,v=-v,g=-g,w=-w,m=-m);let x=1-o;if(m<.9995){let T=Math.acos(m),I=Math.sin(T);x=Math.sin(x*T)/I,o=Math.sin(o*T)/I,l=l*x+d*o,c=c*x+v*o,h=h*x+g*o,f=f*x+w*o}else{l=l*x+d*o,c=c*x+v*o,h=h*x+g*o,f=f*x+w*o;let T=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=T,c*=T,h*=T,f*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],v=r[a+2],g=r[a+3];return e[t]=o*g+h*f+l*v-c*d,e[t+1]=l*g+h*d+c*f-o*v,e[t+2]=c*g+h*v+o*d-l*f,e[t+3]=h*g-o*f-l*d-c*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),v=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*v*g,this._y=c*v*f-d*h*g,this._z=c*h*g+d*v*f,this._w=c*h*f-d*v*g;break;case"YXZ":this._x=d*h*f+c*v*g,this._y=c*v*f-d*h*g,this._z=c*h*g-d*v*f,this._w=c*h*f+d*v*g;break;case"ZXY":this._x=d*h*f-c*v*g,this._y=c*v*f+d*h*g,this._z=c*h*g+d*v*f,this._w=c*h*f-d*v*g;break;case"ZYX":this._x=d*h*f-c*v*g,this._y=c*v*f+d*h*g,this._z=c*h*g-d*v*f,this._w=c*h*f+d*v*g;break;case"YZX":this._x=d*h*f+c*v*g,this._y=c*v*f+d*h*g,this._z=c*h*g-d*v*f,this._w=c*h*f-d*v*g;break;case"XZY":this._x=d*h*f-c*v*g,this._y=c*v*f-d*h*g,this._z=c*h*g+d*v*f,this._w=c*h*f+d*v*g;break;default:Tt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=n+o+f;if(d>0){let v=.5/Math.sqrt(d+1);this._w=.25/v,this._x=(h-l)*v,this._y=(r-c)*v,this._z=(a-s)*v}else if(n>o&&n>f){let v=2*Math.sqrt(1+n-o-f);this._w=(h-l)/v,this._x=.25*v,this._y=(s+a)/v,this._z=(r+c)/v}else if(o>f){let v=2*Math.sqrt(1+o-n-f);this._w=(r-c)/v,this._x=(s+a)/v,this._y=.25*v,this._z=(l+h)/v}else{let v=2*Math.sqrt(1+f-n-o);this._w=(a-s)/v,this._x=(r+c)/v,this._y=(l+h)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},xd=class xd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ff.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ff.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Gt(this.x,e.x,t.x),this.y=Gt(this.y,e.y,t.y),this.z=Gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Gt(this.x,e,t),this.y=Gt(this.y,e,t),this.z=Gt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nh.copy(this).projectOnVector(e),this.sub(nh)}reflect(e){return this.sub(nh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xd.prototype.isVector3=!0;var B=xd,nh=new B,Ff=new _i,yd=class yd{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],v=n[5],g=n[8],w=s[0],m=s[3],x=s[6],T=s[1],I=s[4],A=s[7],F=s[2],P=s[5],p=s[8];return r[0]=a*w+o*T+l*F,r[3]=a*m+o*I+l*P,r[6]=a*x+o*A+l*p,r[1]=c*w+h*T+f*F,r[4]=c*m+h*I+f*P,r[7]=c*x+h*A+f*p,r[2]=d*w+v*T+g*F,r[5]=d*m+v*I+g*P,r[8]=d*x+v*A+g*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,d=o*l-h*r,v=c*r-a*l,g=t*f+n*d+s*v;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/g;return e[0]=f*w,e[1]=(s*c-h*n)*w,e[2]=(o*n-s*a)*w,e[3]=d*w,e[4]=(h*t-s*l)*w,e[5]=(s*r-o*t)*w,e[6]=v*w,e[7]=(n*l-c*t)*w,e[8]=(a*t-n*r)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return es("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ih.makeScale(e,t)),this}rotate(e){return es("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ih.makeRotation(-e)),this}translate(e,t){return es("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ih.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};yd.prototype.isMatrix3=!0;var Rt=yd,ih=new Rt,Of=new Rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bf=new Rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function t0(){let i={enabled:!0,workingColorSpace:rr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===jt&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===jt&&(s.r=Jr(s.r),s.g=Jr(s.g),s.b=Jr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?ja:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[rr]:{primaries:e,whitePoint:n,transfer:ja,toXYZ:Of,fromXYZ:Bf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yi},outputColorSpaceConfig:{drawingBufferColorSpace:yi}},[yi]:{primaries:e,whitePoint:n,transfer:jt,toXYZ:Of,fromXYZ:Bf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yi}}}),i}var Xt=t0();function _s(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Jr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ir,Ql=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ir===void 0&&(Ir=Kr("canvas")),Ir.width=e.width,Ir.height=e.height;let s=Ir.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ir}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Kr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_s(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_s(t[n]/255)*255):t[n]=_s(t[n]);return{data:t,width:e.width,height:e.height}}else return Tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},n0=0,ea=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Xs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(sh(s[a].image)):r.push(sh(s[a]))}else r=sh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function sh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ql.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Tt("Texture: Unable to serialize Texture."),{})}var i0=0,rh=new B,$n=class i extends ns{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ii,s=Ii,r=wn,a=ws,o=Xi,l=Zn,c=i.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Xs(),this.name="",this.source=new ea(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rh).x}get height(){return this.source.getSize(rh).y}get depth(){return this.source.getSize(rh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Tt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zl:e.x=e.x-Math.floor(e.x);break;case Ii:e.x=e.x<0?0:1;break;case Jl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zl:e.y=e.y-Math.floor(e.y);break;case Ii:e.y=e.y<0?0:1;break;case Jl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=Kh;$n.DEFAULT_ANISOTROPY=1;var _d=class _d{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Gt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],v=l[5],g=l[9],w=l[2],m=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-w)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+w)<.1&&Math.abs(g+m)<.1&&Math.abs(c+v+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(c+1)/2,A=(v+1)/2,F=(x+1)/2,P=(h+d)/4,p=(f+w)/4,C=(g+m)/4;return I>A&&I>F?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=P/n,r=p/n):A>F?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=P/s,r=C/s):F<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),n=p/r,s=C/r),this.set(n,s,r,t),this}let T=Math.sqrt((m-g)*(m-g)+(f-w)*(f-w)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(f-w)/T,this.z=(d-h)/T,this.w=Math.acos((c+v+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Gt(this.x,e.x,t.x),this.y=Gt(this.y,e.y,t.y),this.z=Gt(this.z,e.z,t.z),this.w=Gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Gt(this.x,e,t),this.y=Gt(this.y,e,t),this.z=Gt(this.z,e,t),this.w=Gt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};_d.prototype.isVector4=!0;var $t=_d,ec=class extends ns{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new $n({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ea(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends ec{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},eo=class extends $n{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var tc=class extends $n{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Rc=class Rc{constructor(e,t,n,s,r,a,o,l,c,h,f,d,v,g,w,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,d,v,g,w,m)}set(e,t,n,s,r,a,o,l,c,h,f,d,v,g,w,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=d,x[3]=v,x[7]=g,x[11]=w,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Rc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Lr.setFromMatrixColumn(e,0).length(),r=1/Lr.setFromMatrixColumn(e,1).length(),a=1/Lr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*h,v=a*f,g=o*h,w=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=v+g*c,t[5]=d-w*c,t[9]=-o*l,t[2]=w-d*c,t[6]=g+v*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,v=l*f,g=c*h,w=c*f;t[0]=d+w*o,t[4]=g*o-v,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=v*o-g,t[6]=w+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,v=l*f,g=c*h,w=c*f;t[0]=d-w*o,t[4]=-a*f,t[8]=g+v*o,t[1]=v+g*o,t[5]=a*h,t[9]=w-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,v=a*f,g=o*h,w=o*f;t[0]=l*h,t[4]=g*c-v,t[8]=d*c+w,t[1]=l*f,t[5]=w*c+d,t[9]=v*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,v=a*c,g=o*l,w=o*c;t[0]=l*h,t[4]=w-d*f,t[8]=g*f+v,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=v*f+g,t[10]=d-w*f}else if(e.order==="XZY"){let d=a*l,v=a*c,g=o*l,w=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+w,t[5]=a*h,t[9]=v*f-g,t[2]=g*f-v,t[6]=o*h,t[10]=w*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(s0,e,r0)}lookAt(e,t,n){let s=this.elements;return vi.subVectors(e,t),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),Ps.crossVectors(n,vi),Ps.lengthSq()===0&&(Math.abs(n.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),Ps.crossVectors(n,vi)),Ps.normalize(),sl.crossVectors(vi,Ps),s[0]=Ps.x,s[4]=sl.x,s[8]=vi.x,s[1]=Ps.y,s[5]=sl.y,s[9]=vi.y,s[2]=Ps.z,s[6]=sl.z,s[10]=vi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],v=n[13],g=n[2],w=n[6],m=n[10],x=n[14],T=n[3],I=n[7],A=n[11],F=n[15],P=s[0],p=s[4],C=s[8],G=s[12],O=s[1],z=s[5],X=s[9],k=s[13],K=s[2],Z=s[6],me=s[10],ie=s[14],be=s[3],de=s[7],_e=s[11],We=s[15];return r[0]=a*P+o*O+l*K+c*be,r[4]=a*p+o*z+l*Z+c*de,r[8]=a*C+o*X+l*me+c*_e,r[12]=a*G+o*k+l*ie+c*We,r[1]=h*P+f*O+d*K+v*be,r[5]=h*p+f*z+d*Z+v*de,r[9]=h*C+f*X+d*me+v*_e,r[13]=h*G+f*k+d*ie+v*We,r[2]=g*P+w*O+m*K+x*be,r[6]=g*p+w*z+m*Z+x*de,r[10]=g*C+w*X+m*me+x*_e,r[14]=g*G+w*k+m*ie+x*We,r[3]=T*P+I*O+A*K+F*be,r[7]=T*p+I*z+A*Z+F*de,r[11]=T*C+I*X+A*me+F*_e,r[15]=T*G+I*k+A*ie+F*We,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],v=e[14],g=e[3],w=e[7],m=e[11],x=e[15],T=l*v-c*d,I=o*v-c*f,A=o*d-l*f,F=a*v-c*h,P=a*d-l*h,p=a*f-o*h;return t*(w*T-m*I+x*A)-n*(g*T-m*F+x*P)+s*(g*I-w*F+x*p)-r*(g*A-w*P+m*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],v=e[11],g=e[12],w=e[13],m=e[14],x=e[15],T=t*o-n*a,I=t*l-s*a,A=t*c-r*a,F=n*l-s*o,P=n*c-r*o,p=s*c-r*l,C=h*w-f*g,G=h*m-d*g,O=h*x-v*g,z=f*m-d*w,X=f*x-v*w,k=d*x-v*m,K=T*k-I*X+A*z+F*O-P*G+p*C;if(K===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/K;return e[0]=(o*k-l*X+c*z)*Z,e[1]=(s*X-n*k-r*z)*Z,e[2]=(w*p-m*P+x*F)*Z,e[3]=(d*P-f*p-v*F)*Z,e[4]=(l*O-a*k-c*G)*Z,e[5]=(t*k-s*O+r*G)*Z,e[6]=(m*A-g*p-x*I)*Z,e[7]=(h*p-d*A+v*I)*Z,e[8]=(a*X-o*O+c*C)*Z,e[9]=(n*O-t*X-r*C)*Z,e[10]=(g*P-w*A+x*T)*Z,e[11]=(f*A-h*P-v*T)*Z,e[12]=(o*G-a*z-l*C)*Z,e[13]=(t*z-n*G+s*C)*Z,e[14]=(w*I-g*F-m*T)*Z,e[15]=(h*F-f*I+d*T)*Z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,d=r*c,v=r*h,g=r*f,w=a*h,m=a*f,x=o*f,T=l*c,I=l*h,A=l*f,F=n.x,P=n.y,p=n.z;return s[0]=(1-(w+x))*F,s[1]=(v+A)*F,s[2]=(g-I)*F,s[3]=0,s[4]=(v-A)*P,s[5]=(1-(d+x))*P,s[6]=(m+T)*P,s[7]=0,s[8]=(g+I)*p,s[9]=(m-T)*p,s[10]=(1-(d+w))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Lr.set(s[0],s[1],s[2]).length(),o=Lr.set(s[4],s[5],s[6]).length(),l=Lr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Bi.copy(this);let c=1/a,h=1/o,f=1/l;return Bi.elements[0]*=c,Bi.elements[1]*=c,Bi.elements[2]*=c,Bi.elements[4]*=h,Bi.elements[5]*=h,Bi.elements[6]*=h,Bi.elements[8]*=f,Bi.elements[9]*=f,Bi.elements[10]*=f,t.setFromRotationMatrix(Bi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Li,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),v=(n+s)/(n-s),g,w;if(l)g=r/(a-r),w=a*r/(a-r);else if(o===Li)g=-(a+r)/(a-r),w=-2*a*r/(a-r);else if(o===Ka)g=-a/(a-r),w=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=v,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=w,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Li,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),v=-(n+s)/(n-s),g,w;if(l)g=1/(a-r),w=a/(a-r);else if(o===Li)g=-2/(a-r),w=-(a+r)/(a-r);else if(o===Ka)g=-1/(a-r),w=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=v,c[2]=0,c[6]=0,c[10]=g,c[14]=w,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Rc.prototype.isMatrix4=!0;var Yt=Rc,Lr=new B,Bi=new Yt,s0=new B(0,0,0),r0=new B(1,1,1),Ps=new B,sl=new B,vi=new B,kf=new Yt,zf=new _i,Ns=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],v=s[10];switch(t){case"XYZ":this._y=Math.asin(Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,v),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,v),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,v),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Gt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,v),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,v));break;case"XZY":this._z=Math.asin(-Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,v),this._y=0);break;default:Tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return kf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zf.setFromEuler(this),this.setFromQuaternion(zf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ns.DEFAULT_ORDER="XYZ";var ta=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},a0=0,Gf=new B,Dr=new _i,ps=new Yt,rl=new B,Oa=new B,o0=new B,l0=new _i,Vf=new B(1,0,0),Hf=new B(0,1,0),Wf=new B(0,0,1),Xf={type:"added"},c0={type:"removed"},Nr={type:"childadded",child:null},ah={type:"childremoved",child:null},oh=!0,lh=!0,Yn=class i extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=Xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new Ns,n=new _i,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Rt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=oh,this.matrixWorldAutoUpdate=lh,this.matrixWorldNeedsUpdate=!1,this.layers=new ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Dr.setFromAxisAngle(e,t),this.quaternion.multiply(Dr),this}rotateOnWorldAxis(e,t){return Dr.setFromAxisAngle(e,t),this.quaternion.premultiply(Dr),this}rotateX(e){return this.rotateOnAxis(Vf,e)}rotateY(e){return this.rotateOnAxis(Hf,e)}rotateZ(e){return this.rotateOnAxis(Wf,e)}translateOnAxis(e,t){return Gf.copy(e).applyQuaternion(this.quaternion),this.position.add(Gf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vf,e)}translateY(e){return this.translateOnAxis(Hf,e)}translateZ(e){return this.translateOnAxis(Wf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ps.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?rl.copy(e):rl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ps.lookAt(Oa,rl,this.up):ps.lookAt(rl,Oa,this.up),this.quaternion.setFromRotationMatrix(ps),s&&(ps.extractRotation(s.matrixWorld),Dr.setFromRotationMatrix(ps),this.quaternion.premultiply(Dr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(wt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xf),Nr.child=e,this.dispatchEvent(Nr),Nr.child=null):wt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(c0),ah.child=e,this.dispatchEvent(ah),ah.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ps.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ps.multiply(e.parent.matrixWorld)),e.applyMatrix4(ps),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xf),Nr.child=e,this.dispatchEvent(Nr),Nr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oa,e,o0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oa,l0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),d=a(e.skeletons),v=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),v.length>0&&(n.animations=v),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return es('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){es('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return es('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){es('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lh=e}};Yn.DEFAULT_UP=new B(0,1,0);var On=class extends Yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},u0={type:"move"},na=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let w of e.hand.values()){let m=t.getJointPose(w,n),x=this._getHandJoint(c,w);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),v=.02,g=.005;c.inputState.pinching&&d>v+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=v-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(u0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new On;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},cm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},Qs={h:0,s:0,l:0};function ch(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Mt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Xt.workingColorSpace){if(e=e0(e,1),t=Gt(t,0,1),n=Gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ch(a,r,e+1/3),this.g=ch(a,r,e),this.b=ch(a,r,e-1/3)}return Xt.colorSpaceToWorking(this,s),this}setStyle(e,t=yi){function n(r){r!==void 0&&parseFloat(r)<1&&Tt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Tt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yi){let n=cm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}copyLinearToSRGB(e){return this.r=Jr(e.r),this.g=Jr(e.g),this.b=Jr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yi){return Xt.workingToColorSpace(qn.copy(this),e),Math.round(Gt(qn.r*255,0,255))*65536+Math.round(Gt(qn.g*255,0,255))*256+Math.round(Gt(qn.b*255,0,255))}getHexString(e=yi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xt.workingColorSpace){Xt.workingToColorSpace(qn.copy(this),t);let n=qn.r,s=qn.g,r=qn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Xt.workingColorSpace){return Xt.workingToColorSpace(qn.copy(this),t),e.r=qn.r,e.g=qn.g,e.b=qn.b,e}getStyle(e=yi){Xt.workingToColorSpace(qn.copy(this),e);let t=qn.r,n=qn.g,s=qn.b;return e!==yi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(Qs),ki.s===0&&(ki.h=Qs.h),Qs.s===0&&(Qs.h=ki.h);let n=th(ki.h,Qs.h,t),s=th(ki.s,Qs.s,t),r=th(ki.l,Qs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qn=new Mt;Mt.NAMES=cm;var to=class extends Yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ns,this.environmentIntensity=1,this.environmentRotation=new Ns,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},zi=new B,ms=new B,uh=new B,gs=new B,Ur=new B,Fr=new B,qf=new B,hh=new B,dh=new B,fh=new B,ph=new $t,mh=new $t,gh=new $t,ia=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),zi.subVectors(e,t),s.cross(zi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){zi.subVectors(s,t),ms.subVectors(n,t),uh.subVectors(e,t);let a=zi.dot(zi),o=zi.dot(ms),l=zi.dot(uh),c=ms.dot(ms),h=ms.dot(uh),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,v=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-v-g,g,v)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,gs)===null?!1:gs.x>=0&&gs.y>=0&&gs.x+gs.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,gs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gs.x),l.addScaledVector(a,gs.y),l.addScaledVector(o,gs.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ph.setScalar(0),mh.setScalar(0),gh.setScalar(0),ph.fromBufferAttribute(e,t),mh.fromBufferAttribute(e,n),gh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ph,r.x),a.addScaledVector(mh,r.y),a.addScaledVector(gh,r.z),a}static isFrontFacing(e,t,n,s){return zi.subVectors(n,t),ms.subVectors(e,t),zi.cross(ms).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zi.subVectors(this.c,this.b),ms.subVectors(this.a,this.b),zi.cross(ms).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ur.subVectors(s,n),Fr.subVectors(r,n),hh.subVectors(e,n);let l=Ur.dot(hh),c=Fr.dot(hh);if(l<=0&&c<=0)return t.copy(n);dh.subVectors(e,s);let h=Ur.dot(dh),f=Fr.dot(dh);if(h>=0&&f<=h)return t.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Ur,a);fh.subVectors(e,r);let v=Ur.dot(fh),g=Fr.dot(fh);if(g>=0&&v<=g)return t.copy(r);let w=v*c-l*g;if(w<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Fr,o);let m=h*g-v*f;if(m<=0&&f-h>=0&&v-g>=0)return qf.subVectors(r,s),o=(f-h)/(f-h+(v-g)),t.copy(s).addScaledVector(qf,o);let x=1/(m+w+d);return a=w*x,o=d*x,t.copy(n).addScaledVector(Ur,a).addScaledVector(Fr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},is=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Gi):Gi.fromBufferAttribute(r,a),Gi.applyMatrix4(e.matrixWorld),this.expandByPoint(Gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),al.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),al.copy(n.boundingBox)),al.applyMatrix4(e.matrixWorld),this.union(al)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Gi),Gi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ba),ol.subVectors(this.max,Ba),Or.subVectors(e.a,Ba),Br.subVectors(e.b,Ba),kr.subVectors(e.c,Ba),!vh(h0,Or,Br,kr,ol)))return!1;Is.subVectors(Br,Or),Ls.subVectors(kr,Br),er.subVectors(Or,kr);let t=[0,-Is.z,Is.y,0,-Ls.z,Ls.y,0,-er.z,er.y,Is.z,0,-Is.x,Ls.z,0,-Ls.x,er.z,0,-er.x,-Is.y,Is.x,0,-Ls.y,Ls.x,0,-er.y,er.x,0];return vh(t,Or,Br,kr,ol)?(ll.crossVectors(Is,Ls),t=[ll.x,ll.y,ll.z],vh(t,Or,Br,kr,ol)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vs=[new B,new B,new B,new B,new B,new B,new B,new B],Gi=new B,al=new is,Or=new B,Br=new B,kr=new B,Is=new B,Ls=new B,er=new B,Ba=new B,ol=new B,ll=new B,tr=new B,h0=[1,0,0,0,1,0,0,0,1];function vh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){tr.fromArray(i,r);let o=s.x*Math.abs(tr.x)+s.y*Math.abs(tr.y)+s.z*Math.abs(tr.z),l=e.dot(tr),c=t.dot(tr),h=n.dot(tr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Sn=new B,cl=new Ne,d0=0,Di=class extends ns{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:d0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ud,this.updateRanges=[],this.gpuType=Ti,this.version=0,this._normalizationScale=e!==void 0?mu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)cl.fromBufferAttribute(this,t),cl.applyMatrix3(e),this.setXY(t,cl.x,cl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix3(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):om(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):lm(e,this.array)}};var no=class extends Di{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ar=class extends Di{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends Di{constructor(e,t,n){super(new Float32Array(e),t,n)}},f0=new is,ka=new B,xh=new B,ss=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):f0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ka.subVectors(e,this.center);let t=ka.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ka,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ka.copy(e.center).add(xh)),this.expandByPoint(ka.copy(e.center).sub(xh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},p0=0,Pi=new Yt,yh=new Yn,zr=new B,xi=new is,za=new is,Ki=new B,ul=new B,hl=new B,Zt=class i extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=Xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jg(e)?ar:no)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Pi.makeRotationFromQuaternion(e),this.applyMatrix4(Pi),this}rotateX(e){return Pi.makeRotationX(e),this.applyMatrix4(Pi),this}rotateY(e){return Pi.makeRotationY(e),this.applyMatrix4(Pi),this}rotateZ(e){return Pi.makeRotationZ(e),this.applyMatrix4(Pi),this}translate(e,t,n){return Pi.makeTranslation(e,t,n),this.applyMatrix4(Pi),this}scale(e,t,n){return Pi.makeScale(e,t,n),this.applyMatrix4(Pi),this}lookAt(e){return yh.lookAt(e),yh.updateMatrix(),this.applyMatrix4(yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zr).negate(),this.translate(zr.x,zr.y,zr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new et(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];xi.setFromBufferAttribute(r),this.morphTargetsRelative?(ul.addVectors(this.boundingBox.min,xi.min),hl.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(ul),this.boundingBox.expandByPoint(hl)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(xi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];za.setFromBufferAttribute(o),this.morphTargetsRelative?(ul.addVectors(xi.min,za.min),hl.addVectors(xi.max,za.max),xi.expandByPoint(ul),xi.expandByPoint(hl)):(xi.expandByPoint(za.min),xi.expandByPoint(za.max))}xi.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ki.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ki));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ki.fromBufferAttribute(o,c),l&&(zr.fromBufferAttribute(e,c),Ki.add(zr)),s=Math.max(s,n.distanceToSquared(Ki))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Di(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let G=0;G<n.count;G++)o[G]=new B,l[G]=new B;let h=new B,f=new B,d=new B,v=new Ne,g=new Ne,w=new Ne,m=new B,x=new B;function T(G,O,z){c[G]=c[O]=c[z]=1,h.fromBufferAttribute(n,G),f.fromBufferAttribute(n,O),d.fromBufferAttribute(n,z),v.fromBufferAttribute(r,G),g.fromBufferAttribute(r,O),w.fromBufferAttribute(r,z),f.sub(h),d.sub(h),g.sub(v),w.sub(v);let X=1/(g.x*w.y-w.x*g.y);isFinite(X)&&(m.copy(f).multiplyScalar(w.y).addScaledVector(d,-g.y).multiplyScalar(X),x.copy(d).multiplyScalar(g.x).addScaledVector(f,-w.x).multiplyScalar(X),o[G].add(m),o[O].add(m),o[z].add(m),l[G].add(x),l[O].add(x),l[z].add(x))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let G=0,O=I.length;G<O;++G){let z=I[G],X=z.start,k=z.count;for(let K=X,Z=Math.min(e.count,X+k);K<Z;K+=3)T(e.getX(K+0),e.getX(K+1),e.getX(K+2))}let A=new B,F=new B,P=new B,p=new B;function C(G){P.fromBufferAttribute(s,G),p.copy(P);let O=o[G];A.copy(O),A.sub(P.multiplyScalar(P.dot(O))).normalize(),A.lengthSq()===0&&(Math.abs(p.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(p,A).normalize()),F.crossVectors(p,O);let X=F.dot(l[G])<0?-1:1;a.setXYZW(G,A.x,A.y,A.z,X)}for(let G=0,O=n.count;G<O;++G)c[G]&&C(G);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Di(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,v=n.count;d<v;d++)n.setXYZ(d,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,f=new B;if(e)for(let d=0,v=e.count;d<v;d+=3){let g=e.getX(d+0),w=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,w),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,w),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(w,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,v=t.count;d<v;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ki.fromBufferAttribute(e,t),Ki.normalize(),e.setXYZ(t,Ki.x,Ki.y,Ki.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),v=0,g=0;for(let w=0,m=l.length;w<m;w++){o.isInterleavedBufferAttribute?v=l[w]*o.data.stride+o.offset:v=l[w]*h;for(let x=0;x<h;x++)d[g++]=c[v++]}return new Di(d,h,f)}if(this.index===null)return Tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],v=e(d,n);l.push(v)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let v=c[f];h.push(v.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,v=f.length;d<v;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},nc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ud,this.updateRanges=[],this.version=0,this.uuid=Xs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=$f(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=$f(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function $f(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Xs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ei=new B,io=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?mu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.applyMatrix4(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.applyNormalMatrix(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.transformDirection(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Qa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Di(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Qa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):om(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):lm(e,this.data.array)}},_h=new B,m0=new B,g0=new Rt,Vi=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=_h.subVectors(n,t).cross(m0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(_h),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||g0.getNormalMatrix(e),s=this.coplanarPoint(_h).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},v0=0,rs=class extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=Xs(),this.name="",this.type="Material",this.blending=ma,this.side=Hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vh,this.blendDst=Hh,this.blendEquation=gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zl,this.stencilZFail=zl,this.stencilZPass=zl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Tt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Mt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Vi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ne().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},sa=class extends rs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gr,Ga=new B,Vr=new B,Hr=new B,Wr=new Ne,Va=new Ne,um=new Yt,dl=new B,Ha=new B,fl=new B,Yf=new Ne,bh=new Ne,Zf=new Ne,so=class extends Yn{constructor(e=new sa){if(super(),this.isSprite=!0,this.type="Sprite",Gr===void 0){Gr=new Zt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new nc(t,5);Gr.setIndex([0,1,2,0,2,3]),Gr.setAttribute("position",new io(n,3,0,!1)),Gr.setAttribute("uv",new io(n,2,3,!1))}this.geometry=Gr,this.material=e,this.center=new Ne(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&wt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vr.setFromMatrixScale(this.matrixWorld),um.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Hr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vr.multiplyScalar(-Hr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;pl(dl.set(-.5,-.5,0),Hr,a,Vr,s,r),pl(Ha.set(.5,-.5,0),Hr,a,Vr,s,r),pl(fl.set(.5,.5,0),Hr,a,Vr,s,r),Yf.set(0,0),bh.set(1,0),Zf.set(1,1);let o=e.ray.intersectTriangle(dl,Ha,fl,!1,Ga);if(o===null&&(pl(Ha.set(-.5,.5,0),Hr,a,Vr,s,r),bh.set(0,1),o=e.ray.intersectTriangle(dl,fl,Ha,!1,Ga),o===null))return;let l=e.ray.origin.distanceTo(Ga);l<e.near||l>e.far||t.push({distance:l,point:Ga.clone(),uv:ia.getInterpolation(Ga,dl,Ha,fl,Yf,bh,Zf,new Ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function pl(i,e,t,n,s,r){Wr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Va.x=r*Wr.x-s*Wr.y,Va.y=s*Wr.x+r*Wr.y):Va.copy(Wr),i.copy(e),i.x+=Va.x,i.y+=Va.y,i.applyMatrix4(um)}var xs=new B,Mh=new B,ml=new B,gl=new B,or=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xs.copy(this.origin).addScaledVector(this.direction,t),xs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Mh.copy(e).add(t).multiplyScalar(.5),ml.copy(t).sub(e).normalize(),gl.copy(this.origin).sub(Mh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ml),o=gl.dot(this.direction),l=-gl.dot(ml),c=gl.lengthSq(),h=Math.abs(1-a*a),f,d,v,g;if(h>0)if(f=a*l-o,d=a*o-l,g=r*h,f>=0)if(d>=-g)if(d<=g){let w=1/h;f*=w,d*=w,v=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),v=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),v=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),v=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),v=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),v=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),v=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Mh).addScaledVector(ml,d),v}intersectSphere(e,t){if(e.radius<0)return null;xs.subVectors(e.center,this.origin);let n=xs.dot(this.direction),s=xs.dot(xs)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,xs)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,d=e.y-a.y,v=e.z-a.z,g=t.x-a.x,w=t.y-a.y,m=t.z-a.z,x=n.x-a.x,T=n.y-a.y,I=n.z-a.z,A=Math.abs(l),F=Math.abs(c),P=Math.abs(h),p,C,G,O,z,X,k,K,Z,me,ie,be;if(A>=F&&A>=P?(G=l,X=f,Z=g,be=x,l>=0?(p=c,C=h,O=d,z=v,k=w,K=m,me=T,ie=I):(p=h,C=c,O=v,z=d,k=m,K=w,me=I,ie=T)):F>=P?(G=c,X=d,Z=w,be=T,c>=0?(p=h,C=l,O=v,z=f,k=m,K=g,me=I,ie=x):(p=l,C=h,O=f,z=v,k=g,K=m,me=x,ie=I)):(G=h,X=v,Z=m,be=I,h>=0?(p=l,C=c,O=f,z=d,k=g,K=w,me=x,ie=T):(p=c,C=l,O=d,z=f,k=w,K=g,me=T,ie=x)),G===0)return null;let de=p/G,_e=C/G,We=1/G,Be=O-de*X,rt=z-_e*X,he=k-de*Z,Me=K-_e*Z,se=me-de*be,Qe=ie-_e*be,Pe=se*Me-Qe*he,tt=Be*Qe-rt*se,gt=he*rt-Me*Be;if(s){if(Pe<0||tt<0||gt<0)return null}else if((Pe<0||tt<0||gt<0)&&(Pe>0||tt>0||gt>0))return null;let Xe=Pe+tt+gt;if(Xe===0)return null;let bt=We*(Pe*X+tt*Z+gt*be);return(Xe>0?bt<0:bt>0)?null:this.at(bt/Xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oi=class extends rs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ns,this.combine=Wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Jf=new Yt,nr=new or,vl=new ss,jf=new B,xl=new B,yl=new B,_l=new B,Kf=new B,Qf=new B,ep=new B,bl=new Ne,Ml=new Ne,Sl=new Ne,Sh=new $t,wl=new $t,tp=new B,Tl=new B,Vt=class extends Yn{constructor(e=new Zt,t=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){wl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Sh.fromBufferAttribute(a[c],t),o?wl.addScaledVector(Sh,f):wl.addScaledVector(Sh.sub(n),f))}n.add(wl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vl.copy(n.boundingSphere),vl.applyMatrix4(r),nr.copy(e.ray).recast(e.near),!(vl.containsPoint(nr.origin)===!1&&(nr.intersectSphere(vl,jf)===null||nr.origin.distanceToSquared(jf)>(e.far-e.near)**2))&&(Jf.copy(r).invert(),nr.copy(e.ray).applyMatrix4(Jf),!(n.boundingBox!==null&&nr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,nr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,v=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,w=d.length;g<w;g++){let m=d[g],x=a[m.materialIndex],T=Math.max(m.start,v.start),I=Math.min(o.count,Math.min(m.start+m.count,v.start+v.count));for(let A=T,F=I;A<F;A+=3){let P=o.getX(A),p=o.getX(A+1),C=o.getX(A+2);s=Al(this,x,e,n,c,h,f,P,p,C),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,v.start),w=Math.min(o.count,v.start+v.count);for(let m=g,x=w;m<x;m+=3){let T=o.getX(m),I=o.getX(m+1),A=o.getX(m+2);s=Al(this,a,e,n,c,h,f,T,I,A),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,w=d.length;g<w;g++){let m=d[g],x=a[m.materialIndex],T=Math.max(m.start,v.start),I=Math.min(l.count,Math.min(m.start+m.count,v.start+v.count));for(let A=T,F=I;A<F;A+=3){let P=A,p=A+1,C=A+2;s=Al(this,x,e,n,c,h,f,P,p,C),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,v.start),w=Math.min(l.count,v.start+v.count);for(let m=g,x=w;m<x;m+=3){let T=m,I=m+1,A=m+2;s=Al(this,a,e,n,c,h,f,T,I,A),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function x0(i,e,t,n,s,r,a,o){let l;if(e.side===Bn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Hs,o),l===null)return null;Tl.copy(o),Tl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Tl);return c<t.near||c>t.far?null:{distance:c,point:Tl.clone(),object:i}}function Al(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,xl),i.getVertexAttribute("position",l,yl),i.getVertexAttribute("position",c,_l);let h=x0(i,e,t,n,xl,yl,_l,tp);if(h){let f=new B;ia.getBarycoord(tp,xl,yl,_l,f),s&&(i.getVertexAttribute("uv",o,bl),i.getVertexAttribute("uv",l,Ml),i.getVertexAttribute("uv",c,Sl),h.uv=new Ne().addScaledVector(bl,f.x).addScaledVector(Ml,f.y).addScaledVector(Sl,f.z)),r&&(i.getVertexAttribute("uv1",o,bl),i.getVertexAttribute("uv1",l,Ml),i.getVertexAttribute("uv1",c,Sl),h.uv1=new Ne().addScaledVector(bl,f.x).addScaledVector(Ml,f.y).addScaledVector(Sl,f.z)),a&&(i.getVertexAttribute("normal",o,Kf),i.getVertexAttribute("normal",l,Qf),i.getVertexAttribute("normal",c,ep),h.normal=new B().addScaledVector(Kf,f.x).addScaledVector(Qf,f.y).addScaledVector(ep,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new B,materialIndex:0};ia.getNormal(xl,yl,_l,d.normal),h.face=d,h.barycoord=f}return h}var lr=class extends $n{constructor(e=null,t=1,n=1,s,r,a,o,l,c=mn,h=mn,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cr=class extends Di{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xr=new Yt,np=new Yt,El=[],ip=new is,y0=new Yt,Wa=new Vt,Xa=new ss,ur=class extends Vt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,y0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new is),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xr),ip.copy(e.boundingBox).applyMatrix4(Xr),this.boundingBox.union(ip)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xr),Xa.copy(e.boundingSphere).applyMatrix4(Xr),this.boundingSphere.union(Xa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Wa.geometry=this.geometry,Wa.material=this.material,Wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xa.copy(this.boundingSphere),Xa.applyMatrix4(n),e.ray.intersectsSphere(Xa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xr),np.multiplyMatrices(n,Xr),Wa.matrixWorld=np,Wa.raycast(e,El);for(let a=0,o=El.length;a<o;a++){let l=El[a];l.instanceId=r,l.object=this,t.push(l)}El.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new lr(new Float32Array(s*this.count),s,this.count,Nc,Ti));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ir=new ss,_0=new Ne(.5,.5),Cl=new B,hr=class{constructor(e=new Vi,t=new Vi,n=new Vi,s=new Vi,r=new Vi,a=new Vi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Li,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],v=r[7],g=r[8],w=r[9],m=r[10],x=r[11],T=r[12],I=r[13],A=r[14],F=r[15];if(s[0].setComponents(c-a,v-h,x-g,F-T).normalize(),s[1].setComponents(c+a,v+h,x+g,F+T).normalize(),s[2].setComponents(c+o,v+f,x+w,F+I).normalize(),s[3].setComponents(c-o,v-f,x-w,F-I).normalize(),n)s[4].setComponents(l,d,m,A).normalize(),s[5].setComponents(c-l,v-d,x-m,F-A).normalize();else if(s[4].setComponents(c-l,v-d,x-m,F-A).normalize(),t===Li)s[5].setComponents(c+l,v+d,x+m,F+A).normalize();else if(t===Ka)s[5].setComponents(l,d,m,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(e){ir.center.set(0,0,0);let t=_0.distanceTo(e.center);return ir.radius=.7071067811865476+t,ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Cl.x=s.normal.x>0?e.max.x:e.min.x,Cl.y=s.normal.y>0?e.max.y:e.min.y,Cl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Cl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sp=new Yt,ic=class i{constructor(){this.coordinateSystem=Li,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];sp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new hr),n[s].setFromProjectionMatrix(sp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new hr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var sc=class extends rs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},rc=new B,ac=new B,rp=new Yt,qa=new or,Rl=new ss,wh=new B,ap=new B,oc=class extends Yn{constructor(e=new Zt,t=new sc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)rc.fromBufferAttribute(t,s-1),ac.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=rc.distanceTo(ac);e.setAttribute("lineDistance",new et(n,1))}else Tt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rl.copy(n.boundingSphere),Rl.applyMatrix4(s),Rl.radius+=r,e.ray.intersectsSphere(Rl)===!1)return;rp.copy(s).invert(),qa.copy(e.ray).applyMatrix4(rp);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let v=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let w=v,m=g-1;w<m;w+=c){let x=h.getX(w),T=h.getX(w+1),I=Pl(this,e,qa,l,x,T,w);I&&t.push(I)}if(this.isLineLoop){let w=h.getX(g-1),m=h.getX(v),x=Pl(this,e,qa,l,w,m,g-1);x&&t.push(x)}}else{let v=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let w=v,m=g-1;w<m;w+=c){let x=Pl(this,e,qa,l,w,w+1,w);x&&t.push(x)}if(this.isLineLoop){let w=Pl(this,e,qa,l,g-1,v,g-1);w&&t.push(w)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Pl(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(rc.fromBufferAttribute(o,s),ac.fromBufferAttribute(o,r),t.distanceSqToSegment(rc,ac,wh,ap)>n)return;wh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(wh);if(!(c<e.near||c>e.far))return{distance:c,point:ap.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var op=new B,lp=new B,Hi=class extends oc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)op.fromBufferAttribute(t,s),lp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+op.distanceTo(lp);e.setAttribute("lineDistance",new et(n,1))}else Tt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var lc=class extends rs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},cp=new Yt,Lh=new or,Il=new ss,Ll=new B,bi=class extends Yn{constructor(e=new Zt,t=new lc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Il.copy(n.boundingSphere),Il.applyMatrix4(s),Il.radius+=r,e.ray.intersectsSphere(Il)===!1)return;cp.copy(s).invert(),Lh.copy(e.ray).applyMatrix4(cp);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),v=Math.min(c.count,a.start+a.count);for(let g=d,w=v;g<w;g++){let m=c.getX(g);Ll.fromBufferAttribute(f,m),up(Ll,m,l,s,e,t,this)}}else{let d=Math.max(0,a.start),v=Math.min(f.count,a.start+a.count);for(let g=d,w=v;g<w;g++)Ll.fromBufferAttribute(f,g),up(Ll,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function up(i,e,t,n,s,r,a){let o=Lh.distanceSqToPoint(i);if(o<t){let l=new B;Lh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ro=class extends $n{constructor(e=[],t=Ss,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ao=class extends $n{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bs=class extends $n{constructor(e,t,n=Wi,s,r,a,o=mn,l=mn,c,h=ts,f=1){if(h!==ts&&h!==os)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ea(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},oo=class extends bs{constructor(e,t=Wi,n=Ss,s,r,a=mn,o=mn,l,c=ts){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},lo=class extends $n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Us=class i extends Zt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,v=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(f,2));function g(w,m,x,T,I,A,F,P,p,C,G){let O=A/p,z=F/C,X=A/2,k=F/2,K=P/2,Z=p+1,me=C+1,ie=0,be=0,de=new B;for(let _e=0;_e<me;_e++){let We=_e*z-k;for(let Be=0;Be<Z;Be++){let rt=Be*O-X;de[w]=rt*T,de[m]=We*I,de[x]=K,c.push(de.x,de.y,de.z),de[w]=0,de[m]=0,de[x]=P>0?1:-1,h.push(de.x,de.y,de.z),f.push(Be/p),f.push(1-_e/C),ie+=1}}for(let _e=0;_e<C;_e++)for(let We=0;We<p;We++){let Be=d+We+Z*_e,rt=d+We+Z*(_e+1),he=d+(We+1)+Z*(_e+1),Me=d+(We+1)+Z*_e;l.push(Be,rt,Me),l.push(rt,he,Me),be+=6}o.addGroup(v,be,G),v+=be,d+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ra=class i extends Zt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new B,h=new Ne;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let v=n+f/t*s;c.x=e*Math.cos(v),c.y=e*Math.sin(v),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(o,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Mi=class i extends Zt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],v=[],g=0,w=[],m=n/2,x=0;T(),a===!1&&(e>0&&I(!0),t>0&&I(!1)),this.setIndex(h),this.setAttribute("position",new et(f,3)),this.setAttribute("normal",new et(d,3)),this.setAttribute("uv",new et(v,2));function T(){let A=new B,F=new B,P=0,p=(t-e)/n;for(let C=0;C<=r;C++){let G=[],O=C/r,z=O*(t-e)+e;for(let X=0;X<=s;X++){let k=X/s,K=k*l+o,Z=Math.sin(K),me=Math.cos(K);F.x=z*Z,F.y=-O*n+m,F.z=z*me,f.push(F.x,F.y,F.z),A.set(Z,p,me).normalize(),d.push(A.x,A.y,A.z),v.push(k,1-O),G.push(g++)}w.push(G)}for(let C=0;C<s;C++)for(let G=0;G<r;G++){let O=w[G][C],z=w[G+1][C],X=w[G+1][C+1],k=w[G][C+1];(e>0||G!==0)&&(h.push(O,z,k),P+=3),(t>0||G!==r-1)&&(h.push(z,X,k),P+=3)}c.addGroup(x,P,0),x+=P}function I(A){let F=g,P=new Ne,p=new B,C=0,G=A===!0?e:t,O=A===!0?1:-1;for(let X=1;X<=s;X++)f.push(0,m*O,0),d.push(0,O,0),v.push(.5,.5),g++;let z=g;for(let X=0;X<=s;X++){let K=X/s*l+o,Z=Math.cos(K),me=Math.sin(K);p.x=G*me,p.y=m*O,p.z=G*Z,f.push(p.x,p.y,p.z),d.push(0,O,0),P.x=Z*.5+.5,P.y=me*.5*O+.5,v.push(P.x,P.y),g++}for(let X=0;X<s;X++){let k=F+X,K=z+X;A===!0?h.push(K,K+1,k):h.push(K+1,K,k),C+=3}c.addGroup(x,C,A===!0?1:2),x+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fs=class i extends Mi{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},cc=class i extends Zt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new et(r,3)),this.setAttribute("normal",new et(r.slice(),3)),this.setAttribute("uv",new et(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(T){let I=new B,A=new B,F=new B;for(let P=0;P<t.length;P+=3)v(t[P+0],I),v(t[P+1],A),v(t[P+2],F),l(I,A,F,T)}function l(T,I,A,F){let P=F+1,p=[];for(let C=0;C<=P;C++){p[C]=[];let G=T.clone().lerp(A,C/P),O=I.clone().lerp(A,C/P),z=P-C;for(let X=0;X<=z;X++)X===0&&C===P?p[C][X]=G:p[C][X]=G.clone().lerp(O,X/z)}for(let C=0;C<P;C++)for(let G=0;G<2*(P-C)-1;G++){let O=Math.floor(G/2);G%2===0?(d(p[C][O+1]),d(p[C+1][O]),d(p[C][O])):(d(p[C][O+1]),d(p[C+1][O+1]),d(p[C+1][O]))}}function c(T){let I=new B;for(let A=0;A<r.length;A+=3)I.x=r[A+0],I.y=r[A+1],I.z=r[A+2],I.normalize().multiplyScalar(T),r[A+0]=I.x,r[A+1]=I.y,r[A+2]=I.z}function h(){let T=new B;for(let I=0;I<r.length;I+=3){T.x=r[I+0],T.y=r[I+1],T.z=r[I+2];let A=m(T)/2/Math.PI+.5,F=x(T)/Math.PI+.5;a.push(A,1-F)}g(),f()}function f(){for(let T=0;T<a.length;T+=6){let I=a[T+0],A=a[T+2],F=a[T+4],P=Math.max(I,A,F),p=Math.min(I,A,F);P>.9&&p<.1&&(I<.2&&(a[T+0]+=1),A<.2&&(a[T+2]+=1),F<.2&&(a[T+4]+=1))}}function d(T){r.push(T.x,T.y,T.z)}function v(T,I){let A=T*3;I.x=e[A+0],I.y=e[A+1],I.z=e[A+2]}function g(){let T=new B,I=new B,A=new B,F=new B,P=new Ne,p=new Ne,C=new Ne;for(let G=0,O=0;G<r.length;G+=9,O+=6){T.set(r[G+0],r[G+1],r[G+2]),I.set(r[G+3],r[G+4],r[G+5]),A.set(r[G+6],r[G+7],r[G+8]),P.set(a[O+0],a[O+1]),p.set(a[O+2],a[O+3]),C.set(a[O+4],a[O+5]),F.copy(T).add(I).add(A).divideScalar(3);let z=m(F);w(P,O+0,T,z),w(p,O+2,I,z),w(C,O+4,A,z)}}function w(T,I,A,F){F<0&&T.x===1&&(a[I]=T.x-1),A.x===0&&A.z===0&&(a[I]=F/2/Math.PI+.5)}function m(T){return Math.atan2(T.z,-T.x)}function x(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,v=(a-h)/d;return(s+v)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ne:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,s=[],r=[],a=[],o=new B,l=new Yt;for(let v=0;v<=e;v++){let g=v/e;s[v]=this.getTangentAt(g,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let v=1;v<=e;v++){if(r[v]=r[v-1].clone(),a[v]=a[v-1].clone(),o.crossVectors(s[v-1],s[v]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Gt(s[v-1].dot(s[v]),-1,1));r[v].applyMatrix4(l.makeRotationAxis(o,g))}a[v].crossVectors(s[v],r[v])}if(t===!0){let v=Math.acos(Gt(r[0].dot(r[e]),-1,1));v/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(v=-v);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],v*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},aa=class extends Si{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ne){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,v=c-this.aY;l=d*h-v*f+this.aX,c=d*f+v*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},uc=class extends aa{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function dd(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,v=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,v*=h,s(a,o,d,v)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var hp=new B,dp=new B,Th=new dd,Ah=new dd,Eh=new dd,oa=class extends Si{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new B){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(dp.subVectors(s[0],s[1]).add(s[0]),c=dp);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(hp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=hp),this.curveType==="centripetal"||this.curveType==="chordal"){let v=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),v),w=Math.pow(f.distanceToSquared(d),v),m=Math.pow(d.distanceToSquared(h),v);w<1e-4&&(w=1),g<1e-4&&(g=w),m<1e-4&&(m=w),Th.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,g,w,m),Ah.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,g,w,m),Eh.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,g,w,m)}else this.curveType==="catmullrom"&&(Th.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Ah.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Eh.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Th.calc(l),Ah.calc(l),Eh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function fp(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function b0(i,e){let t=1-i;return t*t*e}function M0(i,e){return 2*(1-i)*i*e}function S0(i,e){return i*i*e}function Ya(i,e,t,n){return b0(i,e)+M0(i,t)+S0(i,n)}function w0(i,e){let t=1-i;return t*t*t*e}function T0(i,e){let t=1-i;return 3*t*t*i*e}function A0(i,e){return 3*(1-i)*i*i*e}function E0(i,e){return i*i*i*e}function Za(i,e,t,n,s){return w0(i,e)+T0(i,t)+A0(i,n)+E0(i,s)}var co=class extends Si{constructor(e=new Ne,t=new Ne,n=new Ne,s=new Ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ne){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Za(e,s.x,r.x,a.x,o.x),Za(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hc=class extends Si{constructor(e=new B,t=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Za(e,s.x,r.x,a.x,o.x),Za(e,s.y,r.y,a.y,o.y),Za(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},uo=class extends Si{constructor(e=new Ne,t=new Ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ne){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dc=class extends Si{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ho=class extends Si{constructor(e=new Ne,t=new Ne,n=new Ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ne){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ya(e,s.x,r.x,a.x),Ya(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dr=class extends Si{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ya(e,s.x,r.x,a.x),Ya(e,s.y,r.y,a.y),Ya(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fo=class extends Si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ne){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(fp(o,l.x,c.x,h.x,f.x),fp(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ne().fromArray(s))}return this}},fc=Object.freeze({__proto__:null,ArcCurve:uc,CatmullRomCurve3:oa,CubicBezierCurve:co,CubicBezierCurve3:hc,EllipseCurve:aa,LineCurve:uo,LineCurve3:dc,QuadraticBezierCurve:ho,QuadraticBezierCurve3:dr,SplineCurve:fo}),pc=class extends Si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new fc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},po=class extends pc{constructor(e){super(),this.type="Path",this.currentPoint=new Ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new uo(this.currentPoint.clone(),new Ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ho(this.currentPoint.clone(),new Ne(e,t),new Ne(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new co(this.currentPoint.clone(),new Ne(e,t),new Ne(n,s),new Ne(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new fo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new aa(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Os=class extends po{constructor(e){super(e),this.uuid=Xs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new po().fromJSON(s))}return this}};function C0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=hm(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=D0(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,f=l;for(let d=t;d<s;d+=t){let v=i[d],g=i[d+1];v<o&&(o=v),g<l&&(l=g),v>h&&(h=v),g>f&&(f=g)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return mo(r,a,t,o,l,c,0),a}function hm(i,e,t,n,s){let r;if(s===W0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=pp(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=pp(a/n|0,i[a],i[a+1],r);return r&&la(r,r.next)&&(vo(r),r=r.next),r}function fr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(la(t,t.next)||pn(t.prev,t,t.next)===0)){if(vo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function mo(i,e,t,n,s,r,a){if(!i)return;!a&&r&&B0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?P0(i,n,s,r):R0(i)){e.push(l.i,i.i,c.i),vo(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=I0(fr(i),e),mo(i,e,t,n,s,r,2)):a===2&&L0(i,e,t,n,s,r):mo(fr(i),e,t,n,s,r,1);break}}}function R0(i){let e=i.prev,t=i,n=i.next;if(pn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),d=Math.max(s,r,a),v=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=f&&g.y<=v&&$a(s,o,r,l,a,c,g.x,g.y)&&pn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function P0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(pn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,d=a.y,v=Math.min(o,l,c),g=Math.min(h,f,d),w=Math.max(o,l,c),m=Math.max(h,f,d),x=Dh(v,g,e,t,n),T=Dh(w,m,e,t,n),I=i.prevZ,A=i.nextZ;for(;I&&I.z>=x&&A&&A.z<=T;){if(I.x>=v&&I.x<=w&&I.y>=g&&I.y<=m&&I!==s&&I!==a&&$a(o,h,l,f,c,d,I.x,I.y)&&pn(I.prev,I,I.next)>=0||(I=I.prevZ,A.x>=v&&A.x<=w&&A.y>=g&&A.y<=m&&A!==s&&A!==a&&$a(o,h,l,f,c,d,A.x,A.y)&&pn(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;I&&I.z>=x;){if(I.x>=v&&I.x<=w&&I.y>=g&&I.y<=m&&I!==s&&I!==a&&$a(o,h,l,f,c,d,I.x,I.y)&&pn(I.prev,I,I.next)>=0)return!1;I=I.prevZ}for(;A&&A.z<=T;){if(A.x>=v&&A.x<=w&&A.y>=g&&A.y<=m&&A!==s&&A!==a&&$a(o,h,l,f,c,d,A.x,A.y)&&pn(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function I0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!la(n,s)&&fm(n,t,t.next,s)&&go(n,s)&&go(s,n)&&(e.push(n.i,t.i,s.i),vo(t),vo(t.next),t=i=s),t=t.next}while(t!==i);return fr(t)}function L0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&G0(a,o)){let l=pm(a,o);a=fr(a,a.next),l=fr(l,l.next),mo(a,e,t,n,s,r,0),mo(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function D0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=hm(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(z0(c))}s.sort(N0);for(let r=0;r<s.length;r++)t=U0(s[r],t);return t}function N0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function U0(i,e){let t=F0(i,e);if(!t)return e;let n=pm(t,i);return fr(n,n.next),fr(t,t.next)}function F0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(la(i,t))return t;do{if(la(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&dm(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);go(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&O0(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function O0(i,e){return pn(i.prev,i,e.prev)<0&&pn(e.next,i,i.next)<0}function B0(i,e,t,n){let s=i;do s.z===0&&(s.z=Dh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,k0(s)}function k0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Dh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function z0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function dm(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function $a(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&dm(i,e,t,n,s,r,a,o)}function G0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!V0(i,e)&&(go(i,e)&&go(e,i)&&H0(i,e)&&(pn(i.prev,i,e.prev)||pn(i,e.prev,e))||la(i,e)&&pn(i.prev,i,i.next)>0&&pn(e.prev,e,e.next)>0)}function pn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function la(i,e){return i.x===e.x&&i.y===e.y}function fm(i,e,t,n){let s=Nl(pn(i,e,t)),r=Nl(pn(i,e,n)),a=Nl(pn(t,n,i)),o=Nl(pn(t,n,e));return!!(s!==r&&a!==o||s===0&&Dl(i,t,e)||r===0&&Dl(i,n,e)||a===0&&Dl(t,i,n)||o===0&&Dl(t,e,n))}function Dl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Nl(i){return i>0?1:i<0?-1:0}function V0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&fm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function go(i,e){return pn(i.prev,i,i.next)<0?pn(i,e,i.next)>=0&&pn(i,i.prev,e)>=0:pn(i,e,i.prev)<0||pn(i,i.next,e)<0}function H0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function pm(i,e){let t=Nh(i.i,i.x,i.y),n=Nh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function pp(i,e,t,n){let s=Nh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function vo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function W0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Uh=class{static triangulate(e,t,n=2){return C0(e,t,n)}},sr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];mp(e),gp(n,e);let a=e.length;t.forEach(mp);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,gp(n,t[l]);let o=Uh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function mp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function gp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var pr=class i extends Zt{constructor(e=new Os([new Ne(.5,.5),new Ne(-.5,.5),new Ne(-.5,-.5),new Ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new et(s,3)),this.setAttribute("uv",new et(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,v=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:v-.1,w=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,T=t.UVGenerator!==void 0?t.UVGenerator:X0,I,A=!1,F,P,p,C;if(x){I=x.getSpacedPoints(h),A=!0,d=!1;let Se=x.isCatmullRomCurve3?x.closed:!1;F=x.computeFrenetFrames(h,Se),P=new B,p=new B,C=new B}d||(m=0,v=0,g=0,w=0);let G=o.extractPoints(c),O=G.shape,z=G.holes;!sr.isClockWise(O)&&(O=O.reverse());for(let Se=0,Le=z.length;Se<Le;Se++){let ke=z[Se];sr.isClockWise(ke)&&(z[Se]=ke.reverse())}function k(Se){let ke=10000000000000001e-36,Je=Se[0];for(let Ve=1;Ve<=Se.length;Ve++){let ut=Ve%Se.length,je=Se[ut],Ct=je.x-Je.x,At=je.y-Je.y,V=Ct*Ct+At*At,M=Math.max(Math.abs(je.x),Math.abs(je.y),Math.abs(Je.x),Math.abs(Je.y)),S=ke*M*M;if(V<=S){Se.splice(ut,1),Ve--;continue}Je=je}}k(O),z.forEach(k);let K=z.length,Z=O;for(let Se=0;Se<K;Se++){let Le=z[Se];O=O.concat(Le)}function me(Se,Le,ke){return Le||wt("ExtrudeGeometry: vec does not exist"),Se.clone().addScaledVector(Le,ke)}let ie=O.length;function be(Se,Le,ke){let Je,Ve,ut,je=Se.x-Le.x,Ct=Se.y-Le.y,At=ke.x-Se.x,V=ke.y-Se.y,M=je*je+Ct*Ct,S=je*V-Ct*At;if(Math.abs(S)>Number.EPSILON){let H=Math.sqrt(M),$=Math.sqrt(At*At+V*V),J=Le.x-Ct/H,De=Le.y+je/H,ee=ke.x-V/$,Ae=ke.y+At/$,L=((ee-J)*V-(Ae-De)*At)/(je*V-Ct*At);Je=J+je*L-Se.x,Ve=De+Ct*L-Se.y;let b=Je*Je+Ve*Ve;if(b<=2)return new Ne(Je,Ve);ut=Math.sqrt(b/2)}else{let H=!1;je>Number.EPSILON?At>Number.EPSILON&&(H=!0):je<-Number.EPSILON?At<-Number.EPSILON&&(H=!0):Math.sign(Ct)===Math.sign(V)&&(H=!0),H?(Je=-Ct,Ve=je,ut=Math.sqrt(M)):(Je=je,Ve=Ct,ut=Math.sqrt(M/2))}return new Ne(Je/ut,Ve/ut)}let de=[];for(let Se=0,Le=Z.length,ke=Le-1,Je=Se+1;Se<Le;Se++,ke++,Je++)ke===Le&&(ke=0),Je===Le&&(Je=0),de[Se]=be(Z[Se],Z[ke],Z[Je]);let _e=[],We,Be=de.concat();for(let Se=0,Le=K;Se<Le;Se++){let ke=z[Se];We=[];for(let Je=0,Ve=ke.length,ut=Ve-1,je=Je+1;Je<Ve;Je++,ut++,je++)ut===Ve&&(ut=0),je===Ve&&(je=0),We[Je]=be(ke[Je],ke[ut],ke[je]);_e.push(We),Be=Be.concat(We)}let rt;if(m===0)rt=sr.triangulateShape(Z,z);else{let Se=[],Le=[];for(let ke=0;ke<m;ke++){let Je=ke/m,Ve=v*Math.cos(Je*Math.PI/2),ut=g*Math.sin(Je*Math.PI/2)+w;for(let je=0,Ct=Z.length;je<Ct;je++){let At=me(Z[je],de[je],ut);tt(At.x,At.y,-Ve),Je===0&&Se.push(At)}for(let je=0,Ct=K;je<Ct;je++){let At=z[je];We=_e[je];let V=[];for(let M=0,S=At.length;M<S;M++){let H=me(At[M],We[M],ut);tt(H.x,H.y,-Ve),Je===0&&V.push(H)}Je===0&&Le.push(V)}}rt=sr.triangulateShape(Se,Le)}let he=rt.length,Me=g+w;for(let Se=0;Se<ie;Se++){let Le=d?me(O[Se],Be[Se],Me):O[Se];A?(p.copy(F.normals[0]).multiplyScalar(Le.x),P.copy(F.binormals[0]).multiplyScalar(Le.y),C.copy(I[0]).add(p).add(P),tt(C.x,C.y,C.z)):tt(Le.x,Le.y,0)}for(let Se=1;Se<=h;Se++)for(let Le=0;Le<ie;Le++){let ke=d?me(O[Le],Be[Le],Me):O[Le];A?(p.copy(F.normals[Se]).multiplyScalar(ke.x),P.copy(F.binormals[Se]).multiplyScalar(ke.y),C.copy(I[Se]).add(p).add(P),tt(C.x,C.y,C.z)):tt(ke.x,ke.y,f/h*Se)}for(let Se=m-1;Se>=0;Se--){let Le=Se/m,ke=v*Math.cos(Le*Math.PI/2),Je=g*Math.sin(Le*Math.PI/2)+w;for(let Ve=0,ut=Z.length;Ve<ut;Ve++){let je=me(Z[Ve],de[Ve],Je);tt(je.x,je.y,f+ke)}for(let Ve=0,ut=z.length;Ve<ut;Ve++){let je=z[Ve];We=_e[Ve];for(let Ct=0,At=je.length;Ct<At;Ct++){let V=me(je[Ct],We[Ct],Je);A?tt(V.x,V.y+I[h-1].y,I[h-1].x+ke):tt(V.x,V.y,f+ke)}}}se(),Qe();function se(){let Se=s.length/3;if(d){let Le=0,ke=ie*Le;for(let Je=0;Je<he;Je++){let Ve=rt[Je];gt(Ve[2]+ke,Ve[1]+ke,Ve[0]+ke)}Le=h+m*2,ke=ie*Le;for(let Je=0;Je<he;Je++){let Ve=rt[Je];gt(Ve[0]+ke,Ve[1]+ke,Ve[2]+ke)}}else{for(let Le=0;Le<he;Le++){let ke=rt[Le];gt(ke[2],ke[1],ke[0])}for(let Le=0;Le<he;Le++){let ke=rt[Le];gt(ke[0]+ie*h,ke[1]+ie*h,ke[2]+ie*h)}}n.addGroup(Se,s.length/3-Se,0)}function Qe(){let Se=s.length/3,Le=0;Pe(Z,Le),Le+=Z.length;for(let ke=0,Je=z.length;ke<Je;ke++){let Ve=z[ke];Pe(Ve,Le),Le+=Ve.length}n.addGroup(Se,s.length/3-Se,1)}function Pe(Se,Le){let ke=Se.length;for(;--ke>=0;){let Je=ke,Ve=ke-1;Ve<0&&(Ve=Se.length-1);for(let ut=0,je=h+m*2;ut<je;ut++){let Ct=ie*ut,At=ie*(ut+1),V=Le+Je+Ct,M=Le+Ve+Ct,S=Le+Ve+At,H=Le+Je+At;Xe(V,M,S,H)}}}function tt(Se,Le,ke){l.push(Se),l.push(Le),l.push(ke)}function gt(Se,Le,ke){bt(Se),bt(Le),bt(ke);let Je=s.length/3,Ve=T.generateTopUV(n,s,Je-3,Je-2,Je-1);xt(Ve[0]),xt(Ve[1]),xt(Ve[2])}function Xe(Se,Le,ke,Je){bt(Se),bt(Le),bt(Je),bt(Le),bt(ke),bt(Je);let Ve=s.length/3,ut=T.generateSideWallUV(n,s,Ve-6,Ve-3,Ve-2,Ve-1);xt(ut[0]),xt(ut[1]),xt(ut[3]),xt(ut[1]),xt(ut[2]),xt(ut[3])}function bt(Se){s.push(l[Se*3+0]),s.push(l[Se*3+1]),s.push(l[Se*3+2])}function xt(Se){r.push(Se.x),r.push(Se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return q0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new fc[s.type]().fromJSON(s)),new i(n,e.options)}},X0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Ne(r,a),new Ne(o,l),new Ne(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],d=e[s*3],v=e[s*3+1],g=e[s*3+2],w=e[r*3],m=e[r*3+1],x=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Ne(a,1-l),new Ne(c,1-f),new Ne(d,1-g),new Ne(w,1-x)]:[new Ne(o,1-l),new Ne(h,1-f),new Ne(v,1-g),new Ne(m,1-x)]}};function q0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Bs=class i extends cc{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ks=class i extends Zt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,d=t/l,v=[],g=[],w=[],m=[];for(let x=0;x<h;x++){let T=x*d-a;for(let I=0;I<c;I++){let A=I*f-r;g.push(A,-T,0),w.push(0,0,1),m.push(I/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let T=0;T<o;T++){let I=T+c*x,A=T+c*(x+1),F=T+1+c*(x+1),P=T+1+c*x;v.push(I,A,P),v.push(A,F,P)}this.setIndex(v),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(w,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},mr=class i extends Zt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=e,d=(t-e)/s,v=new B,g=new Ne;for(let w=0;w<=s;w++){for(let m=0;m<=n;m++){let x=r+m/n*a;v.x=f*Math.cos(x),v.y=f*Math.sin(x),l.push(v.x,v.y,v.z),c.push(0,0,1),g.x=(v.x/t+1)/2,g.y=(v.y/t+1)/2,h.push(g.x,g.y)}f+=d}for(let w=0;w<s;w++){let m=w*(n+1);for(let x=0;x<n;x++){let T=x+m,I=T,A=T+n+1,F=T+n+2,P=T+1;o.push(I,A,P),o.push(A,F,P)}}this.setIndex(o),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ca=class i extends Zt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new B,d=new B,v=[],g=[],w=[],m=[];for(let x=0;x<=n;x++){let T=[],I=x/n,A=a+I*o,F=e*Math.cos(A),P=Math.sqrt(e*e-F*F),p=0;x===0&&a===0?p=.5/t:x===n&&l===Math.PI&&(p=-.5/t);for(let C=0;C<=t;C++){let G=C/t,O=s+G*r;f.x=-P*Math.cos(O),f.y=F,f.z=P*Math.sin(O),g.push(f.x,f.y,f.z),d.copy(f).normalize(),w.push(d.x,d.y,d.z),m.push(G+p,1-I),T.push(c++)}h.push(T)}for(let x=0;x<n;x++)for(let T=0;T<t;T++){let I=h[x][T+1],A=h[x][T],F=h[x+1][T],P=h[x+1][T+1];(x!==0||a>0)&&v.push(I,A,P),(x!==n-1||l<Math.PI)&&v.push(A,F,P)}this.setIndex(v),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(w,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ua=class i extends Zt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],d=new B,v=new B,g=new B;for(let w=0;w<=n;w++){let m=a+w/n*o;for(let x=0;x<=s;x++){let T=x/s*r;v.x=(e+t*Math.cos(m))*Math.cos(T),v.y=(e+t*Math.cos(m))*Math.sin(T),v.z=t*Math.sin(m),c.push(v.x,v.y,v.z),d.x=e*Math.cos(T),d.y=e*Math.sin(T),g.subVectors(v,d).normalize(),h.push(g.x,g.y,g.z),f.push(x/s),f.push(w/n)}}for(let w=1;w<=n;w++)for(let m=1;m<=s;m++){let x=(s+1)*w+m-1,T=(s+1)*(w-1)+m-1,I=(s+1)*(w-1)+m,A=(s+1)*w+m;l.push(x,T,A),l.push(T,I,A)}this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var xo=class i extends Zt{constructor(e=new dr(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,l=new B,c=new Ne,h=new B,f=[],d=[],v=[],g=[];w(),this.setIndex(g),this.setAttribute("position",new et(f,3)),this.setAttribute("normal",new et(d,3)),this.setAttribute("uv",new et(v,2));function w(){for(let I=0;I<t;I++)m(I);m(r===!1?t:0),T(),x()}function m(I){h=e.getPointAt(I/t,h);let A=a.normals[I],F=a.binormals[I];for(let P=0;P<=s;P++){let p=P/s*Math.PI*2,C=Math.sin(p),G=-Math.cos(p);l.x=G*A.x+C*F.x,l.y=G*A.y+C*F.y,l.z=G*A.z+C*F.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function x(){for(let I=1;I<=t;I++)for(let A=1;A<=s;A++){let F=(s+1)*(I-1)+(A-1),P=(s+1)*I+(A-1),p=(s+1)*I+A,C=(s+1)*(I-1)+A;g.push(F,P,C),g.push(P,p,C)}}function T(){for(let I=0;I<=t;I++)for(let A=0;A<=s;A++)c.x=I/t,c.y=A/s,v.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new fc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function xr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(vp(s))s.isRenderTargetTexture?(Tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(vp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Jn(i){let e={};for(let t=0;t<i.length;t++){let n=xr(i[t]);for(let s in n)e[s]=n[s]}return e}function vp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function $0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function fd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xt.workingColorSpace}var yr={clone:xr,merge:Jn},Y0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Z0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ft=class extends rs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Y0,this.fragmentShader=Z0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xr(e.uniforms),this.uniformsGroups=$0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Mt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ne().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new $t().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Rt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Yt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},mc=class extends Ft{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var gc=class extends rs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vc=class extends rs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function qr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ul(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var zs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xc=class extends zs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rh,endingEnd:Rh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ph:r=e,o=2*t-n;break;case Ih:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ph:a=e,l=2*n-t;break;case Ih:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,v=this._weightNext,g=(n-t)/(s-t),w=g*g,m=w*g,x=-d*m+2*d*w-d*g,T=(1+d)*m+(-1.5-2*d)*w+(-.5+d)*g+1,I=(-1-v)*m+(1.5+v)*w+.5*g,A=v*m-v*w;for(let F=0;F!==o;++F)r[F]=x*a[h+F]+T*a[c+F]+I*a[l+F]+A*a[f+F];return r}},yc=class extends zs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},_c=class extends zs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},bc=class extends zs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-t)/(s-t),w=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*w+a[l+m]*g;return r}let d=o*2,v=e-1;for(let g=0;g!==o;++g){let w=a[c+g],m=a[l+g],x=v*d+g*2,T=f[x],I=f[x+1],A=e*d+g*2,F=h[A],P=h[A+1],p=j0(n,t,T,F,s);r[g]=mm(p,w,I,P,m)}return r}};function mm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function J0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function j0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=mm(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=J0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var wi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qr(t,this.TimeBufferType),this.values=qr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qr(e.times,Array),values:qr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ul(e.settings)&&(n.settings={inTangents:qr(e.settings.inTangents,Array),outTangents:qr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ja:t=this.InterpolantFactoryMethodDiscrete;break;case jl:t=this.InterpolantFactoryMethodLinear;break;case kl:t=this.InterpolantFactoryMethodSmooth;break;case Ch:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Tt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ja;case this.InterpolantFactoryMethodLinear:return jl;case this.InterpolantFactoryMethodSmooth:return kl;case this.InterpolantFactoryMethodBezier:return Ch}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ul(this.settings)&&(xp(this.settings.inTangents,e),xp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ul(this.settings)&&(yp(this.settings.inTangents,e),yp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(wt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(wt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){wt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){wt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Qg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){wt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===kl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,d=f-n,v=f+n;for(let g=0;g!==n;++g){let w=t[f+g];if(w!==t[d+g]||w!==t[v+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,d=a*n;for(let v=0;v!==n;++v)t[d+v]=t[f+v]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ul(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function xp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function yp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}wi.prototype.ValueTypeName="";wi.prototype.TimeBufferType=Float32Array;wi.prototype.ValueBufferType=Float32Array;wi.prototype.DefaultInterpolation=jl;var Gs=class extends wi{constructor(e,t,n){super(e,t,n)}};Gs.prototype.ValueTypeName="bool";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=Ja;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Mc=class extends wi{constructor(e,t,n,s){super(e,t,n,s)}};Mc.prototype.ValueTypeName="color";var Sc=class extends wi{constructor(e,t,n,s){super(e,t,n,s)}};Sc.prototype.ValueTypeName="number";var wc=class extends zs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)_i.slerpFlat(r,0,a,c-o,a,c,l);return r}},yo=class extends wi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new wc(this.times,this.values,this.getValueSize(),e)}};yo.prototype.ValueTypeName="quaternion";yo.prototype.InterpolantFactoryMethodSmooth=void 0;var Vs=class extends wi{constructor(e,t,n){super(e,t,n)}};Vs.prototype.ValueTypeName="string";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=Ja;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Tc=class extends wi{constructor(e,t,n,s){super(e,t,n,s)}};Tc.prototype.ValueTypeName="vector";var Gl={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(_p(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!_p(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function _p(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ac=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let v=c[f],g=c[f+1];if(v.global&&(v.lastIndex=0),v.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gm=new Ac,ha=class{constructor(e){this.manager=e!==void 0?e:gm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ha.DEFAULT_MATERIAL_NAME="__DEFAULT";var $r=new WeakMap,Ec=class extends ha{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Gl.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=$r.get(a);f===void 0&&(f=[],$r.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=Kr("img");function l(){h(),t&&t(this);let f=$r.get(this)||[];for(let d=0;d<f.length;d++){let v=f[d];v.onLoad&&v.onLoad(this)}$r.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),Gl.remove(`image:${e}`);let d=$r.get(this)||[];for(let v=0;v<d.length;v++){let g=d[v];g.onError&&g.onError(f)}$r.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Gl.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var _o=class extends ha{constructor(e){super(e)}load(e,t,n,s){let r=new $n,a=new Ec(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Fl=new B,Ol=new _i,Qi=new B,bo=class extends Yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fl,Ol,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fl,Ol,Qi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Fl,Ol,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fl,Ol,Qi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ds=new B,bp=new Ne,Mp=new Ne,ti=class extends bo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Kl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(eh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Kl*2*Math.atan(Math.tan(eh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z),Ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z)}getViewSize(e,t){return this.getViewBounds(e,bp,Mp),t.subVectors(Mp,bp)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(eh*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var da=class extends bo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Yr=-90,Zr=1,fa=class extends Yn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ti(Yr,Zr,e,t);s.layers=this.layers,this.add(s);let r=new ti(Yr,Zr,e,t);r.layers=this.layers,this.add(r);let a=new ti(Yr,Zr,e,t);a.layers=this.layers,this.add(a);let o=new ti(Yr,Zr,e,t);o.layers=this.layers,this.add(o);let l=new ti(Yr,Zr,e,t);l.layers=this.layers,this.add(l);let c=new ti(Yr,Zr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Li)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ka)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let w=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=w,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,d,v),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Cc=class extends ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Mo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=K0.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function K0(){this._document.hidden===!1&&this.reset()}var pd="\\[\\]\\.:\\/",Q0=new RegExp("["+pd+"]","g"),md="[^"+pd+"]",ev="[^"+pd.replace("\\.","")+"]",tv=/((?:WC+[\/:])*)/.source.replace("WC",md),nv=/(WCOD+)?/.source.replace("WCOD",ev),iv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",md),sv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",md),rv=new RegExp("^"+tv+nv+iv+sv+"$"),av=["material","materials","bones","map"],Bl=["__proto__","constructor","prototype"],Fh=class{constructor(e,t,n){let s=n||ln.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ln=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Q0,"")}static parseTrackName(e){let t=rv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);av.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Bl.includes(n)||Bl.includes(t.objectIndex)||Bl.includes(s)||Bl.includes(r)){wt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;wt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){wt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ln.Composite=Fh;ln.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ln.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ln.prototype.GetterByBindingType=[ln.prototype._getValue_direct,ln.prototype._getValue_array,ln.prototype._getValue_arrayElement,ln.prototype._getValue_toArray];ln.prototype.SetterByBindingTypeAndVersioning=[[ln.prototype._setValue_direct,ln.prototype._setValue_direct_setNeedsUpdate,ln.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_array,ln.prototype._setValue_array_setNeedsUpdate,ln.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_arrayElement,ln.prototype._setValue_arrayElement_setNeedsUpdate,ln.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_fromArray,ln.prototype._setValue_fromArray_setNeedsUpdate,ln.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var b1=new Float32Array(1);var Sp=new Yt,So=class{constructor(e,t,n=0,s=1/0){this.ray=new or(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ta,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):wt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Sp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sp),this}intersectObject(e,t=!0,n=[]){return Oh(e,this,n,t),n.sort(wp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Oh(e[s],this,n,t);return n.sort(wp),n}};function wp(i,e){return i.distance-e.distance}function Oh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Oh(r[a],e,t,!0)}}var bd=class bd{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};bd.prototype.isMatrix2=!0;var Bh=bd;var ys=ov();function ov(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function lv(i){Math.abs(i)>65504&&Tt("DataUtils.toHalfFloat(): Value out of range."),i=Gt(i,-65504,65504),ys.floatView[0]=i;let e=ys.uint32View[0],t=e>>23&511;return ys.baseTable[t]+((e&8388607)>>ys.shiftTable[t])}function cv(i){let e=i>>10;return ys.uint32View[0]=ys.mantissaTable[ys.offsetTable[e]+(i&1023)]+ys.exponentTable[e],ys.floatView[0]}var wo=class{static toHalfFloat(e){return lv(e)}static fromHalfFloat(e){return cv(e)}};function gd(i,e,t,n){let s=uv(n);switch(t){case sd:return i*e;case Nc:return i*e/s.components*s.byteLength;case Uc:return i*e/s.components*s.byteLength;case ls:return i*e*2/s.components*s.byteLength;case Fc:return i*e*2/s.components*s.byteLength;case rd:return i*e*3/s.components*s.byteLength;case Xi:return i*e*4/s.components*s.byteLength;case Oc:return i*e*4/s.components*s.byteLength;case Co:case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Po:case Io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kc:case Gc:return Math.max(i,16)*Math.max(e,8)/4;case Bc:case zc:return Math.max(i,8)*Math.max(e,8)/2;case Vc:case Hc:case Xc:case qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wc:case Lo:case $c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case jc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case eu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case tu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case nu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case iu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case su:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ru:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case au:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ou:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case lu:case cu:case uu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case hu:case du:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Do:case fu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function uv(i){switch(i){case Zn:case ed:return{byteLength:1,components:1};case ga:case td:case _n:return{byteLength:2,components:1};case Lc:case Dc:return{byteLength:2,components:4};case Wi:case Ic:case Ti:return{byteLength:4,components:1};case nd:case id:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Bm(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function dv(i){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,d=h.byteLength,v=i.createBuffer();i.bindBuffer(c,v),i.bufferData(c,h,f),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:v,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let f=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,f);else{d.sort(s);let v=0;for(let g=1;g<d.length;g++){let w=d[v],m=d[g];m.start<=w.start+w.count+1?w.count=Math.max(w.count,m.start+m.count-w.start):(++v,d[v]=m)}d.length=v+1;for(let g=0,w=d.length;g<w;g++){let m=d[g];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var fv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,mv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,_v=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bv=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Mv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Av=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ev=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Cv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Rv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Iv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Uv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Fv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ov=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Bv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Xv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,$v=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Zv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ex=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ix=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,sx=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,rx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ax=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ox=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ux=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,hx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,dx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,fx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,px=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,mx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_x=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Mx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ax=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ex=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Rx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Px=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ix=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ux=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Fx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ox=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Vx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$x=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Zx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Jx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,jx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Kx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ey=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ty=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ny=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ry=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ay=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,oy=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,hy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,my=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,yy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,_y=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,by=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,My=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ty=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ay=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ey=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ry=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Py=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Iy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ly=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Dy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ny=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Uy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Oy=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,By=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ky=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Gy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Wy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Xy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,kt={alphahash_fragment:fv,alphahash_pars_fragment:pv,alphamap_fragment:mv,alphamap_pars_fragment:gv,alphatest_fragment:vv,alphatest_pars_fragment:xv,aomap_fragment:yv,aomap_pars_fragment:_v,batching_pars_vertex:bv,batching_vertex:Mv,begin_vertex:Sv,beginnormal_vertex:wv,bsdfs:Tv,iridescence_fragment:Av,bumpmap_pars_fragment:Ev,clipping_planes_fragment:Cv,clipping_planes_pars_fragment:Rv,clipping_planes_pars_vertex:Pv,clipping_planes_vertex:Iv,color_fragment:Lv,color_pars_fragment:Dv,color_pars_vertex:Nv,color_vertex:Uv,common:Fv,defaultnormal_vertex:Ov,displacementmap_pars_vertex:Bv,displacementmap_vertex:kv,emissivemap_fragment:zv,emissivemap_pars_fragment:Gv,colorspace_fragment:Vv,colorspace_pars_fragment:Hv,envmap_fragment:Wv,envmap_common_pars_fragment:Xv,envmap_pars_fragment:qv,envmap_pars_vertex:$v,envmap_physical_pars_fragment:sx,envmap_vertex:Yv,fog_vertex:Zv,fog_pars_vertex:Jv,fog_fragment:jv,fog_pars_fragment:Kv,gradientmap_pars_fragment:Qv,lightmap_pars_fragment:ex,lights_lambert_fragment:tx,lights_lambert_pars_fragment:nx,lights_pars_begin:ix,lights_toon_fragment:rx,lights_toon_pars_fragment:ax,lights_phong_fragment:ox,lights_phong_pars_fragment:lx,lights_physical_fragment:cx,lights_physical_pars_fragment:ux,lights_fragment_begin:hx,lights_fragment_maps:dx,lights_fragment_end:fx,lightprobes_pars_fragment:px,logdepthbuf_fragment:mx,logdepthbuf_pars_fragment:gx,logdepthbuf_pars_vertex:vx,logdepthbuf_vertex:xx,map_fragment:yx,map_pars_fragment:_x,map_particle_fragment:bx,map_particle_pars_fragment:Mx,metalnessmap_fragment:Sx,metalnessmap_pars_fragment:wx,morphinstance_vertex:Tx,morphcolor_vertex:Ax,morphnormal_vertex:Ex,morphtarget_pars_vertex:Cx,morphtarget_vertex:Rx,normal_fragment_begin:Px,normal_fragment_maps:Ix,normal_pars_fragment:Lx,normal_pars_vertex:Dx,normal_vertex:Nx,normalmap_pars_fragment:Ux,clearcoat_normal_fragment_begin:Fx,clearcoat_normal_fragment_maps:Ox,clearcoat_pars_fragment:Bx,iridescence_pars_fragment:kx,opaque_fragment:zx,packing:Gx,premultiplied_alpha_fragment:Vx,project_vertex:Hx,dithering_fragment:Wx,dithering_pars_fragment:Xx,roughnessmap_fragment:qx,roughnessmap_pars_fragment:$x,shadowmap_pars_fragment:Yx,shadowmap_pars_vertex:Zx,shadowmap_vertex:Jx,shadowmask_pars_fragment:jx,skinbase_vertex:Kx,skinning_pars_vertex:Qx,skinning_vertex:ey,skinnormal_vertex:ty,specularmap_fragment:ny,specularmap_pars_fragment:iy,tonemapping_fragment:sy,tonemapping_pars_fragment:ry,transmission_fragment:ay,transmission_pars_fragment:oy,uv_pars_fragment:ly,uv_pars_vertex:cy,uv_vertex:uy,worldpos_vertex:hy,background_vert:dy,background_frag:fy,backgroundCube_vert:py,backgroundCube_frag:my,cube_vert:gy,cube_frag:vy,depth_vert:xy,depth_frag:yy,distance_vert:_y,distance_frag:by,equirect_vert:My,equirect_frag:Sy,linedashed_vert:wy,linedashed_frag:Ty,meshbasic_vert:Ay,meshbasic_frag:Ey,meshlambert_vert:Cy,meshlambert_frag:Ry,meshmatcap_vert:Py,meshmatcap_frag:Iy,meshnormal_vert:Ly,meshnormal_frag:Dy,meshphong_vert:Ny,meshphong_frag:Uy,meshphysical_vert:Fy,meshphysical_frag:Oy,meshtoon_vert:By,meshtoon_frag:ky,points_vert:zy,points_frag:Gy,shadow_vert:Vy,shadow_frag:Hy,sprite_vert:Wy,sprite_frag:Xy},Fo=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ro(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Us(5,5,5),r=new Ft({name:"CubemapFromEquirect",uniforms:xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:Ms});r.uniforms.tEquirect.value=t;let a=new Vt(s,r),o=t.minFilter;return t.minFilter===ws&&(t.minFilter=wn),new fa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},xu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new fa(1,10,null),this._boxMesh=new Vt(new Us(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ss||e.mapping===Ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=xm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function yu(i,e,t){return new Fo(i,{minFilter:ws,generateMipmaps:e,type:_n,colorSpace:rr,depthBuffer:t})}function xa(i,e,t){return new Ft({name:i,uniforms:e,vertexShader:kt.cube_vert,fragmentShader:t,side:Bn,blending:Ms,depthTest:!1,depthWrite:!1})}function vm(i){return xa(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function xm(i){return xa(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var qy=256,ym=256,$y=512,wd=class{constructor(e){this._cubeMapGenerator=new xu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(pu(6/r),16),qy),o=Math.min(2*a,ym),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=yu(a,!1,!1),n.texture.minFilter=wn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Yy());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ss||e.mapping===Ws?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(pu(s),ym),$y);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=yu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Yy(){return xa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var it={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Rt}},envmap:{envMap:{value:null},envMapRotation:{value:new Rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Rt},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0},uvTransform:{value:new Rt}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}}},us={basic:{uniforms:Jn([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:Jn([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Mt(0)},envMapIntensity:{value:1}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:Jn([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:Jn([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:Jn([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new Mt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:Jn([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:Jn([it.points,it.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:Jn([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:Jn([it.common,it.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:Jn([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:Jn([it.sprite,it.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Rt}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distance:{uniforms:Jn([it.common,it.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distance_vert,fragmentShader:kt.distance_frag},shadow:{uniforms:Jn([it.lights,it.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};us.physical={uniforms:Jn([us.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Rt},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Rt},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Rt},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Rt},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Rt},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Rt}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var gu={r:0,b:0,g:0},Zy=new Yt,km=new Rt;km.set(-1,0,0,0,1,0,0,0,1);function Jy(i,e,t,n,s,r){let a=new Mt(0),o=s===!0?0:1,l,c,h=null,f=0,d=null,v=new WeakMap,g=null;function w(F){let P=F.isScene===!0?F.background:null;if(P&&P.isTexture){let p=P.mapping;(p===Ss||p===Ws||p===Ao||p===Eo)&&F.backgroundBlurriness>0&&P.isPMREMTexture===!1?P=m(F):P=e.get(P)}return P}function m(F){let P=F.background,p=v.get(F);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},v.set(F,p));let C=F.backgroundBlurriness;if(p.texture!==P||p.version!==P.pmremVersion||p.blurriness!==C){let G=P.image;if(!(G&&(P.isCubeTexture===!0?G.length===6&&G.includes(void 0)===!1:G.height>0)))return null;g===null&&(g=new wd(i)),p.renderTarget=g.fromTexture(P,C,p.renderTarget),p.texture!==P&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),P.addEventListener("dispose",p.onTextureDispose),p.texture=P),p.version=P.pmremVersion,p.blurriness=C}return p.renderTarget.texture}function x(F){let P=!1,p=w(F);p===null?I(a,o):p&&p.isColor&&(I(p,1),P=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||P)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(F,P){let p=w(P);p&&p.isCubeTexture?(c===void 0&&(c=new Vt(new Us(1,1,1),new Ft({name:"BackgroundCubeMaterial",uniforms:xr(us.backgroundCube.uniforms),vertexShader:us.backgroundCube.vertexShader,fragmentShader:us.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,G,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Zy.makeRotationFromEuler(P.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(km),c.material.toneMapped=Xt.getTransfer(p.colorSpace)!==jt,(h!==p||f!==p.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,f=p.version,d=i.toneMapping),c.layers.enableAll(),F.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Vt(new ks(2,2),new Ft({name:"BackgroundMaterial",uniforms:xr(us.background.uniforms),vertexShader:us.background.vertexShader,fragmentShader:us.background.fragmentShader,side:Hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,l.material.toneMapped=Xt.getTransfer(p.colorSpace)!==jt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||f!==p.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,f=p.version,d=i.toneMapping),l.layers.enableAll(),F.unshift(l,l.geometry,l.material,0,0,null))}function I(F,P){F.getRGB(gu,fd(i)),t.buffers.color.setClear(gu.r,gu.g,gu.b,P,r)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),v=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(F,P=1){a.set(F),o=P,I(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(F){o=F,I(a,o)},render:x,addToRenderList:T,dispose:A}}function jy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(z,X,k,K,Z){let me=!1,ie=f(z,K,k,X);r!==ie&&(r=ie,c(r.object)),me=v(z,K,k,Z),me&&g(z,K,k,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(me||a)&&(a=!1,A(z,X,k,K),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return i.createVertexArray()}function c(z){return i.bindVertexArray(z)}function h(z){return i.deleteVertexArray(z)}function f(z,X,k,K){let Z=K.wireframe===!0,me=n[X.id];me===void 0&&(me={},n[X.id]=me);let ie=z.isInstancedMesh===!0?z.id:0,be=me[ie];be===void 0&&(be={},me[ie]=be);let de=be[k.id];de===void 0&&(de={},be[k.id]=de);let _e=de[Z];return _e===void 0&&(_e=d(l()),de[Z]=_e),_e}function d(z){let X=[],k=[],K=[];for(let Z=0;Z<t;Z++)X[Z]=0,k[Z]=0,K[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:k,attributeDivisors:K,object:z,attributes:{},index:null}}function v(z,X,k,K){let Z=r.attributes,me=X.attributes,ie=0,be=k.getAttributes();for(let de in be)if(be[de].location>=0){let We=Z[de],Be=me[de];if(Be===void 0&&(de==="instanceMatrix"&&z.instanceMatrix&&(Be=z.instanceMatrix),de==="instanceColor"&&z.instanceColor&&(Be=z.instanceColor)),We===void 0||We.attribute!==Be||Be&&We.data!==Be.data)return!0;ie++}return r.attributesNum!==ie||r.index!==K}function g(z,X,k,K){let Z={},me=X.attributes,ie=0,be=k.getAttributes();for(let de in be)if(be[de].location>=0){let We=me[de];We===void 0&&(de==="instanceMatrix"&&z.instanceMatrix&&(We=z.instanceMatrix),de==="instanceColor"&&z.instanceColor&&(We=z.instanceColor));let Be={};Be.attribute=We,We&&We.data&&(Be.data=We.data),Z[de]=Be,ie++}r.attributes=Z,r.attributesNum=ie,r.index=K}function w(){let z=r.newAttributes;for(let X=0,k=z.length;X<k;X++)z[X]=0}function m(z){x(z,0)}function x(z,X){let k=r.newAttributes,K=r.enabledAttributes,Z=r.attributeDivisors;k[z]=1,K[z]===0&&(i.enableVertexAttribArray(z),K[z]=1),Z[z]!==X&&(i.vertexAttribDivisor(z,X),Z[z]=X)}function T(){let z=r.newAttributes,X=r.enabledAttributes;for(let k=0,K=X.length;k<K;k++)X[k]!==z[k]&&(i.disableVertexAttribArray(k),X[k]=0)}function I(z,X,k,K,Z,me,ie){ie===!0?i.vertexAttribIPointer(z,X,k,Z,me):i.vertexAttribPointer(z,X,k,K,Z,me)}function A(z,X,k,K){w();let Z=K.attributes,me=k.getAttributes(),ie=X.defaultAttributeValues;for(let be in me){let de=me[be];if(de.location>=0){let _e=Z[be];if(_e===void 0&&(be==="instanceMatrix"&&z.instanceMatrix&&(_e=z.instanceMatrix),be==="instanceColor"&&z.instanceColor&&(_e=z.instanceColor)),_e!==void 0){let We=_e.normalized,Be=_e.itemSize,rt=e.get(_e);if(rt===void 0)continue;let he=rt.buffer,Me=rt.type,se=rt.bytesPerElement,Qe=Me===i.INT||Me===i.UNSIGNED_INT||_e.gpuType===Ic;if(_e.isInterleavedBufferAttribute){let Pe=_e.data,tt=Pe.isInterleavedBuffer===!0?Pe.stride:Pe.itemSize,gt=_e.offset;if(Pe.isInstancedInterleavedBuffer||Pe.isInstancedBufferAttribute){for(let Xe=0;Xe<de.locationSize;Xe++)x(de.location+Xe,Pe.meshPerAttribute);z.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=Pe.meshPerAttribute*Pe.count)}else for(let Xe=0;Xe<de.locationSize;Xe++)m(de.location+Xe);i.bindBuffer(i.ARRAY_BUFFER,he);for(let Xe=0;Xe<de.locationSize;Xe++)I(de.location+Xe,Be/de.locationSize,Me,We,tt*se,(gt+Be/de.locationSize*Xe)*se,Qe)}else{if(_e.isInstancedBufferAttribute){for(let Pe=0;Pe<de.locationSize;Pe++)x(de.location+Pe,_e.meshPerAttribute);z.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Pe=0;Pe<de.locationSize;Pe++)m(de.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,he);for(let Pe=0;Pe<de.locationSize;Pe++)I(de.location+Pe,Be/de.locationSize,Me,We,Be*se,Be/de.locationSize*Pe*se,Qe)}}else if(ie!==void 0){let We=ie[be];if(We!==void 0)switch(We.length){case 2:i.vertexAttrib2fv(de.location,We);break;case 3:i.vertexAttrib3fv(de.location,We);break;case 4:i.vertexAttrib4fv(de.location,We);break;default:i.vertexAttrib1fv(de.location,We)}}}}T()}function F(){G();for(let z in n){let X=n[z];for(let k in X){let K=X[k];for(let Z in K){let me=K[Z];for(let ie in me)h(me[ie].object),delete me[ie];delete K[Z]}}delete n[z]}}function P(z){if(n[z.id]===void 0)return;let X=n[z.id];for(let k in X){let K=X[k];for(let Z in K){let me=K[Z];for(let ie in me)h(me[ie].object),delete me[ie];delete K[Z]}}delete n[z.id]}function p(z){for(let X in n){let k=n[X];for(let K in k){let Z=k[K];if(Z[z.id]===void 0)continue;let me=Z[z.id];for(let ie in me)h(me[ie].object),delete me[ie];delete Z[z.id]}}}function C(z){for(let X in n){let k=n[X],K=z.isInstancedMesh===!0?z.id:0,Z=k[K];if(Z!==void 0){for(let me in Z){let ie=Z[me];for(let be in ie)h(ie[be].object),delete ie[be];delete Z[me]}delete k[K],Object.keys(k).length===0&&delete n[X]}}}function G(){O(),a=!0,r!==s&&(r=s,c(r.object))}function O(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:G,resetDefaultState:O,dispose:F,releaseStatesOfGeometry:P,releaseStatesOfObject:C,releaseStatesOfProgram:p,initAttributes:w,enableAttribute:m,disableUnusedAttributes:T}}function Ky(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let v=0;v<h;v++)d+=c[v];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Qy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Xi&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let C=p===_n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Zn&&p!==Ti&&!C&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Tt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let v=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=i.getParameter(i.MAX_SAMPLES),P=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:v,maxVertexTextures:g,maxTextureSize:w,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:T,maxVaryings:I,maxFragmentUniforms:A,maxSamples:F,samples:P}}function e_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Vi,o=new Rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let v=f.length!==0||d||n!==0||s;return s=d,n=f.length,v},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,v){let g=f.clippingPlanes,w=f.clipIntersection,m=f.clipShadows,x=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let T=r?0:n,I=T*4,A=x.clippingState||null;l.value=A,A=h(g,d,I,v);for(let F=0;F!==I;++F)A[F]=t[F];x.clippingState=A,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,v,g){let w=f!==null?f.length:0,m=null;if(w!==0){if(m=l.value,g!==!0||m===null){let x=v+w*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<x)&&(m=new Float32Array(x));for(let I=0,A=v;I!==w;++I,A+=4)a.copy(f[I]).applyMatrix4(T,o),a.normal.toArray(m,A),m[A+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,m}}var _m=256,t_=3,n_=20,zm=256,Gm=16,i_=3,s_=new B,r_=new Mt,_u=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=s_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,v=l.autoClearDepth,g=l.autoClearStencil,w=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,w===null&&(e.background=l.getClearColor(r_));let m=new fa(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=v,l.autoClearStencil=g,e.background=w,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_m,pu(e))}_fromTexture(e,t){e.mapping===Ss||e.mapping===Ws?this._setSize(e.image.length===0?_m:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=yu(e,!1,!1),n=Math.log2(e)-t_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=yu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=a_(),this._integrationMaterial=o_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Gm);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-i_)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(zm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=l_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function a_(){return xa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function o_(){return xa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function l_(){return xa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${n_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function c_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,v=!1){return d==null?null:v?a(d):r(d)}function r(d){if(d&&d.isTexture){let v=d.mapping;if(v===Ao||v===Eo)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let w=new Fo(g.height);return w.fromEquirectangularTexture(i,d),e.set(d,w),d.addEventListener("dispose",c),o(w.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let v=d.mapping,g=v===Ao||v===Eo,w=v===Ss||v===Ws;if(g||w){let m=t.get(d),x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new _u(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let T=d.image;return g&&T&&T.height>0||w&&T&&l(T)?(n===null&&(n=new _u(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,v){return v===Ao?d.mapping=Ss:v===Eo&&(d.mapping=Ws),d}function l(d){let v=0,g=6;for(let w=0;w<g;w++)d[w]!==void 0&&v++;return v===g}function c(d){let v=d.target;v.removeEventListener("dispose",c);let g=e.get(v);g!==void 0&&(e.delete(v),g.dispose())}function h(d){let v=d.target;v.removeEventListener("dispose",h);let g=t.get(v);g!==void 0&&(t.delete(v),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function u_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&es("WebGLRenderer: "+n+" extension not supported."),s}}}function h_(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let w=r.get(g);w&&(e.remove(w),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,w){return s[w.id]!==void 0||(w.addEventListener("dispose",o),s[w.id]=new WeakRef(w),a.register(w,w.id,w),t.memory.geometries++),w}function h(g){let w=g.attributes;for(let m in w)e.update(w[m],i.ARRAY_BUFFER)}function f(g){let w=g.index,m=g.attributes.position,x=0;if(m===void 0)return;let T=w!==null?w.count:m.count-1,I=m.count>=65535?ar:no,A=new I(Math.ceil(T/3)*6,1),F=A.array;if(w!==null){let p=w.array;x=w.version;for(let C=0,G=0;C<T;C+=3){let O=p[C+0],z=p[C+1],X=p[C+2];F[G++]=O,F[G++]=z,F[G++]=z,F[G++]=X,F[G++]=X,F[G++]=O}}else{x=m.version;for(let p=0,C=0;p<T;p+=3){let G=p+0,O=p+1,z=p+2;F[C++]=G,F[C++]=O,F[C++]=O,F[C++]=z,F[C++]=z,F[C++]=G}}A.version=x;let P=r.get(g);P&&e.remove(P),r.set(g,A)}function d(g){let w=r.get(g);if(w){let m=g.index;m!==null&&w.version<m.version&&f(g)}else f(g);return r.get(g)}function v(){for(let g in s){let w=s[g].deref();w!==void 0&&l(w)}}return{get:c,update:h,getWireframeAttribute:d,dispose:v}}function d_(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,v){v!==0&&(i.drawElementsInstanced(n,d,r,f*a,v),t.update(d,n,v))}function h(f,d,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,v);let w=0;for(let m=0;m<v;m++)w+=d[m];t.update(w,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function f_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:wt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function p_(i,e,t){let n=new WeakMap,s=new $t;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let G=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",G)};d!==void 0&&d.texture.dispose();let v=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,w=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],I=0;v===!0&&(I=1),g===!0&&(I=2),w===!0&&(I=3);let A=o.attributes.position.count*I,F=1;A>e.maxTextureSize&&(F=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let P=new Float32Array(A*F*4*f),p=new eo(P,A,F,f);p.type=Ti,p.needsUpdate=!0;let C=I*4;for(let O=0;O<f;O++){let z=m[O],X=x[O],k=T[O],K=A*F*4*O;for(let Z=0;Z<z.count;Z++){let me=Z*C;v===!0&&(s.fromBufferAttribute(z,Z),P[K+me+0]=s.x,P[K+me+1]=s.y,P[K+me+2]=s.z,P[K+me+3]=0),g===!0&&(s.fromBufferAttribute(X,Z),P[K+me+4]=s.x,P[K+me+5]=s.y,P[K+me+6]=s.z,P[K+me+7]=0),w===!0&&(s.fromBufferAttribute(k,Z),P[K+me+8]=s.x,P[K+me+9]=s.y,P[K+me+10]=s.z,P[K+me+11]=k.itemSize===4?s.w:1)}}d={count:f,texture:p,size:new Ne(A,F)},n.set(o,d),o.addEventListener("dispose",G)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let v=0;for(let w=0;w<c.length;w++)v+=c[w];let g=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function m_(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let v=c.skeleton;r.get(v)!==h&&(v.update(),r.set(v,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var g_={[Xh]:"LINEAR_TONE_MAPPING",[qh]:"REINHARD_TONE_MAPPING",[$h]:"CINEON_TONE_MAPPING",[Yh]:"ACES_FILMIC_TONE_MAPPING",[Jh]:"AGX_TONE_MAPPING",[jh]:"NEUTRAL_TONE_MAPPING",[Zh]:"CUSTOM_TONE_MAPPING"};function v_(i,e,t,n,s,r){let a=new yn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Zt;h.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new et([0,2,0,0,2,0],2));let f=new mc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Vt(h,f),v=new da(-1,1,1,-1,0,1),g=null,w=null,m=!1,x,T=null,I=[],A=!1,F=performance.now();this.setSize=function(P,p){a.setSize(P,p),o!==null&&o.setSize(P,p),l!==null&&l.setSize(P,p);for(let C=0;C<I.length;C++){let G=I[C];G.setSize&&G.setSize(P,p)}},this.setEffects=function(P){I=P,A=I.length>0&&I[0].isRenderPass===!0;let p=a.width,C=a.height;I.length>0&&o===null&&(o=new yn(p,C,{type:_n,depthBuffer:!1,stencilBuffer:!1}),l=new yn(p,C,{type:_n,depthBuffer:!1,stencilBuffer:!1}));let G=s===!0&&I.some(O=>O.needsDepthTexture===!0);G!==(a.depthTexture!==null)&&(G===!0&&c===null&&(c=new bs(p,C),r===!0&&(c.format=os,c.type=vr)),a.dispose(),a.depthTexture=G?c:null,a.resolveDepthBuffer=G,a.storeMultisampledDepthBuffer=G);for(let O=0;O<I.length;O++){let z=I[O];z.setSize&&z.setSize(p,C),G&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(P,p){if(m||P.toneMapping===as&&I.length===0)return!1;if(T=p,p!==null){let C=p.width,G=p.height;(a.width!==C||a.height!==G)&&this.setSize(C,G)}return A===!1&&P.setRenderTarget(a),x=P.toneMapping,P.toneMapping=as,!0},this.hasRenderPass=function(){return A},this.end=function(P){P.toneMapping=x,m=!0;let p=performance.now(),C=(p-F)/1e3;F=p;let G=a,O=o;for(let z=0;z<I.length;z++){let X=I[z];X.enabled!==!1&&(X.render(P,O,G,C),X.needsSwap!==!1&&(G=O,O=O===o?l:o))}if(g!==P.outputColorSpace||w!==P.toneMapping){g=P.outputColorSpace,w=P.toneMapping,f.defines={},Xt.getTransfer(g)===jt&&(f.defines.SRGB_TRANSFER="");let z=g_[w];z&&(f.defines[z]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=G.texture,P.setRenderTarget(T),P.render(d,v),T=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Vm=new $n,Hm=new bs(1,1),Wm=new oo(1),Xm=new eo,qm=new tc,$m=new ro,bm=[],Mm=[],Sm=new Float32Array(16),wm=new Float32Array(9),Tm=new Float32Array(4);function ya(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=bm[s];if(r===void 0&&(r=new Float32Array(s),bm[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function En(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Mu(i,e){let t=Mm[e];t===void 0&&(t=new Int32Array(e),Mm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function x_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function y_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;i.uniform2fv(this.addr,e),Cn(t,e)}}function __(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(En(t,e))return;i.uniform3fv(this.addr,e),Cn(t,e)}}function b_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;i.uniform4fv(this.addr,e),Cn(t,e)}}function M_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(En(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Cn(t,e)}else{if(En(t,n))return;Tm.set(n),i.uniformMatrix2fv(this.addr,!1,Tm),Cn(t,n)}}function S_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(En(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Cn(t,e)}else{if(En(t,n))return;wm.set(n),i.uniformMatrix3fv(this.addr,!1,wm),Cn(t,n)}}function w_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(En(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Cn(t,e)}else{if(En(t,n))return;Sm.set(n),i.uniformMatrix4fv(this.addr,!1,Sm),Cn(t,n)}}function T_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function A_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;i.uniform2iv(this.addr,e),Cn(t,e)}}function E_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;i.uniform3iv(this.addr,e),Cn(t,e)}}function C_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;i.uniform4iv(this.addr,e),Cn(t,e)}}function R_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function P_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;i.uniform2uiv(this.addr,e),Cn(t,e)}}function I_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;i.uniform3uiv(this.addr,e),Cn(t,e)}}function L_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;i.uniform4uiv(this.addr,e),Cn(t,e)}}function Su(i){return i.version===0&&(i.compareFunction=cd,i.needsUpdate=!0),i}function D_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Su(Hm):r=Vm,t.setTexture2D(e||r,s)}function N_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||qm,s)}function U_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Su(Wm):r=$m,t.setTextureCube(e||r,s)}function F_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Xm,s)}function O_(i){switch(i){case 5126:return x_;case 35664:return y_;case 35665:return __;case 35666:return b_;case 35674:return M_;case 35675:return S_;case 35676:return w_;case 5124:case 35670:return T_;case 35667:case 35671:return A_;case 35668:case 35672:return E_;case 35669:case 35673:return C_;case 5125:return R_;case 36294:return P_;case 36295:return I_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return U_;case 36289:case 36303:case 36311:case 36292:return F_}}function B_(i,e){i.uniform1fv(this.addr,e)}function k_(i,e){let t=ya(e,this.size,2);i.uniform2fv(this.addr,t)}function z_(i,e){let t=ya(e,this.size,3);i.uniform3fv(this.addr,t)}function G_(i,e){let t=ya(e,this.size,4);i.uniform4fv(this.addr,t)}function V_(i,e){let t=ya(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function H_(i,e){let t=ya(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function W_(i,e){let t=ya(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function X_(i,e){i.uniform1iv(this.addr,e)}function q_(i,e){i.uniform2iv(this.addr,e)}function $_(i,e){i.uniform3iv(this.addr,e)}function Y_(i,e){i.uniform4iv(this.addr,e)}function Z_(i,e){i.uniform1uiv(this.addr,e)}function J_(i,e){i.uniform2uiv(this.addr,e)}function j_(i,e){i.uniform3uiv(this.addr,e)}function K_(i,e){i.uniform4uiv(this.addr,e)}function Q_(i,e,t){let n=this.cache,s=e.length,r=Mu(t,s);En(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Su(Hm):a=Vm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function eb(i,e,t){let n=this.cache,s=e.length,r=Mu(t,s);En(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||qm,r[a])}function tb(i,e,t){let n=this.cache,s=e.length,r=Mu(t,s);En(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Su(Wm):a=$m;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function nb(i,e,t){let n=this.cache,s=e.length,r=Mu(t,s);En(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Xm,r[a])}function ib(i){switch(i){case 5126:return B_;case 35664:return k_;case 35665:return z_;case 35666:return G_;case 35674:return V_;case 35675:return H_;case 35676:return W_;case 5124:case 35670:return X_;case 35667:case 35671:return q_;case 35668:case 35672:return $_;case 35669:case 35673:return Y_;case 5125:return Z_;case 36294:return J_;case 36295:return j_;case 36296:return K_;case 35678:case 36198:case 36298:case 36306:case 35682:return Q_;case 35679:case 36299:case 36307:return eb;case 35680:case 36300:case 36308:case 36293:return tb;case 36289:case 36303:case 36311:case 36292:return nb}}var Td=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=O_(t.type)}},Ad=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ib(t.type)}},Ed=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Md=/(\w+)(\])?(\[|\.)?/g;function Am(i,e){i.seq.push(e),i.map[e.id]=e}function sb(i,e,t){let n=i.name,s=n.length;for(Md.lastIndex=0;;){let r=Md.exec(n),a=Md.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Am(t,c===void 0?new Td(o,i,e):new Ad(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Ed(o),Am(t,f)),t=f}}}var va=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);sb(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Em(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var rb=37297,ab=0;function ob(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Cm=new Rt;function lb(i){Xt._getMatrix(Cm,Xt.workingColorSpace,i);let e=`mat3( ${Cm.elements.map(t=>t.toFixed(4))} )`;switch(Xt.getTransfer(i)){case ja:return[e,"LinearTransferOETF"];case jt:return[e,"sRGBTransferOETF"];default:return Tt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Rm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ob(i.getShaderSource(e),o)}else return r}function cb(i,e){let t=lb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ub={[Xh]:"Linear",[qh]:"Reinhard",[$h]:"Cineon",[Yh]:"ACESFilmic",[Jh]:"AgX",[jh]:"Neutral",[Zh]:"Custom"};function hb(i,e){let t=ub[e];return t===void 0?(Tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vu=new B;function db(){Xt.getLuminanceCoefficients(vu);let i=vu.x.toFixed(4),e=vu.y.toFixed(4),t=vu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uo).join(`
`)}function pb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function mb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Uo(i){return i!==""}function Pm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Im(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cd(i){return i.replace(gb,vb)}function vb(i,e){let t=kt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Cd(t)}var xb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lm(i){return i.replace(xb,yb)}function yb(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dm(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var _b={[To]:"SHADOWMAP_TYPE_PCF",[pa]:"SHADOWMAP_TYPE_VSM"};function bb(i){return _b[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Mb={[Ws]:"ENVMAP_MODE_REFRACTION"};function Sb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Mb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wb={[Wh]:"ENVMAP_BLENDING_MULTIPLY",[qp]:"ENVMAP_BLENDING_MIX",[$p]:"ENVMAP_BLENDING_ADD"};function Tb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":wb[i.combine]||"ENVMAP_BLENDING_NONE"}function Ab(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=bb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Sb(t),f=Tb(t),d=fb(t),v=pb(r),g=s.createProgram(),w,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Uo).join(`
`),w.length>0&&(w+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Uo).join(`
`),m.length>0&&(m+=`
`)):(w=[Dm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Uo).join(`
`),m=[Dm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==as?"#define TONE_MAPPING":"",t.toneMapping!==as?kt.tonemapping_pars_fragment:"",t.toneMapping!==as?hb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,cb("linearToOutputTexel",t.outputColorSpace),db(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Uo).join(`
`)),a=Cd(a),a=Pm(a,t),a=Im(a,t),o=Cd(o),o=Pm(o,t),o=Im(o,t),a=Lm(a),o=Lm(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,w=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,m=["#define varying in",t.glslVersion===hd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let T=x+w+a,I=x+m+o,A=Em(s,s.VERTEX_SHADER,T),F=Em(s,s.FRAGMENT_SHADER,I);s.attachShader(g,A),s.attachShader(g,F),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function P(O){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(g)||"",X=s.getShaderInfoLog(A)||"",k=s.getShaderInfoLog(F)||"",K=z.trim(),Z=X.trim(),me=k.trim(),ie=!0,be=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(ie=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,A,F);else{let de=Rm(s,A,"vertex"),_e=Rm(s,F,"fragment");wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+K+`
`+de+`
`+_e)}else K!==""?Tt("WebGLProgram: Program Info Log:",K):(Z===""||me==="")&&(be=!1);be&&(O.diagnostics={runnable:ie,programLog:K,vertexShader:{log:Z,prefix:w},fragmentShader:{log:me,prefix:m}})}s.deleteShader(A),s.deleteShader(F),p=new va(s,g),C=mb(s,g)}let p;this.getUniforms=function(){return p===void 0&&P(this),p};let C;this.getAttributes=function(){return C===void 0&&P(this),C};let G=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=s.getProgramParameter(g,rb)),G},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ab++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=F,this}var Eb=0,Rd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Pd(e),t.set(e,n)),n}},Pd=class{constructor(e){this.id=Eb++,this.code=e,this.usedTimes=0}};function Cb(i){return i===ls||i===Lo||i===Do}function Rb(i,e,t,n,s,r){let a=new ta,o=new Rd,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(p){return l.add(p),p===0?"uv":`uv${p}`}function g(p,C,G,O,z,X){let k=O.fog,K=z.geometry,Z=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?O.environment:null,me=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,ie=e.get(p.envMap||Z,me),be=d[p.type],de=n.precision;p.precision!==null&&(de=n.getMaxPrecision(p.precision),de!==p.precision&&Tt("WebGLProgram.getParameters:",p.precision,"not supported, using",de,"instead."));let _e=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,We=_e!==void 0?_e.length:0,Be=0;K.morphAttributes.position!==void 0&&(Be=1),K.morphAttributes.normal!==void 0&&(Be=2),K.morphAttributes.color!==void 0&&(Be=3);let rt,he,Me,se;if(be){let ze=us[be];rt=ze.vertexShader,he=ze.fragmentShader}else{rt=p.vertexShader,he=p.fragmentShader;let ze=o.getVertexShaderStage(p),yt=o.getFragmentShaderStage(p);o.update(p,ze,yt),Me=ze.id,se=yt.id}let Qe=i.getRenderTarget(),Pe=i.state.buffers.depth.getReversed(),tt=z.isInstancedMesh===!0,gt=z.isBatchedMesh===!0,Xe=!!p.map,bt=!!p.matcap,xt=!!ie,Se=xt&&ie.isPMREMTexture===!0,Le=!!p.aoMap,ke=!!p.lightMap,Je=!!p.bumpMap&&p.wireframe===!1,Ve=!!p.normalMap,ut=!!p.displacementMap,je=!!p.emissiveMap,Ct=!!p.metalnessMap,At=!!p.roughnessMap,V=p.anisotropy>0,M=p.clearcoat>0,S=p.diffuseRoughness>0,H=p.dispersion>0,$=p.retroreflectivity>0,J=p.iridescence>0,De=p.sheen>0,ee=p.transmission>0,Ae=V&&!!p.anisotropyMap,L=M&&!!p.clearcoatMap,b=M&&!!p.clearcoatNormalMap,j=M&&!!p.clearcoatRoughnessMap,ye=S&&!!p.diffuseRoughnessMap,ve=J&&!!p.iridescenceMap,Fe=J&&!!p.iridescenceThicknessMap,He=De&&!!p.sheenColorMap,xe=De&&!!p.sheenRoughnessMap,we=!!p.specularMap,$e=!!p.specularColorMap,at=!!p.specularIntensityMap,_=ee&&!!p.transmissionMap,U=ee&&!!p.thicknessMap,N=!!p.gradientMap,q=!!p.alphaMap,fe=p.alphaTest>0,te=!!p.alphaHash,Ee=!!p.extensions,pe=as;p.toneMapped&&(Qe===null||Qe.isXRRenderTarget===!0)&&(pe=i.toneMapping);let Oe=Se?ie.isCompressedCubeTexture?ie.image[0].mipmaps:ie.mipmaps:null,Ce={shaderID:be,shaderType:p.type,shaderName:p.name,vertexShader:rt,fragmentShader:he,defines:p.defines,customVertexShaderID:Me,customFragmentShaderID:se,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:de,batching:gt,batchingColor:gt&&z._colorsTexture!==null,instancing:tt,instancingColor:tt&&z.instanceColor!==null,instancingMorph:tt&&z.morphTexture!==null,outputColorSpace:Qe===null?i.outputColorSpace:Qe.isXRRenderTarget===!0?Qe.texture.colorSpace:Xt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Xe,matcap:bt,envMap:xt,envMapMode:xt&&ie.mapping,envMapPMREM:Se,envMapMaxLod:Se?Oe.length-1:null,envMapSize:Se?Oe[0].width:null,aoMap:Le,lightMap:ke,bumpMap:Je,normalMap:Ve,displacementMap:ut,emissiveMap:je,normalMapObjectSpace:Ve&&p.normalMapType===Jp,normalMapTangentSpace:Ve&&p.normalMapType===ad,packedNormalMap:Ve&&p.normalMapType===ad&&Cb(p.normalMap.format),metalnessMap:Ct,roughnessMap:At,anisotropy:V,anisotropyMap:Ae,clearcoat:M,clearcoatMap:L,clearcoatNormalMap:b,clearcoatRoughnessMap:j,diffuseRoughness:S,diffuseRoughnessMap:ye,dispersion:H,retroreflection:$,iridescence:J,iridescenceMap:ve,iridescenceThicknessMap:Fe,sheen:De,sheenColorMap:He,sheenRoughnessMap:xe,specularMap:we,specularColorMap:$e,specularIntensityMap:at,transmission:ee,transmissionMap:_,thicknessMap:U,gradientMap:N,opaque:p.transparent===!1&&p.blending===ma&&p.alphaToCoverage===!1,alphaMap:q,alphaTest:fe,alphaHash:te,combine:p.combine,mapUv:Xe&&v(p.map.channel),aoMapUv:Le&&v(p.aoMap.channel),lightMapUv:ke&&v(p.lightMap.channel),bumpMapUv:Je&&v(p.bumpMap.channel),normalMapUv:Ve&&v(p.normalMap.channel),displacementMapUv:ut&&v(p.displacementMap.channel),emissiveMapUv:je&&v(p.emissiveMap.channel),metalnessMapUv:Ct&&v(p.metalnessMap.channel),roughnessMapUv:At&&v(p.roughnessMap.channel),anisotropyMapUv:Ae&&v(p.anisotropyMap.channel),clearcoatMapUv:L&&v(p.clearcoatMap.channel),clearcoatNormalMapUv:b&&v(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&v(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&v(p.diffuseRoughnessMap.channel),iridescenceMapUv:ve&&v(p.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&v(p.iridescenceThicknessMap.channel),sheenColorMapUv:He&&v(p.sheenColorMap.channel),sheenRoughnessMapUv:xe&&v(p.sheenRoughnessMap.channel),specularMapUv:we&&v(p.specularMap.channel),specularColorMapUv:$e&&v(p.specularColorMap.channel),specularIntensityMapUv:at&&v(p.specularIntensityMap.channel),transmissionMapUv:_&&v(p.transmissionMap.channel),thicknessMapUv:U&&v(p.thicknessMap.channel),alphaMapUv:q&&v(p.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Ve||V),vertexNormals:!!K.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!K.attributes.uv&&(Xe||q),fog:!!k,useFog:p.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||K.attributes.normal===void 0&&Ve===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Pe,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:K.attributes.position!==void 0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:We,morphTextureStride:Be,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(ze=>ze.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&G.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:Xe&&p.map.isVideoTexture===!0&&Xt.getTransfer(p.map.colorSpace)===jt,decodeVideoTextureEmissive:je&&p.emissiveMap.isVideoTexture===!0&&Xt.getTransfer(p.emissiveMap.colorSpace)===jt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Tn,flipSided:p.side===Bn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Ee&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&p.extensions.multiDraw===!0||gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function w(p){let C=[];if(p.shaderID?C.push(p.shaderID):(C.push(p.customVertexShaderID),C.push(p.customFragmentShaderID)),p.defines!==void 0)for(let G in p.defines)C.push(G),C.push(p.defines[G]);return p.isRawShaderMaterial===!1&&(m(C,p),x(C,p)),C.push(p.customProgramCacheKey),C.join()}function m(p,C){p.push(C.precision),p.push(C.outputColorSpace),p.push(C.envMapMode),p.push(C.envMapPMREM),p.push(C.envMapMaxLod),p.push(C.envMapSize),p.push(C.mapUv),p.push(C.alphaMapUv),p.push(C.lightMapUv),p.push(C.aoMapUv),p.push(C.bumpMapUv),p.push(C.normalMapUv),p.push(C.displacementMapUv),p.push(C.emissiveMapUv),p.push(C.metalnessMapUv),p.push(C.roughnessMapUv),p.push(C.anisotropyMapUv),p.push(C.clearcoatMapUv),p.push(C.clearcoatNormalMapUv),p.push(C.clearcoatRoughnessMapUv),p.push(C.diffuseRoughnessMapUv),p.push(C.iridescenceMapUv),p.push(C.iridescenceThicknessMapUv),p.push(C.sheenColorMapUv),p.push(C.sheenRoughnessMapUv),p.push(C.specularMapUv),p.push(C.specularColorMapUv),p.push(C.specularIntensityMapUv),p.push(C.transmissionMapUv),p.push(C.thicknessMapUv),p.push(C.combine),p.push(C.fogExp2),p.push(C.sizeAttenuation),p.push(C.morphTargetsCount),p.push(C.numSunLights),p.push(C.numDirLights),p.push(C.numPointLights),p.push(C.numSpotLights),p.push(C.numSpotLightMaps),p.push(C.numHemiLights),p.push(C.numRectAreaLights),p.push(C.numSunLightShadows),p.push(C.numDirLightShadows),p.push(C.numPointLightShadows),p.push(C.numSpotLightShadows),p.push(C.numSpotLightShadowsWithMaps),p.push(C.numLightProbeGrids),p.push(C.shadowMapType),p.push(C.toneMapping),p.push(C.numClippingPlanes),p.push(C.numClipIntersection),p.push(C.depthPacking)}function x(p,C){a.disableAll(),C.instancing&&a.enable(0),C.instancingColor&&a.enable(1),C.instancingMorph&&a.enable(2),C.matcap&&a.enable(3),C.envMap&&a.enable(4),C.normalMapObjectSpace&&a.enable(5),C.normalMapTangentSpace&&a.enable(6),C.clearcoat&&a.enable(7),C.iridescence&&a.enable(8),C.alphaTest&&a.enable(9),C.vertexColors&&a.enable(10),C.vertexAlphas&&a.enable(11),C.vertexUv1s&&a.enable(12),C.vertexUv2s&&a.enable(13),C.vertexUv3s&&a.enable(14),C.vertexTangents&&a.enable(15),C.anisotropy&&a.enable(16),C.alphaHash&&a.enable(17),C.batching&&a.enable(18),C.dispersion&&a.enable(19),C.retroreflection&&a.enable(24),C.diffuseRoughness&&a.enable(25),C.batchingColor&&a.enable(20),C.gradientMap&&a.enable(21),C.packedNormalMap&&a.enable(22),C.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),C.fog&&a.enable(0),C.useFog&&a.enable(1),C.flatShading&&a.enable(2),C.logarithmicDepthBuffer&&a.enable(3),C.reversedDepthBuffer&&a.enable(4),C.skinning&&a.enable(5),C.morphTargets&&a.enable(6),C.morphNormals&&a.enable(7),C.morphColors&&a.enable(8),C.premultipliedAlpha&&a.enable(9),C.shadowMapEnabled&&a.enable(10),C.doubleSided&&a.enable(11),C.flipSided&&a.enable(12),C.useDepthPacking&&a.enable(13),C.dithering&&a.enable(14),C.transmission&&a.enable(15),C.sheen&&a.enable(16),C.opaque&&a.enable(17),C.pointsUvs&&a.enable(18),C.decodeVideoTexture&&a.enable(19),C.decodeVideoTextureEmissive&&a.enable(20),C.alphaToCoverage&&a.enable(21),C.numLightProbeGrids>0&&a.enable(22),C.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function T(p){let C=d[p.type],G;if(C){let O=us[C];G=yr.clone(O.uniforms)}else G=p.uniforms;return G}function I(p,C){let G=h.get(C);return G!==void 0?++G.usedTimes:(G=new Ab(i,C,p,s),c.push(G),h.set(C,G)),G}function A(p){if(--p.usedTimes===0){let C=c.indexOf(p);c[C]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function F(p){o.remove(p)}function P(){o.dispose()}return{getParameters:g,getProgramCacheKey:w,getUniforms:T,acquireProgram:I,releaseProgram:A,releaseShaderCache:F,programs:c,dispose:P}}function Pb(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ib(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Nm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Um(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let v=0;return d.isInstancedMesh&&(v+=2),d.isSkinnedMesh&&(v+=1),v}function o(d,v,g,w,m,x){let T=i[e];return T===void 0?(T={id:d.id,object:d,geometry:v,material:g,materialVariant:a(d),groupOrder:w,renderOrder:d.renderOrder,z:m,group:x},i[e]=T):(T.id=d.id,T.object=d,T.geometry=v,T.material=g,T.materialVariant=a(d),T.groupOrder=w,T.renderOrder=d.renderOrder,T.z=m,T.group=x),e++,T}function l(d,v,g,w,m,x,T){T.reversedDepth===!0&&(m=-m);let I=o(d,v,g,w,m,x);g.transmission>0?n.push(I):g.transparent===!0?s.push(I):t.push(I)}function c(d,v,g,w,m,x){let T=o(d,v,g,w,m,x);g.transmission>0?n.unshift(T):g.transparent===!0?s.unshift(T):t.unshift(T)}function h(d,v){t.length>1&&t.sort(d||Ib),n.length>1&&n.sort(v||Nm),s.length>1&&s.sort(v||Nm)}function f(){for(let d=e,v=i.length;d<v;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Lb(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Um,i.set(n,[a])):s>=r.length?(a=new Um,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Db(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new Mt};break;case"SpotLight":t={position:new B,direction:new B,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":t={color:new Mt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function Nb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ub=0;function Fb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ob(i){let e=new Db,t=Nb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new Yt,a=new Yt;function o(c){let h=0,f=0,d=0,v=0,g=0,w=0,m=0,x=0,T=0,I=0,A=0,F=0,P=0,p=0,C=0,G=0;c.sort(Fb);for(let z=0,X=c.length;z<X;z++){let k=c[z],K=k.color,Z=k.intensity,me=k.distance,ie=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===ls?ie=k.shadow.map.texture:ie=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=K.r*Z,f+=K.g*Z,d+=K.b*Z;else if(k.isSunLight){let be=e.get(k);if(be.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let de=k.shadow,_e=t.get(k);_e.shadowIntensity=de.intensity,_e.shadowBias=de.bias,_e.shadowNormalBias=de.normalBias,_e.shadowRadius=de.radius,_e.shadowMapSize.copy(de.mapSize).multiply(de.getFrameExtents()),n.sunShadow[g]=_e,n.sunShadowMap[g]=ie;let We=de.getViewportCount();for(let Be=0;Be<We;Be++)n.sunShadowMatrix[w+Be]=de.getMatrix(Be),n.sunShadowCascade[w+Be]=de._cascadeData[Be];w+=We,g++}n.sun[v]=be,v++}else if(k.isDirectionalLight){let be=e.get(k);if(be.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let de=k.shadow,_e=t.get(k);_e.shadowIntensity=de.intensity,_e.shadowBias=de.bias,_e.shadowNormalBias=de.normalBias,_e.shadowRadius=de.radius,_e.shadowMapSize=de.mapSize,n.directionalShadow[m]=_e,n.directionalShadowMap[m]=ie,n.directionalShadowMatrix[m]=k.shadow.matrix,F++}n.directional[m]=be,m++}else if(k.isSpotLight){let be=e.get(k);be.position.setFromMatrixPosition(k.matrixWorld),be.color.copy(K).multiplyScalar(Z),be.distance=me,be.coneCos=Math.cos(k.angle),be.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),be.decay=k.decay,n.spot[T]=be;let de=k.shadow;if(k.map&&(n.spotLightMap[C]=k.map,C++,de.updateMatrices(k),k.castShadow&&G++),n.spotLightMatrix[T]=de.matrix,k.castShadow){let _e=t.get(k);_e.shadowIntensity=de.intensity,_e.shadowBias=de.bias,_e.shadowNormalBias=de.normalBias,_e.shadowRadius=de.radius,_e.shadowMapSize=de.mapSize,n.spotShadow[T]=_e,n.spotShadowMap[T]=ie,p++}T++}else if(k.isRectAreaLight){let be=e.get(k);be.color.copy(K).multiplyScalar(Z),be.halfWidth.set(k.width*.5,0,0),be.halfHeight.set(0,k.height*.5,0),n.rectArea[I]=be,I++}else if(k.isPointLight){let be=e.get(k);if(be.color.copy(k.color).multiplyScalar(k.intensity),be.distance=k.distance,be.decay=k.decay,k.castShadow){let de=k.shadow,_e=t.get(k);_e.shadowIntensity=de.intensity,_e.shadowBias=de.bias,_e.shadowNormalBias=de.normalBias,_e.shadowRadius=de.radius,_e.shadowMapSize=de.mapSize,_e.shadowCameraNear=de.camera.near,_e.shadowCameraFar=de.camera.far,n.pointShadow[x]=_e,n.pointShadowMap[x]=ie,n.pointShadowMatrix[x]=k.shadow.matrix,P++}n.point[x]=be,x++}else if(k.isHemisphereLight){let be=e.get(k);be.skyColor.copy(k.color).multiplyScalar(Z),be.groundColor.copy(k.groundColor).multiplyScalar(Z),n.hemi[A]=be,A++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=it.LTC_FLOAT_1,n.rectAreaLTC2=it.LTC_FLOAT_2):(n.rectAreaLTC1=it.LTC_HALF_1,n.rectAreaLTC2=it.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let O=n.hash;(O.sunLength!==v||O.directionalLength!==m||O.pointLength!==x||O.spotLength!==T||O.rectAreaLength!==I||O.hemiLength!==A||O.numSunShadows!==g||O.numDirectionalShadows!==F||O.numPointShadows!==P||O.numSpotShadows!==p||O.numSpotMaps!==C)&&(n.sun.length=v,n.directional.length=m,n.spot.length=T,n.rectArea.length=I,n.point.length=x,n.hemi.length=A,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=F,n.directionalShadowMap.length=F,n.directionalShadowMatrix.length=F,n.pointShadow.length=P,n.pointShadowMap.length=P,n.pointShadowMatrix.length=P,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+C-G,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=G,O.sunLength=v,O.directionalLength=m,O.pointLength=x,O.spotLength=T,O.rectAreaLength=I,O.hemiLength=A,O.numSunShadows=g,O.numDirectionalShadows=F,O.numPointShadows=P,O.numSpotShadows=p,O.numSpotMaps=C,n.version=Ub++)}function l(c,h){let f=0,d=0,v=0,g=0,w=0,m=0,x=h.matrixWorldInverse;for(let T=0,I=c.length;T<I;T++){let A=c[T];if(A.isSunLight){let F=n.sun[f];F.direction.setFromMatrixPosition(A.matrixWorld),F.direction.transformDirection(x),f++}else if(A.isDirectionalLight){let F=n.directional[d];F.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),F.direction.sub(s),F.direction.transformDirection(x),d++}else if(A.isSpotLight){let F=n.spot[g];F.position.setFromMatrixPosition(A.matrixWorld),F.position.applyMatrix4(x),F.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),F.direction.sub(s),F.direction.transformDirection(x),g++}else if(A.isRectAreaLight){let F=n.rectArea[w];F.position.setFromMatrixPosition(A.matrixWorld),F.position.applyMatrix4(x),a.identity(),r.copy(A.matrixWorld),r.premultiply(x),a.extractRotation(r),F.halfWidth.set(A.width*.5,0,0),F.halfHeight.set(0,A.height*.5,0),F.halfWidth.applyMatrix4(a),F.halfHeight.applyMatrix4(a),w++}else if(A.isPointLight){let F=n.point[v];F.position.setFromMatrixPosition(A.matrixWorld),F.position.applyMatrix4(x),v++}else if(A.isHemisphereLight){let F=n.hemi[m];F.direction.setFromMatrixPosition(A.matrixWorld),F.direction.transformDirection(x),m++}}}return{setup:o,setupView:l,state:n}}function Fm(i){let e=new Ob(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Bb(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Fm(i),e.set(s,[o])):r>=a.length?(o=new Fm(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var kb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Gb=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Vb=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Om=new Yt,No=new B,Sd=new B;function Hb(i,e,t){let n=new hr,s=new Ne,r=new Ne,a=new $t,o=new gc,l=new vc,c={},h=t.maxTextureSize,f={[Hs]:Bn,[Bn]:Hs,[Tn]:Tn},d=new Ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:kb,fragmentShader:zb}),v=d.clone();v.defines.HORIZONTAL_PASS=1;let g=new Zt;g.setAttribute("position",new Di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new Vt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=To;let x=this.type;this.render=function(P,p,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;this.type===Ep&&(Tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=To);let G=i.getRenderTarget(),O=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),X=i.state;X.setBlending(Ms),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let k=x!==this.type;k&&p.traverse(function(K){K.material&&(Array.isArray(K.material)?K.material.forEach(Z=>Z.needsUpdate=!0):K.material.needsUpdate=!0)});for(let K=0,Z=P.length;K<Z;K++){let me=P[K],ie=me.shadow;if(ie===void 0){Tt("WebGLShadowMap:",me,"has no shadow.");continue}if(ie.autoUpdate===!1&&ie.needsUpdate===!1)continue;s.copy(ie.mapSize);let be=ie.getFrameExtents();s.multiply(be),r.copy(ie.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/be.x),s.x=r.x*be.x,ie.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/be.y),s.y=r.y*be.y,ie.mapSize.y=r.y));let de=i.state.buffers.depth.getReversed();if(ie.camera._reversedDepth=de,ie.map===null||k===!0){if(ie.map!==null&&(ie.map.depthTexture!==null&&(ie.map.depthTexture.dispose(),ie.map.depthTexture=null),ie.map.dispose()),this.type===pa){if(me.isPointLight){Tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ie.map=new yn(s.x,s.y,{format:ls,type:_n,minFilter:wn,magFilter:wn,generateMipmaps:!1}),ie.map.texture.name=me.name+".shadowMap",ie.map.depthTexture=new bs(s.x,s.y,Ti),ie.map.depthTexture.name=me.name+".shadowMapDepth",ie.map.depthTexture.format=ts,ie.map.depthTexture.compareFunction=null,ie.map.depthTexture.minFilter=mn,ie.map.depthTexture.magFilter=mn}else me.isPointLight?(ie.map=new Fo(s.x),ie.map.depthTexture=new oo(s.x,Wi)):(ie.map=new yn(s.x,s.y),ie.map.depthTexture=new bs(s.x,s.y,Wi)),ie.map.depthTexture.name=me.name+".shadowMap",ie.map.depthTexture.format=ts,this.type===To?(ie.map.depthTexture.compareFunction=de?ld:od,ie.map.depthTexture.minFilter=wn,ie.map.depthTexture.magFilter=wn):(ie.map.depthTexture.compareFunction=null,ie.map.depthTexture.minFilter=mn,ie.map.depthTexture.magFilter=mn);ie.camera.updateProjectionMatrix()}ie.map.isWebGLCubeRenderTarget!==!0&&(ie.map.width!==s.x||ie.map.height!==s.y)&&ie.map.setSize(s.x,s.y);let _e=ie.map.isWebGLCubeRenderTarget?6:ie.getViewportCount();me.isPointLight!==!0&&ie.updateMatrices(me,C);let We=(ie.camera.layers.mask&4294967294)!==0?ie.camera.layers:C.layers;for(let Be=0;Be<_e;Be++){let rt=ie.getCamera(Be);if(me.isPointLight){let he=ie.camera,Me=ie.matrix,se=me.distance||he.far;se!==he.far&&(he.far=se,he.updateProjectionMatrix()),No.setFromMatrixPosition(me.matrixWorld),he.position.copy(No),Sd.copy(he.position),Sd.add(Gb[Be]),he.up.copy(Vb[Be]),he.lookAt(Sd),he.updateMatrixWorld(),Me.makeTranslation(-No.x,-No.y,-No.z),Om.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),ie._frustum.setFromProjectionMatrix(Om,he.coordinateSystem,he.reversedDepth)}if(ie.map.isWebGLCubeRenderTarget)i.setRenderTarget(ie.map,Be),i.clear();else{Be===0&&(i.setRenderTarget(ie.map),i.clear());let he=ie.getViewport(Be);a.set(r.x*he.x,r.y*he.y,r.x*he.z,r.y*he.w),X.viewport(a)}n=ie.getFrustum(Be),A(p,C,rt,me,We,this.type)}ie.isPointLightShadow!==!0&&this.type===pa&&T(ie,C),ie.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(G,O,z)};function T(P,p){let C=e.update(w);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,v.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,v.needsUpdate=!0),P.mapPass===null?P.mapPass=new yn(s.x,s.y,{format:ls,type:_n}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),d.uniforms.shadow_pass.value=P.map.depthTexture,d.uniforms.resolution.value.set(P.map.width,P.map.height),d.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(p,null,C,d,w,null),v.uniforms.shadow_pass.value=P.mapPass.texture,v.uniforms.resolution.value.set(P.map.width,P.map.height),v.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(p,null,C,v,w,null)}function I(P,p,C,G){let O=null,z=C.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(z!==void 0)O=z;else if(O=C.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let X=O.uuid,k=p.uuid,K=c[X];K===void 0&&(K={},c[X]=K);let Z=K[k];Z===void 0&&(Z=O.clone(),K[k]=Z,p.addEventListener("dispose",F)),O=Z}if(O.visible=p.visible,O.wireframe=p.wireframe,G===pa?O.side=p.shadowSide!==null?p.shadowSide:p.side:O.side=p.shadowSide!==null?p.shadowSide:f[p.side],O.alphaMap=p.alphaMap,O.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,O.map=p.map,O.clipShadows=p.clipShadows,O.clippingPlanes=p.clippingPlanes,O.clipIntersection=p.clipIntersection,O.displacementMap=p.displacementMap,O.displacementScale=p.displacementScale,O.displacementBias=p.displacementBias,O.wireframeLinewidth=p.wireframeLinewidth,O.linewidth=p.linewidth,C.isPointLight===!0&&O.isMeshDistanceMaterial===!0){let X=i.properties.get(O);X.light=C}return O}function A(P,p,C,G,O,z){if(P.visible===!1)return;if(P.layers.test(O)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&z===pa)&&(!P.frustumCulled||P.intersectsFrustum(n))){P.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,P.matrixWorld);let K=e.update(P),Z=P.material;if(Array.isArray(Z)){let me=K.groups;for(let ie=0,be=me.length;ie<be;ie++){let de=me[ie],_e=Z[de.materialIndex];if(_e&&_e.visible){let We=I(P,_e,G,z);P.onBeforeShadow(i,P,p,C,K,We,de),i.renderBufferDirect(C,null,K,We,P,de),P.onAfterShadow(i,P,p,C,K,We,de)}}}else if(Z.visible){let me=I(P,Z,G,z);P.onBeforeShadow(i,P,p,C,K,me,null),i.renderBufferDirect(C,null,K,me,P,null),P.onAfterShadow(i,P,p,C,K,me,null)}}let k=P.children;for(let K=0,Z=k.length;K<Z;K++)A(k[K],p,C,G,O,z)}function F(P){P.target.removeEventListener("dispose",F);for(let C in c){let G=c[C],O=P.target.uuid;O in G&&(G[O].dispose(),delete G[O])}}}function Wb(i,e){function t(){let _=!1,U=new $t,N=null,q=new $t(0,0,0,0);return{setMask:function(fe){N!==fe&&!_&&(i.colorMask(fe,fe,fe,fe),N=fe)},setLocked:function(fe){_=fe},setClear:function(fe,te,Ee,pe,Oe){Oe===!0&&(fe*=pe,te*=pe,Ee*=pe),U.set(fe,te,Ee,pe),q.equals(U)===!1&&(i.clearColor(fe,te,Ee,pe),q.copy(U))},reset:function(){_=!1,N=null,q.set(-1,0,0,0)}}}function n(){let _=!1,U=!1,N=null,q=null,fe=null;return{setReversed:function(te){if(U!==te){let Ee=e.get("EXT_clip_control");te?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),U=te;let pe=fe;fe=null,this.setClear(pe)}},getReversed:function(){return U},setTest:function(te){te?Pe(i.DEPTH_TEST):tt(i.DEPTH_TEST)},setMask:function(te){N!==te&&!_&&(i.depthMask(te),N=te)},setFunc:function(te){if(U&&(te=am[te]),q!==te){switch(te){case Vl:i.depthFunc(i.NEVER);break;case Hl:i.depthFunc(i.ALWAYS);break;case Wl:i.depthFunc(i.LESS);break;case jr:i.depthFunc(i.LEQUAL);break;case Xl:i.depthFunc(i.EQUAL);break;case ql:i.depthFunc(i.GEQUAL);break;case $l:i.depthFunc(i.GREATER);break;case Yl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}q=te}},setLocked:function(te){_=te},setClear:function(te){fe!==te&&(fe=te,U&&(te=1-te),i.clearDepth(te))},reset:function(){_=!1,N=null,q=null,fe=null,U=!1}}}function s(){let _=!1,U=null,N=null,q=null,fe=null,te=null,Ee=null,pe=null,Oe=null;return{setTest:function(Ce){_||(Ce?Pe(i.STENCIL_TEST):tt(i.STENCIL_TEST))},setMask:function(Ce){U!==Ce&&!_&&(i.stencilMask(Ce),U=Ce)},setFunc:function(Ce,ze,yt){(N!==Ce||q!==ze||fe!==yt)&&(i.stencilFunc(Ce,ze,yt),N=Ce,q=ze,fe=yt)},setOp:function(Ce,ze,yt){(te!==Ce||Ee!==ze||pe!==yt)&&(i.stencilOp(Ce,ze,yt),te=Ce,Ee=ze,pe=yt)},setLocked:function(Ce){_=Ce},setClear:function(Ce){Oe!==Ce&&(i.clearStencil(Ce),Oe=Ce)},reset:function(){_=!1,U=null,N=null,q=null,fe=null,te=null,Ee=null,pe=null,Oe=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},f={},d={},v=new WeakMap,g=[],w=null,m=!1,x=null,T=null,I=null,A=null,F=null,P=null,p=null,C=new Mt(0,0,0),G=0,O=!1,z=null,X=null,k=null,K=null,Z=null,me=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ie=!1,be=0,de=i.getParameter(i.VERSION);de.indexOf("WebGL")!==-1?(be=parseFloat(/^WebGL (\d)/.exec(de)[1]),ie=be>=1):de.indexOf("OpenGL ES")!==-1&&(be=parseFloat(/^OpenGL ES (\d)/.exec(de)[1]),ie=be>=2);let _e=null,We={},Be=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),he=new $t().fromArray(Be),Me=new $t().fromArray(rt);function se(_,U,N,q){let fe=new Uint8Array(4),te=i.createTexture();i.bindTexture(_,te),i.texParameteri(_,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(_,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ee=0;Ee<N;Ee++)_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY?i.texImage3D(U,0,i.RGBA,1,1,q,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(U+Ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return te}let Qe={};Qe[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),Qe[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Qe[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Qe[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Pe(i.DEPTH_TEST),a.setFunc(jr),Ve(!1),ut(kh),Pe(i.CULL_FACE),ke(Ms);function Pe(_){h[_]!==!0&&(i.enable(_),h[_]=!0)}function tt(_){h[_]!==!1&&(i.disable(_),h[_]=!1)}function gt(_,U){return _===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===U&&d[i.READ_FRAMEBUFFER]===U?!1:(i.bindFramebuffer(i.FRAMEBUFFER,U),d[i.DRAW_FRAMEBUFFER]=U,d[i.READ_FRAMEBUFFER]=U,!0):d[_]===U?!1:(i.bindFramebuffer(_,U),d[_]=U,!0)}function Xe(_){return _===i.FRAMEBUFFER&&(_=i.DRAW_FRAMEBUFFER),d[_]||null}function bt(_,U){let N=g,q=!1;if(_){N=v.get(U),N===void 0&&(N=[],v.set(U,N));let fe=_.textures;if(N.length!==fe.length||N[0]!==i.COLOR_ATTACHMENT0){for(let te=0,Ee=fe.length;te<Ee;te++)N[te]=i.COLOR_ATTACHMENT0+te;N.length=fe.length,q=!0}}else N[0]!==i.BACK&&(N[0]=i.BACK,q=!0);q&&i.drawBuffers(N)}function xt(_){return w!==_?(i.useProgram(_),w=_,!0):!1}let Se={[gr]:i.FUNC_ADD,[Rp]:i.FUNC_SUBTRACT,[Pp]:i.FUNC_REVERSE_SUBTRACT};Se[Ip]=i.MIN,Se[Lp]=i.MAX;let Le={[Dp]:i.ZERO,[Np]:i.ONE,[Up]:i.SRC_COLOR,[Vh]:i.SRC_ALPHA,[Gp]:i.SRC_ALPHA_SATURATE,[kp]:i.DST_COLOR,[Op]:i.DST_ALPHA,[Fp]:i.ONE_MINUS_SRC_COLOR,[Hh]:i.ONE_MINUS_SRC_ALPHA,[zp]:i.ONE_MINUS_DST_COLOR,[Bp]:i.ONE_MINUS_DST_ALPHA,[Vp]:i.CONSTANT_COLOR,[Hp]:i.ONE_MINUS_CONSTANT_COLOR,[Wp]:i.CONSTANT_ALPHA,[Xp]:i.ONE_MINUS_CONSTANT_ALPHA};function ke(_,U,N,q,fe,te,Ee,pe,Oe,Ce){if(_===Ms){m===!0&&(tt(i.BLEND),m=!1);return}if(m===!1&&(Pe(i.BLEND),m=!0),_!==Cp){if(_!==x||Ce!==O){if((T!==gr||F!==gr)&&(i.blendEquation(i.FUNC_ADD),T=gr,F=gr),Ce)switch(_){case ma:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pn:i.blendFunc(i.ONE,i.ONE);break;case zh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:wt("WebGLState: Invalid blending: ",_);break}else switch(_){case ma:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zh:wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gh:wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:wt("WebGLState: Invalid blending: ",_);break}I=null,A=null,P=null,p=null,C.set(0,0,0),G=0,x=_,O=Ce}return}fe=fe||U,te=te||N,Ee=Ee||q,(U!==T||fe!==F)&&(i.blendEquationSeparate(Se[U],Se[fe]),T=U,F=fe),(N!==I||q!==A||te!==P||Ee!==p)&&(i.blendFuncSeparate(Le[N],Le[q],Le[te],Le[Ee]),I=N,A=q,P=te,p=Ee),(pe.equals(C)===!1||Oe!==G)&&(i.blendColor(pe.r,pe.g,pe.b,Oe),C.copy(pe),G=Oe),x=_,O=!1}function Je(_,U){_.side===Tn?tt(i.CULL_FACE):Pe(i.CULL_FACE);let N=_.side===Bn;U&&(N=!N),Ve(N),_.blending===ma&&_.transparent===!1?ke(Ms):ke(_.blending,_.blendEquation,_.blendSrc,_.blendDst,_.blendEquationAlpha,_.blendSrcAlpha,_.blendDstAlpha,_.blendColor,_.blendAlpha,_.premultipliedAlpha),a.setFunc(_.depthFunc),a.setTest(_.depthTest),a.setMask(_.depthWrite),r.setMask(_.colorWrite);let q=_.stencilWrite;o.setTest(q),q&&(o.setMask(_.stencilWriteMask),o.setFunc(_.stencilFunc,_.stencilRef,_.stencilFuncMask),o.setOp(_.stencilFail,_.stencilZFail,_.stencilZPass)),Ct(_.polygonOffset,_.polygonOffsetFactor,_.polygonOffsetUnits),_.alphaToCoverage===!0?Pe(i.SAMPLE_ALPHA_TO_COVERAGE):tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(_){z!==_&&(_?i.frontFace(i.CW):i.frontFace(i.CCW),z=_)}function ut(_){_!==Tp?(Pe(i.CULL_FACE),_!==X&&(_===kh?i.cullFace(i.BACK):_===Ap?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):tt(i.CULL_FACE),X=_}function je(_){_!==k&&(ie&&i.lineWidth(_),k=_)}function Ct(_,U,N){_?(Pe(i.POLYGON_OFFSET_FILL),(K!==U||Z!==N)&&(K=U,Z=N,a.getReversed()&&(U=-U,N=-N),i.polygonOffset(U,N))):tt(i.POLYGON_OFFSET_FILL)}function At(_){_?Pe(i.SCISSOR_TEST):tt(i.SCISSOR_TEST)}function V(_){_===void 0&&(_=i.TEXTURE0+me-1),_e!==_&&(i.activeTexture(_),_e=_)}function M(_,U,N){N===void 0&&(_e===null?N=i.TEXTURE0+me-1:N=_e);let q=We[N];q===void 0&&(q={type:void 0,texture:void 0},We[N]=q),(q.type!==_||q.texture!==U)&&(_e!==N&&(i.activeTexture(N),_e=N),i.bindTexture(_,U||Qe[_]),q.type=_,q.texture=U)}function S(){let _=We[_e];_!==void 0&&_.type!==void 0&&(i.bindTexture(_.type,null),_.type=void 0,_.texture=void 0)}function H(){try{i.compressedTexImage2D(...arguments)}catch(_){wt("WebGLState:",_)}}function $(){try{i.compressedTexImage3D(...arguments)}catch(_){wt("WebGLState:",_)}}function J(){try{i.texSubImage2D(...arguments)}catch(_){wt("WebGLState:",_)}}function De(){try{i.texSubImage3D(...arguments)}catch(_){wt("WebGLState:",_)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(_){wt("WebGLState:",_)}}function Ae(){try{i.compressedTexSubImage3D(...arguments)}catch(_){wt("WebGLState:",_)}}function L(){try{i.texStorage2D(...arguments)}catch(_){wt("WebGLState:",_)}}function b(){try{i.texStorage3D(...arguments)}catch(_){wt("WebGLState:",_)}}function j(){try{i.texImage2D(...arguments)}catch(_){wt("WebGLState:",_)}}function ye(){try{i.texImage3D(...arguments)}catch(_){wt("WebGLState:",_)}}function ve(_){return f[_]!==void 0?f[_]:i.getParameter(_)}function Fe(_,U){f[_]!==U&&(i.pixelStorei(_,U),f[_]=U)}function He(_){he.equals(_)===!1&&(i.scissor(_.x,_.y,_.z,_.w),he.copy(_))}function xe(_){Me.equals(_)===!1&&(i.viewport(_.x,_.y,_.z,_.w),Me.copy(_))}function we(_,U){let N=c.get(U);N===void 0&&(N=new WeakMap,c.set(U,N));let q=N.get(_);q===void 0&&(q=i.getUniformBlockIndex(U,_.name),i.uniformBlockBinding(U,q,q),N.set(_,q))}function $e(_,U,N){let fe=c.get(U).get(_);l[fe]!==N&&(i.bindBufferBase(i.UNIFORM_BUFFER,fe,N),l[fe]=N)}function at(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},_e=null,We={},d={},l={},v=new WeakMap,g=[],w=null,m=!1,x=null,T=null,I=null,A=null,F=null,P=null,p=null,C=new Mt(0,0,0),G=0,O=!1,z=null,X=null,k=null,K=null,Z=null,he.set(0,0,i.canvas.width,i.canvas.height),Me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Pe,disable:tt,bindFramebuffer:gt,getBoundFramebuffer:Xe,drawBuffers:bt,useProgram:xt,setBlending:ke,setMaterial:Je,setFlipSided:Ve,setCullFace:ut,setLineWidth:je,setPolygonOffset:Ct,setScissorTest:At,activeTexture:V,bindTexture:M,unbindTexture:S,compressedTexImage2D:H,compressedTexImage3D:$,texImage2D:j,texImage3D:ye,pixelStorei:Fe,getParameter:ve,updateUBOMapping:we,uniformBlockBinding:$e,texStorage2D:L,texStorage3D:b,texSubImage2D:J,texSubImage3D:De,compressedTexSubImage2D:ee,compressedTexSubImage3D:Ae,scissor:He,viewport:xe,reset:at}}function Xb(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ne,h=new WeakMap,f=new Set,d,v=new WeakMap,g=new Set,w=new FinalizationRegistry(L=>g.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,b){return m?new OffscreenCanvas(L,b):Kr("canvas")}function T(L,b,j){let ye=1,ve=Ae(L);if((ve.width>j||ve.height>j)&&(ye=j/Math.max(ve.width,ve.height)),ye<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Fe=Math.floor(ye*ve.width),He=Math.floor(ye*ve.height);d===void 0&&(d=x(Fe,He));let xe=b?x(Fe,He):d;return xe.width=Fe,xe.height=He,xe.getContext("2d").drawImage(L,0,0,Fe,He),Tt("WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+Fe+"x"+He+")."),xe}else return"data"in L&&Tt("WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),L;return L}function I(L){return L.type===Ti&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function A(L){i.generateMipmap(L)}function F(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function P(L,b,j,ye,ve,Fe=!1){if(L!==null){if(i[L]!==void 0)return i[L];Tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let He;ye&&(He=e.get("EXT_texture_norm16"),He||Tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let xe=b;if(b===i.RED&&(j===i.FLOAT&&(xe=i.R32F),j===i.HALF_FLOAT&&(xe=i.R16F),j===i.UNSIGNED_BYTE&&(xe=i.R8),j===i.UNSIGNED_SHORT&&He&&(xe=He.R16_EXT),j===i.SHORT&&He&&(xe=He.R16_SNORM_EXT)),b===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(xe=i.R8UI),j===i.UNSIGNED_SHORT&&(xe=i.R16UI),j===i.UNSIGNED_INT&&(xe=i.R32UI),j===i.BYTE&&(xe=i.R8I),j===i.SHORT&&(xe=i.R16I),j===i.INT&&(xe=i.R32I)),b===i.RG&&(j===i.FLOAT&&(xe=i.RG32F),j===i.HALF_FLOAT&&(xe=i.RG16F),j===i.UNSIGNED_BYTE&&(xe=i.RG8),j===i.UNSIGNED_SHORT&&He&&(xe=He.RG16_EXT),j===i.SHORT&&He&&(xe=He.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(xe=i.RG8UI),j===i.UNSIGNED_SHORT&&(xe=i.RG16UI),j===i.UNSIGNED_INT&&(xe=i.RG32UI),j===i.BYTE&&(xe=i.RG8I),j===i.SHORT&&(xe=i.RG16I),j===i.INT&&(xe=i.RG32I)),b===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(xe=i.RGB8UI),j===i.UNSIGNED_SHORT&&(xe=i.RGB16UI),j===i.UNSIGNED_INT&&(xe=i.RGB32UI),j===i.BYTE&&(xe=i.RGB8I),j===i.SHORT&&(xe=i.RGB16I),j===i.INT&&(xe=i.RGB32I)),b===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(xe=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(xe=i.RGBA16UI),j===i.UNSIGNED_INT&&(xe=i.RGBA32UI),j===i.BYTE&&(xe=i.RGBA8I),j===i.SHORT&&(xe=i.RGBA16I),j===i.INT&&(xe=i.RGBA32I)),b===i.RGB&&(j===i.UNSIGNED_SHORT&&He&&(xe=He.RGB16_EXT),j===i.SHORT&&He&&(xe=He.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(xe=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(xe=i.R11F_G11F_B10F)),b===i.RGBA){let we=Fe?ja:Xt.getTransfer(ve);j===i.FLOAT&&(xe=i.RGBA32F),j===i.HALF_FLOAT&&(xe=i.RGBA16F),j===i.UNSIGNED_BYTE&&(xe=we===jt?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&He&&(xe=He.RGBA16_EXT),j===i.SHORT&&He&&(xe=He.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(xe=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(xe=i.RGB5_A1)}return(xe===i.R16F||xe===i.R32F||xe===i.RG16F||xe===i.RG32F||xe===i.RGBA16F||xe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),xe}function p(L,b){let j;return L?b===null||b===Wi||b===vr?j=i.DEPTH24_STENCIL8:b===Ti?j=i.DEPTH32F_STENCIL8:b===ga&&(j=i.DEPTH24_STENCIL8,Tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Wi||b===vr?j=i.DEPTH_COMPONENT24:b===Ti?j=i.DEPTH_COMPONENT32F:b===ga&&(j=i.DEPTH_COMPONENT16),j}function C(L,b){return I(L)===!0||L.isFramebufferTexture&&L.minFilter!==mn&&L.minFilter!==wn?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function G(L){let b=new WeakRef(L);n.get(L).__ref=b,g.add(b),w.register(L,b,b)}function O(L){let b=n.get(L).__ref;b!==void 0&&(g.delete(b),w.unregister(b))}function z(L){k(L.target)}function X(L){K(L.target)}function k(L){L.removeEventListener("dispose",z),O(L),me(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&f.delete(L)}function K(L){L.removeEventListener("dispose",X),O(L),be(L)}function Z(){for(let L of g){let b=L.deref();b!==void 0&&(b.isRenderTarget===!0?K(b):k(b))}g.clear(),f.clear()}function me(L){let b=n.get(L);if(b.__webglInit===void 0)return;let j=L.source,ye=v.get(j);if(ye){let ve=ye[b.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&ie(L),Object.keys(ye).length===0&&v.delete(j)}n.remove(L)}function ie(L){let b=n.get(L);i.deleteTexture(b.__webglTexture);let j=L.source,ye=v.get(j);delete ye[b.__cacheKey],a.memory.textures--}function be(L){let b=n.get(L);b.__depthDisposeCallback&&b.__depthDisposeCallback();let j=L.depthTexture;if(j&&j.renderTarget===L&&k(j),L.isWebGLCubeRenderTarget)for(let ve=0;ve<6;ve++){if(Array.isArray(b.__webglFramebuffer[ve]))for(let Fe=0;Fe<b.__webglFramebuffer[ve].length;Fe++)i.deleteFramebuffer(b.__webglFramebuffer[ve][Fe]);else i.deleteFramebuffer(b.__webglFramebuffer[ve]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ve])}else{if(Array.isArray(b.__webglFramebuffer))for(let ve=0;ve<b.__webglFramebuffer.length;ve++)i.deleteFramebuffer(b.__webglFramebuffer[ve]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ve=0;ve<b.__webglColorRenderbuffer.length;ve++)b.__webglColorRenderbuffer[ve]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ve]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ye=L.textures;for(let ve=0,Fe=ye.length;ve<Fe;ve++){let He=n.get(ye[ve]);He.__webglTexture&&(i.deleteTexture(He.__webglTexture),a.memory.textures--),n.remove(ye[ve])}n.remove(L)}let de=0;function _e(){de=0}function We(){return de}function Be(L){de=L}function rt(){let L=de;return L>=s.maxTextures&&Tt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),de+=1,L}function he(L){let b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.mipmapsAutoUpdate),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function Me(L,b){let j=n.get(L);if(L.isVideoTexture&&De(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&j.__version!==L.version){let ye=L.image;if(ye===null)Tt("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)Tt("WebGLRenderer: Texture marked for update but image is incomplete");else{ke(j,L,b);return}}else L.isExternalTexture&&(j.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+b)}function se(L,b){let j=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){ke(j,L,b);return}else L.isExternalTexture&&(j.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+b)}function Qe(L,b){let j=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){ke(j,L,b);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+b)}function Pe(L,b){let j=n.get(L);if(L.version>0&&j.__version!==L.version){Je(j,L,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+b)}let tt={[Zl]:i.REPEAT,[Ii]:i.CLAMP_TO_EDGE,[Jl]:i.MIRRORED_REPEAT},gt={[mn]:i.NEAREST,[Pc]:i.NEAREST_MIPMAP_NEAREST,[Qh]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[Yp]:i.LINEAR_MIPMAP_NEAREST,[ws]:i.LINEAR_MIPMAP_LINEAR},Xe={[Kp]:i.NEVER,[cd]:i.ALWAYS,[Qp]:i.LESS,[od]:i.LEQUAL,[em]:i.EQUAL,[ld]:i.GEQUAL,[tm]:i.GREATER,[nm]:i.NOTEQUAL};function bt(L,b){let j=b.magFilter,ye=b.minFilter;if(b.type===Ti&&b.format!==ts&&b.format!==os&&e.has("OES_texture_float_linear")===!1&&((j!==mn||ye!==mn&&ye!==Pc)&&es("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=mn,ye=ye!==mn&&ye!==wn&&b.mipmaps.length>0?Pc:mn),i.texParameteri(L,i.TEXTURE_WRAP_S,tt[b.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,tt[b.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,tt[b.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,gt[j]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,gt[ye]),b.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Xe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===mn||b.minFilter!==Qh&&b.minFilter!==ws||b.type===Ti&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let ve=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,ve.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function xt(L,b){let j=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",z),G(b));let ye=b.source,ve=v.get(ye);ve===void 0&&(ve={},v.set(ye,ve));let Fe=he(b);if(Fe!==L.__cacheKey){ve[Fe]===void 0&&(ve[Fe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),ve[Fe].usedTimes++;let He=ve[L.__cacheKey];He!==void 0&&(ve[L.__cacheKey].usedTimes--,He.usedTimes===0&&ie(b)),L.__cacheKey=Fe,L.__webglTexture=ve[Fe].texture}return j}function Se(L,b,j){return Math.floor(Math.floor(L/j)/b)}function Le(L,b,j,ye){let Fe=L.updateRanges;if(Fe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,j,ye,b.data);else{Fe.sort((at,_)=>at.start-_.start);let He=0;for(let at=1;at<Fe.length;at++){let _=Fe[He],U=Fe[at],N=_.start+_.count,q=Se(U.start,b.width,4),fe=Se(_.start,b.width,4);U.start<=N+1&&q===fe&&Se(U.start+U.count-1,b.width,4)===q?_.count=Math.max(_.count,U.start+U.count-_.start):(++He,Fe[He]=U)}Fe.length=He+1;let xe=t.getParameter(i.UNPACK_ROW_LENGTH),we=t.getParameter(i.UNPACK_SKIP_PIXELS),$e=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let at=0,_=Fe.length;at<_;at++){let U=Fe[at],N=Math.floor(U.start/4),q=Math.ceil(U.count/4),fe=N%b.width,te=Math.floor(N/b.width),Ee=q,pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,te),t.texSubImage2D(i.TEXTURE_2D,0,fe,te,Ee,pe,j,ye,b.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,xe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,we),t.pixelStorei(i.UNPACK_SKIP_ROWS,$e)}}function ke(L,b,j){let ye=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ye=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ye=i.TEXTURE_3D);let ve=xt(L,b),Fe=b.source;t.bindTexture(ye,L.__webglTexture,i.TEXTURE0+j);let He=n.get(Fe);if(Fe.version!==He.__version||ve===!0){if(t.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let pe=Xt.getPrimaries(Xt.workingColorSpace),Oe=b.colorSpace===li?null:Xt.getPrimaries(b.colorSpace),Ce=b.colorSpace===li||pe===Oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let we=T(b.image,!1,s.maxTextureSize);we=ee(b,we);let $e=r.convert(b.format,b.colorSpace),at=r.convert(b.type),_=P(b.internalFormat,$e,at,b.normalized,b.colorSpace,b.isVideoTexture);bt(ye,b);let U,N=b.mipmaps,q=b.isVideoTexture!==!0,fe=He.__version===void 0||ve===!0,te=Fe.dataReady,Ee=C(b,we);if(b.isDepthTexture)_=p(b.format===os,b.type),fe&&(q?t.texStorage2D(i.TEXTURE_2D,1,_,we.width,we.height):t.texImage2D(i.TEXTURE_2D,0,_,we.width,we.height,0,$e,at,null));else if(b.isDataTexture)if(N.length>0){q&&fe&&t.texStorage2D(i.TEXTURE_2D,Ee,_,N[0].width,N[0].height);for(let pe=0,Oe=N.length;pe<Oe;pe++)U=N[pe],q?te&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,U.width,U.height,$e,at,U.data):t.texImage2D(i.TEXTURE_2D,pe,_,U.width,U.height,0,$e,at,U.data);b.generateMipmaps=!1}else q?(fe&&t.texStorage2D(i.TEXTURE_2D,Ee,_,we.width,we.height),te&&Le(b,we,$e,at)):t.texImage2D(i.TEXTURE_2D,0,_,we.width,we.height,0,$e,at,we.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){q&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,_,N[0].width,N[0].height,we.depth);for(let pe=0,Oe=N.length;pe<Oe;pe++)if(U=N[pe],b.format!==Xi)if($e!==null)if(q){if(te)if(b.layerUpdates.size>0){let Ce=gd(U.width,U.height,b.format,b.type);for(let ze of b.layerUpdates){let yt=U.data.subarray(ze*Ce/U.data.BYTES_PER_ELEMENT,(ze+1)*Ce/U.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,ze,U.width,U.height,1,$e,yt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,U.width,U.height,we.depth,$e,U.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,_,U.width,U.height,we.depth,0,U.data,0,0);else Tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?te&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,U.width,U.height,we.depth,$e,at,U.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,_,U.width,U.height,we.depth,0,$e,at,U.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{q&&fe&&t.texStorage2D(i.TEXTURE_2D,Ee,_,N[0].width,N[0].height);for(let pe=0,Oe=N.length;pe<Oe;pe++)U=N[pe],b.format!==Xi?$e!==null?q?te&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,U.width,U.height,$e,U.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,_,U.width,U.height,0,U.data):Tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?te&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,U.width,U.height,$e,at,U.data):t.texImage2D(i.TEXTURE_2D,pe,_,U.width,U.height,0,$e,at,U.data)}else if(b.isDataArrayTexture)if(q){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,_,we.width,we.height,we.depth),te)if(b.layerUpdates.size>0){let pe=gd(we.width,we.height,b.format,b.type);for(let Oe of b.layerUpdates){let Ce=we.data.subarray(Oe*pe/we.data.BYTES_PER_ELEMENT,(Oe+1)*pe/we.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Oe,we.width,we.height,1,$e,at,Ce)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,$e,at,we.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,_,we.width,we.height,we.depth,0,$e,at,we.data);else if(b.isData3DTexture)q?(fe&&t.texStorage3D(i.TEXTURE_3D,Ee,_,we.width,we.height,we.depth),te&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,$e,at,we.data)):t.texImage3D(i.TEXTURE_3D,0,_,we.width,we.height,we.depth,0,$e,at,we.data);else if(b.isFramebufferTexture){if(fe)if(q)t.texStorage2D(i.TEXTURE_2D,Ee,_,we.width,we.height);else{let pe=we.width,Oe=we.height;for(let Ce=0;Ce<Ee;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,_,pe,Oe,0,$e,at,null),pe>>=1,Oe>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let pe=i.canvas;if(pe.getAttribute("content")!=="drawable"&&pe.setAttribute("content","drawable"),we.hasAttribute("drawable")||we.setAttribute("drawable",""),we.parentNode!==pe){pe.appendChild(we),f.add(b),pe.onpaint=yt=>{let Ot=yt.changedElements;for(let cn of f)Ot.includes(cn.image)&&(cn.needsUpdate=!0)},pe.requestPaint();return}let Oe;try{Oe=pe.getElementImageDefaultSize(we)}catch(yt){if(yt.name!=="InvalidStateError")throw yt;pe.requestPaint();return}let Ce=Math.ceil(Oe.width),ze=Math.ceil(Oe.height);if(Ce===0||ze===0)return;(fe||L.__width!==Ce||L.__height!==ze)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ce,ze,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Ce,L.__height=ze),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,we,{width:Ce,height:ze}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(N.length>0){if(q&&fe){let pe=Ae(N[0]);t.texStorage2D(i.TEXTURE_2D,Ee,_,pe.width,pe.height)}for(let pe=0,Oe=N.length;pe<Oe;pe++)U=N[pe],q?te&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,$e,at,U):t.texImage2D(i.TEXTURE_2D,pe,_,$e,at,U);b.generateMipmaps=!1}else if(q){if(fe){let pe=Ae(we);t.texStorage2D(i.TEXTURE_2D,Ee,_,pe.width,pe.height)}te&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,$e,at,we)}else t.texImage2D(i.TEXTURE_2D,0,_,$e,at,we);I(b)&&b.mipmapsAutoUpdate===!0&&A(ye),He.__version=Fe.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function Je(L,b,j){if(b.image.length!==6)return;let ye=xt(L,b),ve=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+j);let Fe=n.get(ve);if(ve.version!==Fe.__version||ye===!0){t.activeTexture(i.TEXTURE0+j);let He=Xt.getPrimaries(Xt.workingColorSpace),xe=b.colorSpace===li?null:Xt.getPrimaries(b.colorSpace),we=b.colorSpace===li||He===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let $e=b.isCompressedTexture||b.image[0].isCompressedTexture,at=b.image[0]&&b.image[0].isDataTexture,_=[];for(let ze=0;ze<6;ze++)!$e&&!at?_[ze]=T(b.image[ze],!0,s.maxCubemapSize):_[ze]=at?b.image[ze].image:b.image[ze],_[ze]=ee(b,_[ze]);let U=_[0],N=r.convert(b.format,b.colorSpace),q=r.convert(b.type),fe=P(b.internalFormat,N,q,b.normalized,b.colorSpace),te=b.isVideoTexture!==!0,Ee=Fe.__version===void 0||ye===!0,pe=ve.dataReady,Oe=C(b,U);bt(i.TEXTURE_CUBE_MAP,b);let Ce;if(b.isDepthTexture){if(fe=p(b.format===os,b.type),Ee)if(te)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,fe,U.width,U.height);else for(let ze=0;ze<6;ze++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,fe,U.width,U.height,0,N,q,null)}else if($e){te&&Ee&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,fe,U.width,U.height);for(let ze=0;ze<6;ze++){Ce=_[ze].mipmaps;for(let yt=0;yt<Ce.length;yt++){let Ot=Ce[yt];b.format!==Xi?N!==null?te?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,yt,0,0,Ot.width,Ot.height,N,Ot.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,yt,fe,Ot.width,Ot.height,0,Ot.data):Tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,yt,0,0,Ot.width,Ot.height,N,q,Ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,yt,fe,Ot.width,Ot.height,0,N,q,Ot.data)}}}else{if(Ce=b.mipmaps,te&&Ee){Ce.length>0&&Oe++;let ze=Ae(_[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,fe,ze.width,ze.height)}for(let ze=0;ze<6;ze++)if(at){te?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,_[ze].width,_[ze].height,N,q,_[ze].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,fe,_[ze].width,_[ze].height,0,N,q,_[ze].data);for(let yt=0;yt<Ce.length;yt++){let cn=Ce[yt].image[ze].image;te?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,yt+1,0,0,cn.width,cn.height,N,q,cn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,yt+1,fe,cn.width,cn.height,0,N,q,cn.data)}}else{te?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,N,q,_[ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,fe,N,q,_[ze]);for(let yt=0;yt<Ce.length;yt++){let Ot=Ce[yt];te?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,yt+1,0,0,N,q,Ot.image[ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,yt+1,fe,N,q,Ot.image[ze])}}}I(b)&&b.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),Fe.__version=ve.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function Ve(L,b,j,ye,ve,Fe){let He=r.convert(j.format,j.colorSpace),xe=r.convert(j.type),we=P(j.internalFormat,He,xe,j.normalized,j.colorSpace),$e=n.get(b),at=n.get(j);if(at.__renderTarget=b,!$e.__hasExternalTextures){let _=Math.max(1,b.width>>Fe),U=Math.max(1,b.height>>Fe);ve===i.TEXTURE_3D||ve===i.TEXTURE_2D_ARRAY?t.texImage3D(ve,Fe,we,_,U,b.depth,0,He,xe,null):t.texImage2D(ve,Fe,we,_,U,0,He,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),J(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,ve,at.__webglTexture,0,$(b)):(ve===i.TEXTURE_2D||ve>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ye,ve,at.__webglTexture,Fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(L,b,j){if(i.bindRenderbuffer(i.RENDERBUFFER,L),b.depthBuffer){let ye=b.depthTexture,ve=ye&&ye.isDepthTexture?ye.type:null,Fe=p(b.stencilBuffer,ve),He=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;J(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$(b),Fe,b.width,b.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,$(b),Fe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Fe,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,He,i.RENDERBUFFER,L)}else{let ye=b.textures;for(let ve=0;ve<ye.length;ve++){let Fe=ye[ve],He=r.convert(Fe.format,Fe.colorSpace),xe=r.convert(Fe.type),we=P(Fe.internalFormat,He,xe,Fe.normalized,Fe.colorSpace);J(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$(b),we,b.width,b.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,$(b),we,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,we,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function je(L,b,j){let ye=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ve=n.get(b.depthTexture);ve.__renderTarget=b;let Fe=ye?b.depthTexture.image[0]:b.depthTexture.image;(!ve.__webglTexture||Fe.width!==b.width||Fe.height!==b.height)&&(Fe.width=b.width,Fe.height=b.height,b.depthTexture.needsUpdate=!0),ye?Pe(b.depthTexture,0):Me(b.depthTexture,0);let He=ve.__webglTexture,xe=$(b),we=ye?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,$e=b.depthTexture.format===os?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===ts)J(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$e,we,He,0,xe):i.framebufferTexture2D(i.FRAMEBUFFER,$e,we,He,0);else if(b.depthTexture.format===os)J(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$e,we,He,0,xe):i.framebufferTexture2D(i.FRAMEBUFFER,$e,we,He,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ct(L){let b=n.get(L),j=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){let ye=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ye){let ve=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ye.removeEventListener("dispose",ve)};ye.addEventListener("dispose",ve),b.__depthDisposeCallback=ve}b.__boundDepthTexture=ye}if(L.depthTexture&&!b.__autoAllocateDepthBuffer)if(j)for(let ye=0;ye<6;ye++)je(b.__webglFramebuffer[ye],L,ye);else L.texture.mipmaps.length>0?je(b.__webglFramebuffer[0],L,0):je(b.__webglFramebuffer,L,0);else if(j){b.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ye]),b.__webglDepthbuffer[ye]===void 0)b.__webglDepthbuffer[ye]=i.createRenderbuffer(),ut(b.__webglDepthbuffer[ye],L,!1);else{let ve=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=b.__webglDepthbuffer[ye];i.bindRenderbuffer(i.RENDERBUFFER,Fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,Fe)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ut(b.__webglDepthbuffer,L,!1);else{let ve=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,Fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function At(L,b,j){let ye=n.get(L);b!==void 0&&Ve(ye.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&Ct(L)}function V(L){let b=L.texture,j=n.get(L),ye=n.get(b);L.addEventListener("dispose",X),G(L);let ve=L.textures,Fe=L.isWebGLCubeRenderTarget===!0,He=ve.length>1;if(He||(ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture()),ye.__version=b.version,a.memory.textures++),Fe){j.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(b.mipmaps.length>0){j.__webglFramebuffer[xe]=[];for(let we=0;we<b.mipmaps.length;we++)j.__webglFramebuffer[xe][we]=i.createFramebuffer()}else j.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(b.mipmaps.length>0){j.__webglFramebuffer=[];for(let xe=0;xe<b.mipmaps.length;xe++)j.__webglFramebuffer[xe]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(He)for(let xe=0,we=ve.length;xe<we;xe++){let $e=n.get(ve[xe]);$e.__webglTexture===void 0&&($e.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&J(L)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let xe=0;xe<ve.length;xe++){let we=ve[xe];j.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[xe]);let $e=r.convert(we.format,we.colorSpace),at=r.convert(we.type),_=P(we.internalFormat,$e,at,we.normalized,we.colorSpace,L.isXRRenderTarget===!0),U=$(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,U,_,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,j.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(j.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Fe){t.bindTexture(i.TEXTURE_CUBE_MAP,ye.__webglTexture),bt(i.TEXTURE_CUBE_MAP,b);for(let xe=0;xe<6;xe++)if(b.mipmaps.length>0)for(let we=0;we<b.mipmaps.length;we++)Ve(j.__webglFramebuffer[xe][we],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,we);else Ve(j.__webglFramebuffer[xe],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);I(b)?A(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(He){for(let xe=0,we=ve.length;xe<we;xe++){let $e=ve[xe],at=n.get($e),_=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(_=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_,at.__webglTexture),bt(_,$e),Ve(j.__webglFramebuffer,L,$e,i.COLOR_ATTACHMENT0+xe,_,0),I($e)&&A(_)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(xe=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,ye.__webglTexture),bt(xe,b),b.mipmaps.length>0)for(let we=0;we<b.mipmaps.length;we++)Ve(j.__webglFramebuffer[we],L,b,i.COLOR_ATTACHMENT0,xe,we);else Ve(j.__webglFramebuffer,L,b,i.COLOR_ATTACHMENT0,xe,0);I(b)?A(xe):b.mipmaps.length>0&&i.texParameteri(xe,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Ct(L)}function M(L){let b=L.textures;for(let j=0,ye=b.length;j<ye;j++){let ve=b[j];if(I(ve)&&ve.mipmapsAutoUpdate===!0){let Fe=F(L),He=n.get(ve).__webglTexture;t.bindTexture(Fe,He),A(Fe),t.unbindTexture()}}}let S=[];function H(L){if(L.samples>0){if(J(L)===!1){let b=L.textures,j=L.width,ye=L.height,ve=i.COLOR_BUFFER_BIT,Fe=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,He=n.get(L),xe=b.length>1;if(xe)for(let $e=0;$e<b.length;$e++)t.bindFramebuffer(i.FRAMEBUFFER,He.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,He.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,He.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,He.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let $e=0;$e<b.length;$e++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ve|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ve|=i.STENCIL_BUFFER_BIT)),xe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,He.__webglColorRenderbuffer[$e]);let at=n.get(b[$e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,at,0)}i.blitFramebuffer(0,0,j,ye,0,0,j,ye,ve,i.NEAREST),l===!0&&(S.length=0,S.push(i.COLOR_ATTACHMENT0+$e),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&S.push(Fe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,S))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let $e=0;$e<b.length;$e++){t.bindFramebuffer(i.FRAMEBUFFER,He.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$e,i.RENDERBUFFER,He.__webglColorRenderbuffer[$e]);let at=n.get(b[$e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,He.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$e,i.TEXTURE_2D,at,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,He.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let b=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function $(L){return Math.min(s.maxSamples,L.samples)}function J(L){let b=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function De(L){let b=a.render.frame;h.get(L)!==b&&(h.set(L,b),L.update())}function ee(L,b){let j=L.colorSpace,ye=L.format,ve=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||j!==rr&&j!==li&&(Xt.getTransfer(j)===jt?(ye!==Xi||ve!==Zn)&&Tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):wt("WebGLTextures: Unsupported texture color space:",j)),b}function Ae(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=rt,this.resetTextureUnits=_e,this.getTextureUnits=We,this.setTextureUnits=Be,this.setTexture2D=Me,this.setTexture2DArray=se,this.setTexture3D=Qe,this.setTextureCube=Pe,this.rebindTextures=At,this.setupRenderTarget=V,this.updateRenderTargetMipmap=M,this.updateMultisampleRenderTarget=H,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=Ve,this.useMultisampledRTT=J,this.dispose=Z}function qb(i,e){function t(n,s=li){let r,a=Xt.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===Lc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===id)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ed)return i.BYTE;if(n===td)return i.SHORT;if(n===ga)return i.UNSIGNED_SHORT;if(n===Ic)return i.INT;if(n===Wi)return i.UNSIGNED_INT;if(n===Ti)return i.FLOAT;if(n===_n)return i.HALF_FLOAT;if(n===sd)return i.ALPHA;if(n===rd)return i.RGB;if(n===Xi)return i.RGBA;if(n===ts)return i.DEPTH_COMPONENT;if(n===os)return i.DEPTH_STENCIL;if(n===Nc)return i.RED;if(n===Uc)return i.RED_INTEGER;if(n===ls)return i.RG;if(n===Fc)return i.RG_INTEGER;if(n===Oc)return i.RGBA_INTEGER;if(n===Co||n===Ro||n===Po||n===Io)if(a===jt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bc||n===kc||n===zc||n===Gc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vc||n===Hc||n===Wc||n===Xc||n===qc||n===Lo||n===$c)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vc||n===Hc)return a===jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wc)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xc)return r.COMPRESSED_R11_EAC;if(n===qc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Lo)return r.COMPRESSED_RG11_EAC;if(n===$c)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yc||n===Zc||n===Jc||n===jc||n===Kc||n===Qc||n===eu||n===tu||n===nu||n===iu||n===su||n===ru||n===au||n===ou)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yc)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zc)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jc)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jc)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kc)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qc)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===eu)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tu)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nu)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===iu)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===su)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ru)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===au)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ou)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lu||n===cu||n===uu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===lu)return a===jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hu||n===du||n===Do||n===fu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===hu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===du)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Do)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var $b=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Id=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new lo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ft({vertexShader:$b,fragmentShader:Yb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Vt(new ks(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ld=class extends ns{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,v=null,g=null,w=typeof XRWebGLBinding<"u",m=new Id,x={},T=t.getContextAttributes(),I=null,A=null,F=[],P=[],p=new Ne,C=null,G=null,O=new ti;O.viewport=new $t;let z=new ti;z.viewport=new $t;let X=[O,z],k=new Cc,K=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(he){let Me=F[he];return Me===void 0&&(Me=new na,F[he]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(he){let Me=F[he];return Me===void 0&&(Me=new na,F[he]=Me),Me.getGripSpace()},this.getHand=function(he){let Me=F[he];return Me===void 0&&(Me=new na,F[he]=Me),Me.getHandSpace()};function me(he){let Me=P.indexOf(he.inputSource);if(Me===-1)return;let se=F[Me];se!==void 0&&(se.update(he.inputSource,he.frame,c||a),se.dispatchEvent({type:he.type,data:he.inputSource}))}function ie(){s.removeEventListener("select",me),s.removeEventListener("selectstart",me),s.removeEventListener("selectend",me),s.removeEventListener("squeeze",me),s.removeEventListener("squeezestart",me),s.removeEventListener("squeezeend",me),s.removeEventListener("end",ie),s.removeEventListener("inputsourceschange",be);for(let he=0;he<F.length;he++){let Me=P[he];Me!==null&&(P[he]=null,F[he].disconnect(Me))}K=null,Z=null,m.reset();for(let he in x)delete x[he];if(e.setRenderTarget(I),v=null,d=null,f=null,s=null,A=null,rt.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(p.width,p.height,!1),G!==null){let he=G.camera;he.fov=G.fov,he.zoom=G.zoom,he.updateProjectionMatrix(),G=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(he){r=he,n.isPresenting===!0&&Tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(he){o=he,n.isPresenting===!0&&Tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(he){c=he},this.getBaseLayer=function(){return d!==null?d:v},this.getBinding=function(){return f===null&&w&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(he){if(s=he,s!==null){if(I=e.getRenderTarget(),s.addEventListener("select",me),s.addEventListener("selectstart",me),s.addEventListener("selectend",me),s.addEventListener("squeeze",me),s.addEventListener("squeezestart",me),s.addEventListener("squeezeend",me),s.addEventListener("end",ie),s.addEventListener("inputsourceschange",be),T.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(p),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,Qe=null,Pe=null;T.depth&&(Pe=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=T.stencil?os:ts,Qe=T.stencil?vr:Wi);let tt={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(tt),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),A=new yn(d.textureWidth,d.textureHeight,{format:Xi,type:Zn,depthTexture:new bs(d.textureWidth,d.textureHeight,Qe,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let se={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};v=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),A=new yn(v.framebufferWidth,v.framebufferHeight,{format:Xi,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),rt.setContext(s),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function be(he){for(let Me=0;Me<he.removed.length;Me++){let se=he.removed[Me],Qe=P.indexOf(se);Qe>=0&&(P[Qe]=null,F[Qe].disconnect(se))}for(let Me=0;Me<he.added.length;Me++){let se=he.added[Me],Qe=P.indexOf(se);if(Qe===-1){for(let tt=0;tt<F.length;tt++)if(tt>=P.length){P.push(se),Qe=tt;break}else if(P[tt]===null){P[tt]=se,Qe=tt;break}if(Qe===-1)break}let Pe=F[Qe];Pe&&Pe.connect(se)}}function de(he,Me){Me===null?he.matrixWorld.copy(he.matrix):he.matrixWorld.multiplyMatrices(Me.matrixWorld,he.matrix),he.matrixWorldInverse.copy(he.matrixWorld).invert()}this.updateCamera=function(he){if(s===null)return;let Me=he.near,se=he.far;m.texture!==null&&(m.depthNear>0&&(Me=m.depthNear),m.depthFar>0&&(se=m.depthFar)),k.near=z.near=O.near=Me,k.far=z.far=O.far=se,(K!==k.near||Z!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),K=k.near,Z=k.far),k.layers.mask=he.layers.mask|6,O.layers.mask=k.layers.mask&-5,z.layers.mask=k.layers.mask&-3;let Qe=he.parent,Pe=k.cameras;de(k,Qe);for(let tt=0;tt<Pe.length;tt++)de(Pe[tt],Qe);k.projectionMatrix.copy(O.projectionMatrix),k.projectionMatrixInverse.copy(O.projectionMatrixInverse),G===null&&he.isPerspectiveCamera&&(G={camera:he,fov:he.fov,zoom:he.zoom}),_e(he,k,Qe)};function _e(he,Me,se){se===null?he.matrix.copy(Me.matrixWorld):(he.matrix.copy(se.matrixWorld),he.matrix.invert(),he.matrix.multiply(Me.matrixWorld)),he.matrix.decompose(he.position,he.quaternion,he.scale),he.updateMatrixWorld(!0),he.projectionMatrix.copy(Me.projectionMatrix),he.projectionMatrixInverse.copy(Me.projectionMatrixInverse),he.isPerspectiveCamera&&(he.fov=Kl*2*Math.atan(1/he.projectionMatrix.elements[5]),he.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&v===null))return l},this.setFoveation=function(he){l=he,d!==null&&(d.fixedFoveation=he),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=he)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(he){return x[he]};let We=null;function Be(he,Me){if(h=Me.getViewerPose(c||a),g=Me,h!==null){let se=h.views;v!==null&&(e.setRenderTargetFramebuffer(A,v.framebuffer),e.setRenderTarget(A));let Qe=!1;se.length!==k.cameras.length&&(k.cameras.length=0,Qe=!0);for(let Xe=0;Xe<se.length;Xe++){let bt=se[Xe],xt=null;if(v!==null)xt=v.getViewport(bt);else{let Le=f.getViewSubImage(d,bt);xt=Le.viewport,Xe===0&&(e.setRenderTargetTextures(A,Le.colorTexture,Le.depthStencilTexture),e.setRenderTarget(A))}let Se=X[Xe];Se===void 0&&(Se=new ti,Se.layers.enable(Xe),Se.viewport=new $t,X[Xe]=Se),Se.matrix.fromArray(bt.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(bt.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(xt.x,xt.y,xt.width,xt.height),Xe===0&&(k.matrix.copy(Se.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Qe===!0&&k.cameras.push(Se)}let Pe=s.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){f=n.getBinding();let Xe=f.getDepthInformation(se[0]);Xe&&Xe.isValid&&Xe.texture&&m.init(Xe,s.renderState)}if(Pe&&Pe.includes("camera-access")&&w){e.state.unbindTexture(),f=n.getBinding();for(let Xe=0;Xe<se.length;Xe++){let bt=se[Xe].camera;if(bt){let xt=x[bt];xt||(xt=new lo,x[bt]=xt);let Se=f.getCameraImage(bt);xt.sourceTexture=Se}}}}for(let se=0;se<F.length;se++){let Qe=P[se],Pe=F[se];Qe!==null&&Pe!==void 0&&Pe.update(Qe,Me,c||a)}We&&We(he,Me),Me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Me}),g=null}let rt=new Bm;rt.setAnimationLoop(Be),this.setAnimationLoop=function(he){We=he},this.dispose=function(){}}},Zb=new Yt,Ym=new Rt;Ym.set(-1,0,0,0,1,0,0,0,1);function Jb(i,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,fd(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,T,I,A){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),f(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),d(m,x),x.isMeshPhysicalMaterial&&v(m,x,A)):x.isMeshMatcapMaterial?(r(m,x),g(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),w(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?l(m,x,T,I):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Bn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Bn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let T=e.get(x),I=T.envMap,A=T.envMapRotation;I&&(m.envMap.value=I,m.envMapRotation.value.setFromMatrix4(Zb.makeRotationFromEuler(A)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ym),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,T,I){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*T,m.scale.value=I*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function f(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function d(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function v(m,x,T){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Bn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,x){x.matcap&&(m.matcap.value=x.matcap)}function w(m,x){let T=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jb(i,e,t,n){let s={},r={};function a(T,I){let A=I.program;n.uniformBlockBinding(T,A,s[T.id])}function o(T,I){let A=s[T.id];A===void 0&&(g(T),A=l(T),s[T.id]=A,T.addEventListener("dispose",m));let F=I.program;n.updateUBOMapping(T,F);let P=e.render.frame;r[T.id]!==P&&(c(T),r[T.id]=P)}function l(T){let I=i.createBuffer(),A=T.__size,F=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,A,F),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function c(T){let I=s[T.id],A=T.uniforms,F=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let P=0,p=A.length;P<p;P++){let C=A[P];if(Array.isArray(C))for(let G=0,O=C.length;G<O;G++)h(C[G],P,G,F);else h(C,P,0,F)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(T,I,A,F){if(d(T,I,A,F)===!0){let P=T.__offset,p=T.value;if(Array.isArray(p)){let C=0;for(let G=0;G<p.length;G++){let O=p[G],z=w(O,!0);f(O,T.__data,C),C+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,P,T.__data)}}function f(T,I,A){typeof T=="number"||typeof T=="boolean"?I[A]=T:T.isMatrix3?(I[A]=T.elements[0],I[A+1]=T.elements[1],I[A+2]=T.elements[2],I[A+3]=0,I[A+4]=T.elements[3],I[A+5]=T.elements[4],I[A+6]=T.elements[5],I[A+7]=0,I[A+8]=T.elements[6],I[A+9]=T.elements[7],I[A+10]=T.elements[8],I[A+11]=0):ArrayBuffer.isView(T)?I.set(T.subarray(0,I.length-A),A):T.toArray(I,A)}function d(T,I,A,F){let P=T.value,p=I+"_"+A;if(Array.isArray(P)){F[p]===void 0&&(F[p]=[]);let C=F[p],G=!1;for(let O=0;O<P.length;O++)v(P[O],C,O)===!0&&(G=!0);return G}return v(P,F,p)}function v(T,I,A){if(I[A]===void 0)return typeof T=="number"||typeof T=="boolean"?I[A]=T:ArrayBuffer.isView(T)?I[A]=T.slice():I[A]=T.clone(),!0;{let F=I[A];if(typeof T=="number"||typeof T=="boolean"){if(F!==T)return I[A]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(F.equals(T)===!1)return F.copy(T),!0}}return!1}function g(T){let I=T.uniforms,A=0,F=16;for(let p=0,C=I.length;p<C;p++){let G=Array.isArray(I[p])?I[p]:[I[p]];for(let O=0,z=G.length;O<z;O++){let X=G[O],k=Array.isArray(X.value)?X.value:[X.value],K=Array.isArray(I[p])||Array.isArray(X.value),Z=A;for(let ie=0,be=k.length;ie<be;ie++){let de=k[ie],_e=w(de,K),We=A%F,Be=We%_e.boundary,rt=We+Be;A+=Be,rt!==0&&F-rt<_e.storage&&(A+=F-rt),ie===0&&(Z=A),A+=_e.storage}let me=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new me((A-Z)/Float32Array.BYTES_PER_ELEMENT),X.__offset=Z}}let P=A%F;return P>0&&(A+=F-P),T.__size=A,T.__cache={},this}function w(T,I){let A={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(A.boundary=4,A.storage=4):T.isVector2?(A.boundary=8,A.storage=8):T.isVector3||T.isColor?(A.boundary=16,A.storage=12):T.isVector4?(A.boundary=16,A.storage=16):T.isMatrix3?(A.boundary=16,A.storage=48):T.isMatrix4?(A.boundary=16,A.storage=64):T.isTexture?Tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(A.boundary=16,A.storage=T.byteLength):Tt("WebGLRenderer: Unsupported uniform value type.",T),I===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function m(T){let I=T.target;I.removeEventListener("dispose",m),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function x(){for(let T in s)i.deleteBuffer(s[T]);s={},r={}}return{bind:a,update:o,dispose:x}}var Kb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cs=null;function Qb(){return cs===null&&(cs=new lr(Kb,16,16,ls,_n),cs.name="DFG_LUT",cs.minFilter=wn,cs.magFilter=wn,cs.wrapS=Ii,cs.wrapT=Ii,cs.generateMipmaps=!1,cs.needsUpdate=!0),cs}var bu=class{constructor(e={}){let{canvas:t=im(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:v=Zn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let w=v,m=new Set([Oc,Fc,Uc]),x=new Set([Zn,Wi,ga,vr,Lc,Dc]),T=new Uint32Array(4),I=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},F=null,P=null,p=[],C=[],G=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=as,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,z=!1,X=null,k=null,K=null,Z=null;this._outputColorSpace=yi;let me=0,ie=0,be=null,de=-1,_e=null,We=new $t,Be=new $t,rt=null,he=new Mt(0),Me=0,se=t.width,Qe=t.height,Pe=1,tt=null,gt=null,Xe=new $t(0,0,se,Qe),bt=new $t(0,0,se,Qe),xt=!1,Se=new hr,Le=new ic,ke=!1,Je=!1,Ve=new Yt,ut=new B,je=new $t,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},At=!1;function V(){return be===null?Pe:1}let M=n;function S(R,Y){return t.getContext(R,Y)}let H,$,J,De,ee,Ae,L,b,j,ye,ve,Fe,He,xe,we,$e,at,_,U,N,q,fe,te;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Oe,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",ze,!1),M===null){let Y="webgl2";if(M=S(Y,R),M===null)throw S(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ee()}catch(R){throw t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),wt("WebGLRenderer: "+R.message),R}function Ee(){H=new u_(M),H.init(),q=new qb(M,H),$=new Qy(M,H,e,q),J=new Wb(M,H),$.reversedDepthBuffer&&d&&J.buffers.depth.setReversed(!0),k=M.createFramebuffer(),K=M.createFramebuffer(),Z=M.createFramebuffer(),De=new f_(M),ee=new Pb,Ae=new Xb(M,H,J,ee,$,q,De),L=new c_(O),b=new dv(M),fe=new jy(M,b),j=new h_(M,b,De,fe),ye=new m_(M,j,b,fe,De),_=new p_(M,$,Ae),we=new e_(ee),ve=new Rb(O,L,H,$,fe,we),Fe=new Jb(O,ee),He=new Lb,xe=new Bb(H),at=new Jy(O,L,J,ye,g,l),$e=new Hb(O,ye,$),te=new jb(M,De,$,J),U=new Ky(M,H,De),N=new d_(M,H,De),De.programs=ve.programs,O.capabilities=$,O.extensions=H,O.properties=ee,O.renderLists=He,O.shadowMap=$e,O.state=J,O.info=De}w!==Zn&&(G=new v_(w,t.width,t.height,o,s,r));let pe=new Ld(O,M);this.xr=pe,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let R=H.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=H.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Pe},this.setPixelRatio=function(R){R===void 0||R===Pe||(Pe=R,this.setSize(se,Qe,!1))},this.getSize=function(R){return R.set(se,Qe)},this.setSize=function(R,Y,ge=!0){if(pe.isPresenting){Tt("WebGLRenderer: Can't change size while VR device is presenting.");return}se=R,Qe=Y,t.width=Math.floor(R*Pe),t.height=Math.floor(Y*Pe),ge===!0&&(t.style.width=R+"px",t.style.height=Y+"px"),G!==null&&G.setSize(t.width,t.height),this.setViewport(0,0,R,Y)},this.getDrawingBufferSize=function(R){return R.set(se*Pe,Qe*Pe).floor()},this.setDrawingBufferSize=function(R,Y,ge){se=R,Qe=Y,Pe=ge,t.width=Math.floor(R*ge),t.height=Math.floor(Y*ge),G!==null&&G.setSize(t.width,t.height),this.setViewport(0,0,R,Y)},this.setEffects=function(R){if(w===Zn){wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let Y=0;Y<R.length;Y++)if(R[Y].isOutputPass===!0){Tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(We)},this.getViewport=function(R){return R.copy(Xe)},this.setViewport=function(R,Y,ge,ae){R.isVector4?Xe.set(R.x,R.y,R.z,R.w):Xe.set(R,Y,ge,ae),J.viewport(We.copy(Xe).multiplyScalar(V()).round())},this.getScissor=function(R){return R.copy(bt)},this.setScissor=function(R,Y,ge,ae){R.isVector4?bt.set(R.x,R.y,R.z,R.w):bt.set(R,Y,ge,ae),J.scissor(Be.copy(bt).multiplyScalar(V()).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(R){J.setScissorTest(xt=R)},this.setOpaqueSort=function(R){tt=R},this.setTransparentSort=function(R){gt=R},this.getClearColor=function(R){return R.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor(...arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha(...arguments)},this.clear=function(R=!0,Y=!0,ge=!0){let ae=0;if(R){let ce=!1;if(be!==null){let Ye=be.texture.format;ce=m.has(Ye)}if(ce){let Ye=be.texture.type,ct=x.has(Ye),Ze=at.getClearColor(),nt=at.getClearAlpha(),dt=Ze.r,_t=Ze.g,Pt=Ze.b;ct?(T[0]=dt,T[1]=_t,T[2]=Pt,T[3]=nt,M.clearBufferuiv(M.COLOR,0,T)):(I[0]=dt,I[1]=_t,I[2]=Pt,I[3]=nt,M.clearBufferiv(M.COLOR,0,I))}else ae|=M.COLOR_BUFFER_BIT}Y&&(ae|=M.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ge&&(ae|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae!==0&&M.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),X=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),G!==null&&G.dispose(),at.dispose(),He.dispose(),xe.dispose(),Ae.dispose(),ee.dispose(),L.dispose(),ye.dispose(),j.dispose(),fe.dispose(),te.dispose(),ve.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",hn),pe.removeEventListener("sessionend",$s),dn.stop()};function Oe(R){R.preventDefault(),Qa("WebGLRenderer: Context Lost."),z=!0}function Ce(){Qa("WebGLRenderer: Context Restored."),z=!1;let R=De.autoReset,Y=$e.enabled,ge=$e.autoUpdate,ae=$e.needsUpdate,ce=$e.type;Ee(),De.autoReset=R,$e.enabled=Y,$e.autoUpdate=ge,$e.needsUpdate=ae,$e.type=ce}function ze(R){wt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function yt(R){let Y=R.target;Y.removeEventListener("dispose",yt),Ot(Y)}function Ot(R){cn(R),ee.remove(R)}function cn(R){let Y=ee.get(R).programs;Y!==void 0&&(Y.forEach(function(ge){ve.releaseProgram(ge)}),(R.isShaderMaterial||R.isNodeMaterial)&&ve.releaseShaderCache(R))}this.renderBufferDirect=function(R,Y,ge,ae,ce,Ye){Y===null&&(Y=Ct);let ct=ce.isMesh&&ce.matrixWorld.determinantAffine()<0,Ze=Du(R,Y,ge,ae,ce);J.setMaterial(ae,ct);let nt=ge.index,dt=1;if(ae.wireframe===!0){if(nt=j.getWireframeAttribute(ge),nt===void 0)return;dt=2}let _t=ge.drawRange,Pt=ge.attributes.position,ft=_t.start*dt,It=(_t.start+_t.count)*dt;Ye!==null&&(ft=Math.max(ft,Ye.start*dt),It=Math.min(It,(Ye.start+Ye.count)*dt)),nt!==null?(ft=Math.max(ft,0),It=Math.min(It,nt.count)):Pt!=null&&(ft=Math.max(ft,0),It=Math.min(It,Pt.count));let nn=It-ft;if(nn<0||nn===1/0)return;fe.setup(ce,ae,Ze,ge,nt);let Jt,Kt=U;if(nt!==null&&(Jt=b.get(nt),Kt=N,Kt.setIndex(Jt)),ce.isMesh)ae.wireframe===!0?(J.setLineWidth(ae.wireframeLinewidth*V()),Kt.setMode(M.LINES)):Kt.setMode(M.TRIANGLES);else if(ce.isLine){let gn=ae.linewidth;gn===void 0&&(gn=1),J.setLineWidth(gn*V()),ce.isLineSegments?Kt.setMode(M.LINES):ce.isLineLoop?Kt.setMode(M.LINE_LOOP):Kt.setMode(M.LINE_STRIP)}else ce.isPoints?Kt.setMode(M.POINTS):ce.isSprite&&Kt.setMode(M.TRIANGLES);if(ce.isBatchedMesh)if(H.get("WEBGL_multi_draw"))Kt.renderMultiDraw(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount);else{let gn=ce._multiDrawStarts,lt=ce._multiDrawCounts,Dn=ce._multiDrawCount,Ht=nt?b.get(nt).bytesPerElement:1,xn=ee.get(ae).currentProgram.getUniforms();for(let fn=0;fn<Dn;fn++)xn.setValue(M,"_gl_DrawID",fn),Kt.render(gn[fn]/Ht,lt[fn])}else if(ce.isInstancedMesh)Kt.renderInstances(ft,nn,ce.count);else if(ge.isInstancedBufferGeometry){let gn=ge._maxInstanceCount!==void 0?ge._maxInstanceCount:1/0,lt=Math.min(ge.instanceCount,gn);Kt.renderInstances(ft,nn,lt)}else Kt.render(ft,nn)};function In(R,Y,ge,ae){X!==null&&R.isNodeMaterial&&X.setObject(ae,R),ke===!0&&we.setState(R,ge,!1),R.transparent===!0&&R.side===Tn&&R.forceSinglePass===!1?(R.side=Bn,R.needsUpdate=!0,$i(R,Y,ae),R.side=Hs,R.needsUpdate=!0,$i(R,Y,ae),R.side=Tn):$i(R,Y,ae)}this.compile=function(R,Y,ge=null){ge===null&&(ge=R),X!==null&&X.renderStart(R,Y,ge),P=xe.get(ge),P.init(Y),C.push(P),ge.traverseVisible(function(ce){ce.isLight&&ce.layers.test(Y.layers)&&(P.pushLight(ce),ce.castShadow&&P.pushShadow(ce))}),R!==ge&&R.traverseVisible(function(ce){ce.isLight&&ce.layers.test(Y.layers)&&(P.pushLight(ce),ce.castShadow&&P.pushShadow(ce))}),P.setupLights(),X!==null&&X.updateLights(P.state.lightsArray),Je=this.localClippingEnabled,ke=we.init(this.clippingPlanes,Je),ke===!0&&we.setGlobalState(this.clippingPlanes,Y),X!==null&&$e.render(P.state.shadowsArray,ge,Y);let ae=new Set;return R.traverse(function(ce){if(!(ce.isMesh||ce.isPoints||ce.isLine||ce.isSprite))return;let Ye=ce.material;if(Ye)if(Array.isArray(Ye))for(let ct=0;ct<Ye.length;ct++){let Ze=Ye[ct];In(Ze,ge,Y,ce),ae.add(Ze)}else In(Ye,ge,Y,ce),ae.add(Ye)}),P=C.pop(),X!==null&&X.renderEnd(),ae},this.compileAsync=function(R,Y,ge=null){let ae=this.compile(R,Y,ge);return new Promise(ce=>{function Ye(){if(ae.forEach(function(ct){let nt=ee.get(ct).currentProgram;(nt===void 0||nt.isReady())&&ae.delete(ct)}),ae.size===0){ce(R);return}setTimeout(Ye,10)}H.get("KHR_parallel_shader_compile")!==null?Ye():setTimeout(Ye,10)})};let an=null;function zt(R){an&&an(R)}function hn(){dn.stop()}function $s(){dn.start()}let dn=new Bm;dn.setAnimationLoop(zt),typeof self<"u"&&dn.setContext(self),this.setAnimationLoop=function(R){an=R,pe.setAnimationLoop(R),R===null?dn.stop():dn.start()},pe.addEventListener("sessionstart",hn),pe.addEventListener("sessionend",$s),this.render=function(R,Y){if(Y!==void 0&&Y.isCamera!==!0){wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;X!==null&&X.renderStart(R,Y);let ge=pe.enabled===!0&&pe.isPresenting===!0,ae=G!==null&&(be===null||ge)&&G.begin(O,be);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(Y),Y=pe.getCamera()),R.isScene===!0&&R.onBeforeRender(O,R,Y,be),P=xe.get(R,C.length),P.init(Y),P.state.textureUnits=Ae.getTextureUnits(),C.push(P),Ve.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?Le.setFromArrayCamera(Y):Se.setFromProjectionMatrix(Ve,Li,Y.reversedDepth),Je=this.localClippingEnabled,ke=we.init(this.clippingPlanes,Je),F=He.get(R,p.length),F.init(),p.push(F),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let ct=O.xr.getDepthSensingMesh();ct!==null&&zn(ct,Y,-1/0,O.sortObjects)}zn(R,Y,0,O.sortObjects),F.finish(),X!==null&&X.updateLights(P.state.lightsArray),O.sortObjects===!0&&F.sort(tt,gt),At=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,At&&at.addToRenderList(F,R),this.info.autoReset===!0&&this.info.reset(),ke===!0&&we.beginShadows();let ce=P.state.shadowsArray;if($e.render(ce,R,Y),ke===!0&&we.endShadows(),(ae&&G.hasRenderPass())===!1){let ct=F.opaque,Ze=F.transmissive;if(P.setupLights(),Y.isArrayCamera){let nt=Y.cameras;if(Ze.length>0)for(let dt=0,_t=nt.length;dt<_t;dt++){let Pt=nt[dt];Sr(ct,Ze,R,Pt)}At&&at.render(R);for(let dt=0,_t=nt.length;dt<_t;dt++){let Pt=nt[dt];hs(F,R,Pt,Pt.viewport)}}else Ze.length>0&&Sr(ct,Ze,R,Y),At&&at.render(R),hs(F,R,Y)}be!==null&&ie===0&&(Ae.updateMultisampleRenderTarget(be),Ae.updateRenderTargetMipmap(be)),ae&&G.end(O),R.isScene===!0&&R.onAfterRender(O,R,Y),fe.resetDefaultState(),de=-1,_e=null,C.pop(),C.length>0?(P=C[C.length-1],Ae.setTextureUnits(P.state.textureUnits),ke===!0&&we.setGlobalState(O.clippingPlanes,P.state.camera)):P=null,p.pop(),p.length>0?F=p[p.length-1]:F=null,X!==null&&X.renderEnd()};function zn(R,Y,ge,ae){if(R.visible===!1)return;if(R.layers.test(Y.layers)){if(R.isGroup)ge=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Y);else if(R.isLight)P.pushLight(R),R.castShadow&&P.pushShadow(R);else if(R.isSprite){let ct=Y.isArrayCamera?Le:Se;if(!R.frustumCulled||R.intersectsFrustum(ct)){ae&&je.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ve);let Ze=ye.update(R),nt=R.material;nt.visible&&F.push(R,Ze,nt,ge,je.z,null,Y)}}else if(R.isMesh||R.isLine||R.isPoints){let ct=Y.isArrayCamera?Le:Se;if(!R.frustumCulled||R.intersectsFrustum(ct)){let Ze=ye.update(R),nt=R.material;if(ae&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),je.copy(R.boundingSphere.center)):(Ze.boundingSphere===null&&Ze.computeBoundingSphere(),je.copy(Ze.boundingSphere.center)),je.applyMatrix4(R.matrixWorld).applyMatrix4(Ve)),Array.isArray(nt)){let dt=Ze.groups;for(let _t=0,Pt=dt.length;_t<Pt;_t++){let ft=dt[_t],It=nt[ft.materialIndex];It&&It.visible&&F.push(R,Ze,It,ge,je.z,ft,Y)}}else nt.visible&&F.push(R,Ze,nt,ge,je.z,null,Y)}}}let Ye=R.children;for(let ct=0,Ze=Ye.length;ct<Ze;ct++)zn(Ye[ct],Y,ge,ae)}function hs(R,Y,ge,ae){let{opaque:ce,transmissive:Ye,transparent:ct}=R;P.setupLightsView(ge),ke===!0&&we.setGlobalState(O.clippingPlanes,ge),ae&&J.viewport(We.copy(ae)),ce.length>0&&Ln(ce,Y,ge),Ye.length>0&&Ln(Ye,Y,ge),ct.length>0&&Ln(ct,Y,ge),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function Sr(R,Y,ge,ae){if((ge.isScene===!0?ge.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[ae.id]===void 0){let ft=H.has("EXT_color_buffer_half_float")||H.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[ae.id]=new yn(1,1,{generateMipmaps:!0,type:ft?_n:Zn,minFilter:ws,samples:Math.max(4,$.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xt.workingColorSpace})}let Ye=P.state.transmissionRenderTarget[ae.id],ct=ae.viewport||We;Ye.setSize(ct.z*O.transmissionResolutionScale,ct.w*O.transmissionResolutionScale);let Ze=O.getRenderTarget(),nt=O.getActiveCubeFace(),dt=O.getActiveMipmapLevel();O.setRenderTarget(Ye),O.getClearColor(he),Me=O.getClearAlpha(),Me<1&&O.setClearColor(16777215,.5),O.clear(),At&&at.render(ge);let _t=O.toneMapping;O.toneMapping=as;let Pt=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),P.setupLightsView(ae),ke===!0&&we.setGlobalState(O.clippingPlanes,ae),Ln(R,ge,ae),Ae.updateMultisampleRenderTarget(Ye),Ae.updateRenderTargetMipmap(Ye),H.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let It=0,nn=Y.length;It<nn;It++){let Jt=Y[It],{object:Kt,geometry:gn,material:lt,group:Dn}=Jt;if(lt.side===Tn&&Kt.layers.test(ae.layers)){let Ht=lt.side;lt.side=Bn,lt.needsUpdate=!0,st(Kt,ge,ae,gn,lt,Dn),lt.side=Ht,lt.needsUpdate=!0,ft=!0}}ft===!0&&(Ae.updateMultisampleRenderTarget(Ye),Ae.updateRenderTargetMipmap(Ye))}O.setRenderTarget(Ze,nt,dt),O.setClearColor(he,Me),Pt!==void 0&&(ae.viewport=Pt),O.toneMapping=_t}function Ln(R,Y,ge){let ae=Y.isScene===!0?Y.overrideMaterial:null;for(let ce=0,Ye=R.length;ce<Ye;ce++){let ct=R[ce],{object:Ze,geometry:nt,group:dt}=ct,_t=ct.material;_t.allowOverride===!0&&ae!==null&&(_t=ae),Ze.layers.test(ge.layers)&&st(Ze,Y,ge,nt,_t,dt)}}function st(R,Y,ge,ae,ce,Ye){X!==null&&ce.isNodeMaterial&&X.setObject(R,ce),R.onBeforeRender(O,Y,ge,ae,ce,Ye),R.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ce.onBeforeRender(O,Y,ge,ae,R,Ye),ce.transparent===!0&&ce.side===Tn&&ce.forceSinglePass===!1?(ce.side=Bn,ce.needsUpdate=!0,O.renderBufferDirect(ge,Y,ae,ce,R,Ye),ce.side=Hs,ce.needsUpdate=!0,O.renderBufferDirect(ge,Y,ae,ce,R,Ye),ce.side=Tn):O.renderBufferDirect(ge,Y,ae,ce,R,Ye),R.onAfterRender(O,Y,ge,ae,ce,Ye)}function Dt(R){let Y=0;for(let ge of R)ge.texture!==null&&Y++;return Y}function $i(R,Y,ge){Y.isScene!==!0&&(Y=Ct);let ae=ee.get(R),ce=P.state.lights,Ye=P.state.shadowsArray,ct=ce.state.version,Ze=ve.getParameters(R,ce.state,Ye,Y,ge,P.state.lightProbeGridArray),nt=ve.getProgramCacheKey(Ze),dt=ae.programs;ae.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?Y.environment:null,ae.fog=Y.fog;let _t=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ae.envMap=L.get(R.envMap||ae.environment,_t),ae.envMapRotation=ae.environment!==null&&R.envMap===null?Y.environmentRotation:R.envMapRotation,dt===void 0&&(R.addEventListener("dispose",yt),dt=new Map,ae.programs=dt,ae.programVariants=new Map);let Pt=dt.get(nt);if(Pt!==void 0){if(ae.currentProgram===Pt&&ae.lightsStateVersion===ct)return Ei(R,Ze),Pt}else Ze.uniforms=ve.getUniforms(R),X!==null&&R.isNodeMaterial&&X.build(R,ge,Ze),R.onBeforeCompile(Ze,O),Pt=ve.acquireProgram(Ze,nt),dt.set(nt,Pt),ae.uniforms=Ze.uniforms;let ft=ae.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ft.clippingPlanes=we.uniform),Ei(R,Ze),ae.needsLights=Yi(R),ae.lightsStateVersion=ct,ae.needsLights&&(ft.ambientLightColor.value=ce.state.ambient,ft.sunLights.value=ce.state.sun,ft.sunLightShadows.value=ce.state.sunShadow,ft.directionalLights.value=ce.state.directional,ft.directionalLightShadows.value=ce.state.directionalShadow,ft.spotLights.value=ce.state.spot,ft.spotLightShadows.value=ce.state.spotShadow,ft.rectAreaLights.value=ce.state.rectArea,ft.ltc_1.value=ce.state.rectAreaLTC1,ft.ltc_2.value=ce.state.rectAreaLTC2,ft.pointLights.value=ce.state.point,ft.pointLightShadows.value=ce.state.pointShadow,ft.hemisphereLights.value=ce.state.hemi,ft.sunShadowMatrix.value=ce.state.sunShadowMatrix,ft.sunShadowCascade.value=ce.state.sunShadowCascade,ft.directionalShadowMatrix.value=ce.state.directionalShadowMatrix,ft.spotLightMatrix.value=ce.state.spotLightMatrix,ft.spotLightMap.value=ce.state.spotLightMap,ft.pointShadowMatrix.value=ce.state.pointShadowMatrix),ae.numLightProbeGrids=Dt(P.state.lightProbeGridArray),ae.currentProgram=Pt,ae.uniformsList=null,Pt}function Ys(R,Y,ge,ae,ce){let Ye=ee.get(R),ct=Ye.currentProgram.id+","+ae+","+ce,Ze=Ye.programVariants.get(ct);return Ze===void 0?(Ze=$i(R,Y,ge),Ye.programVariants.set(ct,Ze)):(Ye.currentProgram=Ze,Ye.uniformsList=null,Ye.outputColorSpace=ae,Ye.toneMapping=ce),Ze}function ii(R){if(R.uniformsList===null){let Y=R.currentProgram.getUniforms();R.uniformsList=va.seqWithValue(Y.seq,R.uniforms)}return R.uniformsList}function Ei(R,Y){let ge=ee.get(R);ge.outputColorSpace=Y.outputColorSpace,ge.batching=Y.batching,ge.batchingColor=Y.batchingColor,ge.instancing=Y.instancing,ge.instancingColor=Y.instancingColor,ge.instancingMorph=Y.instancingMorph,ge.skinning=Y.skinning,ge.morphTargets=Y.morphTargets,ge.morphNormals=Y.morphNormals,ge.morphColors=Y.morphColors,ge.morphTargetsCount=Y.morphTargetsCount,ge.numClippingPlanes=Y.numClippingPlanes,ge.numIntersection=Y.numClipIntersection,ge.vertexAlphas=Y.vertexAlphas,ge.vertexTangents=Y.vertexTangents,ge.toneMapping=Y.toneMapping}function Du(R,Y,ge,ae,ce){Y.isScene!==!0&&(Y=Ct),Ae.resetTextureUnits();let Ye=Y.fog,ct=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial?Y.environment:null,Ze=be===null?O.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:Xt.workingColorSpace,nt=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial&&!ae.envMap||ae.isMeshPhongMaterial&&!ae.envMap,dt=L.get(ae.envMap||ct,nt),_t=ae.vertexColors===!0&&!!ge.attributes.color&&ge.attributes.color.itemSize===4,Pt=!!ge.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),ft=!!ge.morphAttributes.position,It=!!ge.morphAttributes.normal,nn=!!ge.morphAttributes.color,Jt=as;ae.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(Jt=O.toneMapping);let Kt=ge.morphAttributes.position||ge.morphAttributes.normal||ge.morphAttributes.color,gn=Kt!==void 0?Kt.length:0,lt=ee.get(ae),Dn=P.state.lights;if(ke===!0&&(Je===!0||R!==_e)){let tn=R===_e&&ae.id===de;we.setState(ae,R,tn)}let Ht=!1,xn=!1;ae.version===lt.__version?lt.needsLights&&lt.lightsStateVersion!==Dn.state.version||ce.isBatchedMesh&&lt.batching===!1||!ce.isBatchedMesh&&lt.batching===!0||ce.isBatchedMesh&&lt.batchingColor===!0&&ce._colorsTexture===null||ce.isBatchedMesh&&lt.batchingColor===!1&&ce._colorsTexture!==null||ce.isInstancedMesh&&lt.instancing===!1||!ce.isInstancedMesh&&lt.instancing===!0||ce.isSkinnedMesh&&lt.skinning===!1||!ce.isSkinnedMesh&&lt.skinning===!0||ce.isInstancedMesh&&lt.instancingColor===!0&&ce.instanceColor===null||ce.isInstancedMesh&&lt.instancingColor===!1&&ce.instanceColor!==null||ce.isInstancedMesh&&lt.instancingMorph===!0&&ce.morphTexture===null||ce.isInstancedMesh&&lt.instancingMorph===!1&&ce.morphTexture!==null||lt.envMap!==dt||ae.fog===!0&&lt.fog!==Ye||lt.numClippingPlanes!==void 0&&(lt.numClippingPlanes!==we.numPlanes||lt.numIntersection!==we.numIntersection)||lt.vertexAlphas!==_t||lt.vertexTangents!==Pt||lt.morphTargets!==ft||lt.morphNormals!==It||lt.morphColors!==nn||lt.morphTargetsCount!==gn||lt.numLightProbeGrids!==Dt(P.state.lightProbeGridArray)?Ht=!0:(lt.outputColorSpace!==Ze||lt.toneMapping!==Jt)&&(xn=!0):(Ht=!0,lt.__version=ae.version);let fn=lt.currentProgram;(Ht===!0||xn===!0)&&(fn=xn===!0?Ys(ae,Y,ce,Ze,Jt):$i(ae,Y,ce),X&&ae.isNodeMaterial&&X.onUpdateProgram(ae,fn,lt));let jn=!1,ui=!1,hi=!1,Bt=fn.getUniforms(),en=lt.uniforms;if(J.useProgram(fn.program)&&(jn=!0,ui=!0,hi=!0),ae.id!==de&&(de=ae.id,ui=!0),jn||_e!==R){J.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Bt.setValue(M,"projectionMatrix",R.projectionMatrix),Bt.setValue(M,"viewMatrix",R.matrixWorldInverse);let Ut=Bt.map.cameraPosition;Ut!==void 0&&Ut.setValue(M,ut.setFromMatrixPosition(R.matrixWorld)),$.logarithmicDepthBuffer&&Bt.setValue(M,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&Bt.setValue(M,"isOrthographic",R.isOrthographicCamera===!0),_e!==R&&(_e=R,ui=!0,hi=!0)}if(lt.needsLights&&(Dn.state.sunShadowMap.length>0&&Bt.setValue(M,"sunShadowMap",Dn.state.sunShadowMap,Ae),Dn.state.directionalShadowMap.length>0&&Bt.setValue(M,"directionalShadowMap",Dn.state.directionalShadowMap,Ae),Dn.state.spotShadowMap.length>0&&Bt.setValue(M,"spotShadowMap",Dn.state.spotShadowMap,Ae),Dn.state.pointShadowMap.length>0&&Bt.setValue(M,"pointShadowMap",Dn.state.pointShadowMap,Ae)),ce.isSkinnedMesh){Bt.setOptional(M,ce,"bindMatrix"),Bt.setOptional(M,ce,"bindMatrixInverse");let tn=ce.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Bt.setValue(M,"boneTexture",tn.boneTexture,Ae))}ce.isBatchedMesh&&(Bt.setOptional(M,ce,"batchingTexture"),Bt.setValue(M,"batchingTexture",ce._matricesTexture,Ae),Bt.setOptional(M,ce,"batchingIdTexture"),Bt.setValue(M,"batchingIdTexture",ce._indirectTexture,Ae),Bt.setOptional(M,ce,"batchingColorTexture"),ce._colorsTexture!==null&&Bt.setValue(M,"batchingColorTexture",ce._colorsTexture,Ae));let di=ge.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&_.update(ce,ge,fn),(ui||lt.receiveShadow!==ce.receiveShadow)&&(lt.receiveShadow=ce.receiveShadow,Bt.setValue(M,"receiveShadow",ce.receiveShadow)),(ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial)&&ae.envMap===null&&Y.environment!==null&&(en.envMapIntensity.value=Y.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=Qb()),ui){if(Bt.setValue(M,"toneMappingExposure",O.toneMappingExposure),lt.needsLights&&Wo(en,hi),Ye&&ae.fog===!0&&Fe.refreshFogUniforms(en,Ye),Fe.refreshMaterialUniforms(en,ae,Pe,Qe,P.state.transmissionRenderTarget[R.id]),lt.needsLights&&lt.numLightProbeGrids>0){let tn=A,Ut=0;for(let fi of P.state.lightProbeGridArray)fi.texture!==null&&(tn.textures[Ut]=fi.texture,tn.min[Ut]=fi.boundingBox.min,tn.max[Ut]=fi.boundingBox.max,tn.resolution[Ut]=fi.resolution,tn.intensity[Ut]=fi.intensity,Ut++);for(let fi in tn)tn[fi].length=Ut;en.probesSH.value=tn.textures,en.probesMin.value=tn.min,en.probesMax.value=tn.max,en.probesResolution.value=tn.resolution,en.probesIntensity.value=tn.intensity}va.upload(M,ii(lt),en,Ae)}if(ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(va.upload(M,ii(lt),en,Ae),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&Bt.setValue(M,"center",ce.center),Bt.setValue(M,"modelViewMatrix",ce.modelViewMatrix),Bt.setValue(M,"normalMatrix",ce.normalMatrix),Bt.setValue(M,"modelMatrix",ce.matrixWorld),ae.uniformsGroups!==void 0){let tn=ae.uniformsGroups;for(let Ut=0,fi=tn.length;Ut<fi;Ut++){let Ni=tn[Ut];te.update(Ni,fn),te.bind(Ni,fn)}}return fn}function Wo(R,Y){R.ambientLightColor.needsUpdate=Y,R.sunLights.needsUpdate=Y,R.sunLightShadows.needsUpdate=Y,R.directionalLights.needsUpdate=Y,R.directionalLightShadows.needsUpdate=Y,R.pointLights.needsUpdate=Y,R.pointLightShadows.needsUpdate=Y,R.spotLights.needsUpdate=Y,R.spotLightShadows.needsUpdate=Y,R.rectAreaLights.needsUpdate=Y,R.hemisphereLights.needsUpdate=Y}function Yi(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return me},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return be},this.setRenderTargetTextures=function(R,Y,ge){let ae=ee.get(R);ae.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),ee.get(R.texture).__webglTexture=Y,ee.get(R.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:ge,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Y){let ge=ee.get(R);ge.__webglFramebuffer=Y,ge.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(R,Y=0,ge=0){be=R,me=Y,ie=ge;let ae=null,ce=!1,Ye=!1;if(R){let Ze=ee.get(R);if(Ze.__useDefaultFramebuffer!==void 0){J.bindFramebuffer(M.FRAMEBUFFER,Ze.__webglFramebuffer),We.copy(R.viewport),Be.copy(R.scissor),rt=R.scissorTest,J.viewport(We),J.scissor(Be),J.setScissorTest(rt),de=-1;return}else if(Ze.__webglFramebuffer===void 0)Ae.setupRenderTarget(R);else if(Ze.__hasExternalTextures)Ae.rebindTextures(R,ee.get(R.texture).__webglTexture,ee.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let _t=R.depthTexture;if(Ze.__boundDepthTexture!==_t){if(_t!==null&&ee.has(_t)&&(R.width!==_t.image.width||R.height!==_t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ae.setupDepthRenderbuffer(R)}}let nt=R.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(Ye=!0);let dt=ee.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(dt[Y])?ae=dt[Y][ge]:ae=dt[Y],ce=!0):R.samples>0&&Ae.useMultisampledRTT(R)===!1?ae=ee.get(R).__webglMultisampledFramebuffer:Array.isArray(dt)?ae=dt[ge]:ae=dt,We.copy(R.viewport),Be.copy(R.scissor),rt=R.scissorTest}else We.copy(Xe).multiplyScalar(Pe).round(),Be.copy(bt).multiplyScalar(Pe).round(),rt=xt;if(ge!==0&&(ae=k),J.bindFramebuffer(M.FRAMEBUFFER,ae)&&J.drawBuffers(R,ae),J.viewport(We),J.scissor(Be),J.setScissorTest(rt),ce){let Ze=ee.get(R.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ze.__webglTexture,ge)}else if(Ye){let Ze=Y;for(let nt=0;nt<R.textures.length;nt++){let dt=ee.get(R.textures[nt]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+nt,dt.__webglTexture,ge,Ze)}}else if(R!==null&&ge!==0){let Ze=ee.get(R.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,Ze.__webglTexture,ge)}de=-1};function Aa(R){let Y=ee.get(R);return(Y.__readFormat!==R.format||Y.__readType!==R.type)&&(Y.__readFormat=R.format,Y.__readType=R.type,Y.__formatReadable=$.textureFormatReadable(R.format),Y.__typeReadable=$.textureTypeReadable(R.type)),Y}this.readRenderTargetPixels=function(R,Y,ge,ae,ce,Ye,ct,Ze=0){if(!(R&&R.isWebGLRenderTarget)){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let nt=ee.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ct!==void 0&&(nt=nt[ct]),Array.isArray(nt)&&(nt=nt[0]),nt){let dt=J.getBoundFramebuffer(M.READ_FRAMEBUFFER);J.bindFramebuffer(M.READ_FRAMEBUFFER,nt);try{let _t=R.textures[Ze],Pt=_t.format,ft=_t.type;R.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+Ze);let It=Aa(_t);if(It.__formatReadable===!1){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(It.__typeReadable===!1){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=R.width-ae&&ge>=0&&ge<=R.height-ce&&M.readPixels(Y,ge,ae,ce,q.convert(Pt),q.convert(ft),Ye)}finally{J.bindFramebuffer(M.READ_FRAMEBUFFER,dt)}}},this.readRenderTargetPixelsAsync=async function(R,Y,ge,ae,ce,Ye,ct,Ze=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let nt=ee.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ct!==void 0&&(nt=nt[ct]),Array.isArray(nt)&&(nt=nt[0]),nt)if(Y>=0&&Y<=R.width-ae&&ge>=0&&ge<=R.height-ce){let dt=J.getBoundFramebuffer(M.READ_FRAMEBUFFER);J.bindFramebuffer(M.READ_FRAMEBUFFER,nt);let _t=R.textures[Ze],Pt=_t.format,ft=_t.type;R.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+Ze);let It=Aa(_t);if(It.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(It.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nn=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,nn),M.bufferData(M.PIXEL_PACK_BUFFER,Ye.byteLength,M.STREAM_READ),M.readPixels(Y,ge,ae,ce,q.convert(Pt),q.convert(ft),0),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),J.bindFramebuffer(M.READ_FRAMEBUFFER,dt);let Jt=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await rm(M,Jt,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,nn),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,Ye),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),M.deleteBuffer(nn),M.deleteSync(Jt),Ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Y=null,ge=0){let ae=Math.pow(2,-ge),ce=Math.floor(R.image.width*ae),Ye=Math.floor(R.image.height*ae),ct=Y!==null?Y.x:0,Ze=Y!==null?Y.y:0;Ae.setTexture2D(R,0),J.activeTexture(M.TEXTURE0),M.copyTexSubImage2D(M.TEXTURE_2D,ge,0,0,ct,Ze,ce,Ye),J.unbindTexture()},this.copyTextureToTexture=function(R,Y,ge=null,ae=null,ce=0,Ye=0){let ct,Ze,nt,dt,_t,Pt,ft,It,nn,Jt=R.isCompressedTexture?R.mipmaps[Ye]:R.image;if(ge!==null)ct=ge.max.x-ge.min.x,Ze=ge.max.y-ge.min.y,nt=ge.isBox3?ge.max.z-ge.min.z:1,dt=ge.min.x,_t=ge.min.y,Pt=ge.isBox3?ge.min.z:0;else{let Bt=Math.pow(2,-ce);ct=Math.floor(R.width*Bt),Ze=Math.floor(R.height*Bt),R.isDataArrayTexture?nt=Jt.depth:R.isData3DTexture?nt=Math.floor(Jt.depth*Bt):nt=1,dt=0,_t=0,Pt=0}ae!==null?(ft=ae.x,It=ae.y,nn=ae.z):(ft=0,It=0,nn=0);let Kt=q.convert(Y.format),gn=q.convert(Y.type),lt;Y.isData3DTexture?(Ae.setTexture3D(Y,0),lt=M.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Ae.setTexture2DArray(Y,0),lt=M.TEXTURE_2D_ARRAY):(Ae.setTexture2D(Y,0),lt=M.TEXTURE_2D),J.activeTexture(M.TEXTURE0),J.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,Y.flipY),J.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),J.pixelStorei(M.UNPACK_ALIGNMENT,Y.unpackAlignment);let Dn=J.getParameter(M.UNPACK_ROW_LENGTH),Ht=J.getParameter(M.UNPACK_IMAGE_HEIGHT),xn=J.getParameter(M.UNPACK_SKIP_PIXELS),fn=J.getParameter(M.UNPACK_SKIP_ROWS),jn=J.getParameter(M.UNPACK_SKIP_IMAGES);J.pixelStorei(M.UNPACK_ROW_LENGTH,Jt.width),J.pixelStorei(M.UNPACK_IMAGE_HEIGHT,Jt.height),J.pixelStorei(M.UNPACK_SKIP_PIXELS,dt),J.pixelStorei(M.UNPACK_SKIP_ROWS,_t),J.pixelStorei(M.UNPACK_SKIP_IMAGES,Pt);let ui=R.isDataArrayTexture||R.isData3DTexture,hi=Y.isDataArrayTexture||Y.isData3DTexture;if(R.isDepthTexture){let Bt=ee.get(R),en=ee.get(Y),di=ee.get(Bt.__renderTarget),tn=ee.get(en.__renderTarget);J.bindFramebuffer(M.READ_FRAMEBUFFER,di.__webglFramebuffer),J.bindFramebuffer(M.DRAW_FRAMEBUFFER,tn.__webglFramebuffer);for(let Ut=0;Ut<nt;Ut++)ui&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,ee.get(R).__webglTexture,ce,Pt+Ut),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,ee.get(Y).__webglTexture,Ye,nn+Ut)),M.blitFramebuffer(dt,_t,dt+ct,_t+Ze,ft,It,ft+ct,It+Ze,M.DEPTH_BUFFER_BIT,M.NEAREST);J.bindFramebuffer(M.READ_FRAMEBUFFER,null),J.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(ce!==0||R.isRenderTargetTexture||ee.has(R)){let Bt=ee.get(R),en=ee.get(Y);J.bindFramebuffer(M.READ_FRAMEBUFFER,K),J.bindFramebuffer(M.DRAW_FRAMEBUFFER,Z);for(let di=0;di<nt;di++)ui?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,Bt.__webglTexture,ce,Pt+di):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,Bt.__webglTexture,ce),hi?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,en.__webglTexture,Ye,nn+di):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,en.__webglTexture,Ye),ce!==0?M.blitFramebuffer(dt,_t,dt+ct,_t+Ze,ft,It,ft+ct,It+Ze,M.COLOR_BUFFER_BIT,M.NEAREST):hi?M.copyTexSubImage3D(lt,Ye,ft,It,nn+di,dt,_t,ct,Ze):M.copyTexSubImage2D(lt,Ye,ft,It,dt,_t,ct,Ze);J.bindFramebuffer(M.READ_FRAMEBUFFER,null),J.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else hi?R.isDataTexture||R.isData3DTexture?M.texSubImage3D(lt,Ye,ft,It,nn,ct,Ze,nt,Kt,gn,Jt.data):Y.isCompressedArrayTexture?M.compressedTexSubImage3D(lt,Ye,ft,It,nn,Jt.width,Jt.height,nt,Kt,Jt.data):M.texSubImage3D(lt,Ye,ft,It,nn,ct,Ze,nt,Kt,gn,Jt):R.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,Ye,ft,It,ct,Ze,Kt,gn,Jt.data):R.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,Ye,ft,It,Jt.width,Jt.height,Kt,Jt.data):M.texSubImage2D(M.TEXTURE_2D,Ye,ft,It,ct,Ze,Kt,gn,Jt);J.pixelStorei(M.UNPACK_ROW_LENGTH,Dn),J.pixelStorei(M.UNPACK_IMAGE_HEIGHT,Ht),J.pixelStorei(M.UNPACK_SKIP_PIXELS,xn),J.pixelStorei(M.UNPACK_SKIP_ROWS,fn),J.pixelStorei(M.UNPACK_SKIP_IMAGES,jn),Ye===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&M.generateMipmap(lt),J.unbindTexture()},this.initRenderTarget=function(R){ee.get(R).__webglFramebuffer===void 0&&Ae.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ae.setTextureCube(R,0):R.isData3DTexture?Ae.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ae.setTexture2DArray(R,0):Ae.setTexture2D(R,0),J.unbindTexture()},this.resetState=function(){me=0,ie=0,be=null,J.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xt._getUnpackColorSpace()}};var _a={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var qi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},e1=new da(-1,1,1,-1,0,1),Dd=class extends Zt{constructor(){super(),this.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new et([0,2,0,0,2,0],2))}},t1=new Dd,qs=class{constructor(e){this._mesh=new Vt(t1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,e1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var wu=class extends qi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ft?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=yr.clone(e.uniforms),this.material=new Ft({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new qs(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Oo=class extends qi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Tu=class extends qi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Au=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ne);this._width=n.width,this._height=n.height,t=new yn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_n}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new wu(_a),this.copyPass.material.blending=Ms,this.timer=new Mo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Oo!==void 0&&(a instanceof Oo?n=!0:a instanceof Tu&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ne);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Eu=class extends qi{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Mt}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Zm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Mt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var _r=class i extends qi{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ne(e.x,e.y):new Ne(256,256),this.clearColor=new Mt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new yn(r,a,{type:_n,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new yn(r,a,{type:_n,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new yn(r,a,{type:_n,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=Zm;this.highPassUniforms=yr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ft({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ne(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=yr.clone(_a.uniforms),this.blendMaterial=new Ft({uniforms:this.copyUniforms,vertexShader:_a.vertexShader,fragmentShader:_a.fragmentShader,premultipliedAlpha:!0,blending:Pn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Mt,this._oldClearAlpha=1,this._basic=new oi,this._fsQuad=new qs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ne(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Ft({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ne(.5,.5)},direction:{value:new Ne(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Ft({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};_r.BlurDirectionX=new Ne(1,0);_r.BlurDirectionY=new Ne(0,1);var Nd={high:{res:.5,N:8,S:6,R:7.5,stroke:18,ten:.5},med:{res:.42,N:8,S:4,R:6.2,stroke:16,ten:.5},low:{res:.36,N:4,S:4,R:5.2,stroke:14,ten:.5,layers:1}},Ud="varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",n1=`float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
  float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1.,0.)),f.x), mix(h21(i+vec2(0.,1.)),h21(i+vec2(1.,1.)),f.x), f.y); }`,Jm=`vec3 decT(vec4 s){
  #ifdef ENC
  vec3 t=s.xyz; float F=(t.y-.5)*2.; return vec3(t.x*t.x*4., sign(F)*F*F*4., t.z*t.z*4.);
  #else
  return s.xyz;
  #endif
  }`;function jm(i,{half:e,tierName:t,bloomPass:n}){let s=Nd[t]||Nd.med,r=e?_n:Zn,a=(G,O,z,X=r)=>{let k=new yn(G,O,{type:X,minFilter:wn,magFilter:wn,depthBuffer:z,stencilBuffer:!1});return k.texture.colorSpace=li,k.texture.generateMipmaps=!1,k},o=a(4,4,!0),l=a(2,2,!1),c=a(4,4,!1,Zn),h=e?{}:{ENC:1},f=new Ft({defines:h,uniforms:{tSrc:{value:null},uPx:{value:new Ne}},vertexShader:Ud,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D tSrc; uniform vec2 uPx; varying vec2 vUv;
      float L(vec2 o){ vec3 c=texture2D(tSrc,vUv+o*uPx).rgb; c=c/(1.+max(c-.75,0.)*1.6); return dot(c,vec3(.299,.587,.114)); }
      void main(){
        float a=L(vec2(-1.,-1.)), b=L(vec2(0.,-1.)), c=L(vec2(1.,-1.)), d=L(vec2(-1.,0.)), f=L(vec2(1.,0.)), g=L(vec2(-1.,1.)), h=L(vec2(0.,1.)), i=L(vec2(1.,1.));
        float gx=(c+2.*f+i)-(a+2.*d+g), gy=(g+2.*h+i)-(a+2.*b+c);
        vec3 t=vec3(gx*gx, gx*gy, gy*gy);
        #ifdef ENC
        gl_FragColor=vec4(sqrt(min(t.x,4.))*.5, .5+.5*sign(t.y)*sqrt(min(abs(t.y),4.))*.5, sqrt(min(t.z,4.))*.5, 1.);
        #else
        gl_FragColor=vec4(t,1.);
        #endif
      }`}),d=()=>new Ft({defines:{...h,NS:s.N,SS:s.S},vertexShader:Ud,depthTest:!1,depthWrite:!1,uniforms:{tSrc:{value:null},tTen:{value:null},uPx:{value:new Ne},uTPx:{value:new Ne},uR:{value:s.R}},fragmentShader:`uniform sampler2D tSrc; uniform sampler2D tTen; uniform vec2 uPx; uniform vec2 uTPx; uniform float uR; varying vec2 vUv; ${Jm}
      void main(){
        // smoothed structure tensor (4 bilinear taps on the half-res tensor ~ a 6x6 px box)
        vec3 S=decT(texture2D(tTen,vUv+vec2(-1.,-1.)*uTPx))+decT(texture2D(tTen,vUv+vec2(1.,-1.)*uTPx))+decT(texture2D(tTen,vUv+vec2(-1.,1.)*uTPx))+decT(texture2D(tTen,vUv+vec2(1.,1.)*uTPx));
        float E=S.x, F=S.y, G=S.z; float dd=sqrt((E-G)*(E-G)+4.*F*F); float l1=.5*(E+G+dd), l2=.5*(E+G-dd);
        vec2 t=vec2(l1-E,-F); t = dot(t,t)>1e-10 ? normalize(t) : vec2(0.,1.);
        float A = l1+l2>1e-5 ? (l1-l2)/(l1+l2) : 0.;
        vec4 c0a=texture2D(tSrc,vUv); float det=mix(.38,1.,smoothstep(.2,.9,c0a.a));
        float a=uR*det*(1.+A*1.3), b=uR*det/(1.+A*.9);
        vec2 ax=t*a*uPx, ay=vec2(-t.y,t.x)*b*uPx;
        vec3 c0=c0a.rgb; c0=c0/(1.+max(c0-.75,0.)*1.6);
        vec3 num=vec3(0.); float den=0.;
        for(int k=0;k<NS;k++){
          vec3 m=c0, s=c0*c0; float n=1.;
          for(int j=0;j<SS;j++){
            float rr=sqrt((float(j)+.7)/float(SS));
            float ang=(float(k)+fract(float(j)*.618+.25))*6.2831853/float(NS);
            vec2 o=cos(ang)*rr*ax+sin(ang)*rr*ay;
            vec3 c=texture2D(tSrc,vUv+o).rgb; c=c/(1.+max(c-.75,0.)*1.6); m+=c; s+=c*c; n+=1.;
          }
          m/=n; s=abs(s/n-m*m); float sig=sqrt(s.r+s.g+s.b);
          float w=1./(1.+pow(sig*26.,6.));
          num+=m*w; den+=w;
        }
        gl_FragColor=vec4(num/den,det);
      }`}),v=d(),g=new Ft({defines:{...h,LAYERS:s.layers||2},vertexShader:Ud,depthTest:!1,depthWrite:!1,uniforms:{tPaint:{value:null},tTen:{value:null},uRes:{value:new Ne},uTPx:{value:new Ne},uTime:{value:0},uStroke:{value:s.stroke},uImp:{value:1},uMix:{value:.5},uNight:{value:0},uAmt:{value:1},uShadow:{value:new Mt("#16206a")},uLight:{value:new Mt("#ffd76a")}},fragmentShader:`uniform sampler2D tPaint; uniform sampler2D tTen; uniform vec2 uRes; uniform vec2 uTPx; uniform float uTime; uniform float uStroke; uniform float uImp; uniform float uMix; uniform float uNight; uniform float uAmt;
      uniform vec3 uShadow; uniform vec3 uLight; varying vec2 vUv; ${Jm} ${n1}
      vec2 h22(vec2 p){ return vec2(h21(p), h21(p+vec2(19.19,7.13))); }
      void main(){
        vec4 c4=texture2D(tPaint,vUv); vec3 c=c4.rgb; float det=c4.a;
        vec3 S=decT(texture2D(tTen,vUv+vec2(-1.,-1.)*uTPx))+decT(texture2D(tTen,vUv+vec2(1.,1.)*uTPx))+decT(texture2D(tTen,vUv+vec2(1.,-1.)*uTPx))+decT(texture2D(tTen,vUv+vec2(-1.,1.)*uTPx));
        float E=S.x, F=S.y, G=S.z; float dd=sqrt((E-G)*(E-G)+4.*F*F); float l1=.5*(E+G+dd), l2=.5*(E+G-dd);
        float A = l1+l2>1e-5 ? (l1-l2)/(l1+l2) : 0.;
        // flow direction in doubled-angle form; where the picture has no clear structure, a slow swirling field takes over
        vec2 p=gl_FragCoord.xy/uStroke;
        float na=vn(p*.06+vec2(uTime*.012,0.))*6.2831*1.3;
        vec2 dv=mix(vec2(cos(2.*na),sin(2.*na)), normalize(vec2(E-G,2.*F)+1e-6), smoothstep(.03,.25,A));
        float th=.5*atan(dv.y,dv.x)+1.5707963;
        vec2 tg=vec2(cos(th),sin(th)), nr=vec2(-tg.y,tg.x);
        // brush dabs: two jittered layers of flow-aligned elliptical strokes; the top-most covering dab wins
        float wsum=0., hsum=0.; vec3 csum=vec3(0.);
        for(int L=0;L<LAYERS;L++){
          vec2 sh=float(L)*vec2(.5,.37); vec2 pp=p+sh; vec2 cell=floor(pp);
          for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){
            vec2 cc=cell+vec2(float(i),float(j)); vec2 r=h22(cc+float(L)*31.7);
            vec2 ctr=cc+r; vec2 d=pp-ctr;
            float len=1.3+r.x*.9, wid=.45+r.y*.3;
            float u=dot(d,tg)/len, v=dot(d,nr)/wid;
            float k=u*u+v*v;
            if(k<1.){ float z=h21(cc*1.7+float(L)*5.3); float w=(1.-k)*(1.-k)*(.15+z*z*1.6);
              float ridge=1.-v*v; float taper=1.-smoothstep(.5,1.,abs(u));
              float bristle=.5+.5*sin(v*7.5+z*40.+vn(vec2(u*3.,z*9.))*2.);
              hsum+=w*(ridge*(.55+.45*taper)*.75+bristle*.25);
              vec2 bc=(ctr-sh)*uStroke/uRes; csum+=w*(texture2D(tPaint,bc).rgb*(1.+(z-.5)*.34)+(vec3(z,.5,1.-z)-.5)*.07); wsum+=w; }
          }
        }
        float h=.45; vec3 dab=c; float cov=0.;
        if(wsum>0.){ h=hsum/wsum; dab=csum/wsum; cov=smoothstep(0.,.35,wsum); }
        c=mix(c,dab,.78*uAmt*cov*smoothstep(.5,.95,det));
        float lum=dot(c,vec3(.299,.587,.114));
        // impasto: height = paint ridges + luminance (bright paint sits thicker)
        float H=h*.9+lum*.45;
        vec3 n=normalize(vec3(-dFdx(H)*uImp*3.4, -dFdy(H)*uImp*3.4, .35));
        vec3 L=normalize(vec3(-.45,.55,.7));
        float dif=dot(n,L);
        float spec=pow(max(dot(reflect(-L,n),vec3(0.,0.,1.)),0.),22.);
        vec3 col=c*(1.+(h-.5)*.30*uAmt);
        col*=mix(1.,.70+.50*dif,uAmt);
        col+=spec*.16*uAmt*(.35+lum);
        // palette grade: saturated, ultramarine shadows, chrome-yellow lights
        float l=dot(col,vec3(.299,.587,.114));
        col=mix(vec3(l),col,mix(1.,1.38,uAmt));
        col=mix(col, col*.55+uShadow*.55, (1.-smoothstep(.0,.42,l))*.42*uAmt);
        // painter's ramp: indigo -> ultramarine -> viridian/olive -> chrome yellow -> cream
        vec3 r0=vec3(.07,.08,.25), r1=vec3(.15,.27,.62), r2=vec3(.30,.48,.30), r3=vec3(.93,.74,.22), r4=vec3(1.,.95,.78);
        vec3 ramp= l<.25? mix(r0,r1,l/.25) : l<.5? mix(r1,r2,(l-.25)/.25) : l<.75? mix(r2,r3,(l-.5)/.25) : mix(r3,r4,(l-.75)/.25);
        col=mix(col, ramp*(.7+.6*col/max(l,.05))*.5+ramp*.5, .22*uAmt);
        col=mix(col, col*vec3(1.06,1.0,.84)+uLight*.06, smoothstep(.45,1.,l)*.5*uAmt);
        col=(col-.5)*mix(1.,1.08,uAmt)+.5;
        // canvas weave + tooth
        vec2 fc=gl_FragCoord.xy;
        float weave=(vn(fc*vec2(.9,.25))-.5)+(vn(fc*vec2(.25,.9))-.5); float tooth=h21(floor(fc*.5))-.5;
        col+=(weave*.03+tooth*.02)*uAmt*(.5+.5*l);
        // soft vignette like a varnished panel
        vec2 v=vUv-.5; col*=1.-dot(v,v)*.38*uAmt;
        gl_FragColor=vec4(clamp(col,0.,1.),1.);
      }`,extensions:{derivatives:!0}});g.extensions={derivatives:!0};let w=new qs(null),m=4,x=4,T=1,I=4,A=4;function F(G,O,z){m=G,x=O,T=z,I=Math.max(2,Math.round(G*z*s.res)),A=Math.max(2,Math.round(O*z*s.res)),o.setSize(I,A),c.setSize(I,A);let X=Math.max(2,Math.round(I*s.ten)),k=Math.max(2,Math.round(A*s.ten));l.setSize(X,k),f.uniforms.uPx.value.set(1/I,1/A),v.uniforms.uPx.value.set(1/I,1/A),v.uniforms.uTPx.value.set(1.5/X,1.5/k),g.uniforms.uTPx.value.set(1.5/X,1.5/k),g.uniforms.uRes.value.set(G*z,O*z),g.uniforms.uStroke.value=s.stroke*z,n&&n.setSize(I,A)}function P(G){s=Nd[G]||s,v.dispose(),v=d(),F(m,x,T)}function p(G,O,z,X){let k=i.autoClear;if(O.layers.set(0),i.setRenderTarget(o),i.clear(),i.render(G,O),n&&X.bloom){let Z=i.getClearColor(new Mt),me=i.getClearAlpha();n.strength=X.bloomStrength,n.render(i,null,o,z,!1),i.setClearColor(Z,me)}f.uniforms.tSrc.value=o.texture,w.material=f,i.setRenderTarget(l),w.render(i),v.uniforms.tSrc.value=o.texture,v.uniforms.tTen.value=l.texture,w.material=v,i.setRenderTarget(c),w.render(i);let K=g.uniforms;K.tPaint.value=c.texture,K.tTen.value=l.texture,K.uTime.value=X.time,K.uMix.value=X.mix,K.uNight.value=X.night,K.uAmt.value=X.amt??1,w.material=g,i.setRenderTarget(null),i.clear(),w.render(i),i.autoClear=!1,X.pre&&X.pre(),O.layers.set(1),i.render(G,O),O.layers.set(0),X.post&&X.post(),i.autoClear=k}function C(){o.dispose(),l.dispose(),c.dispose(),v.dispose(),g.dispose(),f.dispose(),w.dispose()}return{setSize:F,setTier:P,render:p,dispose:C,get res(){return[I,A]},get tier(){return s}}}var i1="my28h767",Fd="America/Los_Angeles";async function Km(i,e,t,n){let{D:s,places:r,sites:a,cities:o,counts:l,HQ:c,HQLL:h,PLACES:f,CAMPAIGNS:d,TONE:v,WIN:g,LANE:w,LANEC:m,layoutAll:x,PLAZA:T,rng:I,daysAgo:A,today:F,byDate:P,reduced:p,SHOT:C,params:G}=e,O=u=>document.querySelector(u),z=u=>new Mt(u),X=(u,y,E)=>Math.max(y,Math.min(E,u)),k=(u,y,E)=>{let D=X((E-u)/(y-u),0,1);return D*D*(3-2*D)};Xt.enabled=!1;let K=new bu({canvas:i,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:C,stencil:!1});K.outputColorSpace=rr;let Z=K.getContext(),me=Z.getExtension("WEBGL_debug_renderer_info"),ie=String(me?Z.getParameter(me.UNMASKED_RENDERER_WEBGL):Z.getParameter(Z.RENDERER)||""),be=matchMedia("(pointer:coarse)").matches||Math.min(innerWidth,innerHeight)<700,de={high:{dpr:be?1.6:1.75,vSeg:[420,288],wSeg:[440,352],bloom:.5,shadow:1,clouds:1},med:{dpr:1.35,vSeg:[300,206],wSeg:[300,240],bloom:.34,shadow:0,clouds:1},low:{dpr:1,vSeg:[180,124],wSeg:[190,152],bloom:0,shadow:0,clouds:0}},_e=G.get("tier");de[_e]||(_e=/swiftshader|llvmpipe|software|softpipe|mali-4|adreno \(tm\) [2-4]\d\d|powervr sgx/i.test(ie)?"low":be?"med":"high");let We=!!Z.getExtension("EXT_color_buffer_half_float")||!!Z.getExtension("EXT_color_buffer_float");!We&&_e!=="low"&&(_e="low");let Be=de[_e],rt=()=>K.setPixelRatio(Math.min(devicePixelRatio||1,C?1:Be.dpr));rt(),window.__bw.tier=_e,window.__bw.gpu=ie;let he=new to,Me=new ti(50,1,.05,2e4),se={uTime:{value:0},uExag:{value:2.6},uMix:{value:.62},uNight:{value:0},uCloud:{value:.3},uFogD:{value:.004},uFogCol:{value:z("#0a1a24")},uSunDir:{value:new B(.3,.6,-.4).normalize()},uSunCol:{value:z("#ffffff")},uAmbTop:{value:z("#334455")},uAmbBot:{value:z("#111111")},uSkyTop:{value:z("#061223")},uSkyHor:{value:z("#0e2f40")},uGridS:{value:10},uGridF:{value:0},uContour:{value:50},uCamR:{value:100},uHoloK:{value:1},uPaintK:{value:0},uIsl:{value:new $t(-1e6,-1e6,1e6,1e6)}},Qe={uTime:se.uTime,uGlowK:{value:1},uFogColor:{value:z("#06121a")},uFogDensity:{value:.002},uSky:{value:z("#0b2733")},uScale:{value:600}},Pe={built:{value:1},prototype:{value:1},idea:{value:1},all:{value:1}},tt=`float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
    float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1.,0.)),f.x), mix(h21(i+vec2(0.,1.)),h21(i+vec2(1.,1.)),f.x), f.y); }
    float fbm(vec2 p){ float a=.5, s=0.; for(int i=0;i<4;i++){ s+=a*vn(p); p=p*2.03+vec2(17.1,9.2); a*=.5; } return s; }`,gt={};async function Xe(u){let y="?v="+i1,[E,D,W]=await Promise.all([fetch(`terrain/${u}.json${y}`).then(pt=>{if(!pt.ok)throw new Error(u+" meta "+pt.status);return pt.json()}),fetch(`terrain/${u}-h.webp${y}`).then(pt=>{if(!pt.ok)throw new Error(u+" h "+pt.status);return pt.blob()}).then(pt=>createImageBitmap(pt,{colorSpaceConversion:"none",premultiplyAlpha:"none"})),new Promise((pt,vn)=>new _o().load(`terrain/${u}-c.jpg${y}`,pt,void 0,vn))]),{w:Q,h:ne}=E.grid,oe=document.createElement("canvas");oe.width=Q,oe.height=ne;let le=oe.getContext("2d",{willReadFrequently:!0});le.drawImage(D,0,0);let re=le.getImageData(0,0,Q,ne).data,ue=Q*ne,Te=new Float32Array(ue),Ge=new Uint8Array(ue),Ue=new Uint16Array(ue*2),qe=wo.toHalfFloat;for(let pt=0;pt<ue;pt++){let vn=re[pt*4]*256+re[pt*4+1]-5e3;Te[pt]=vn,Ge[pt]=re[pt*4+2],Ue[pt*2]=qe(vn/1e3),Ue[pt*2+1]=qe(Ge[pt]/255)}let vt=new lr(Ue,Q,ne,ls,_n);vt.minFilter=vt.magFilter=wn,vt.wrapS=vt.wrapT=Ii,vt.generateMipmaps=!1,vt.needsUpdate=!0,W.flipY=!1,W.colorSpace=li,W.anisotropy=Math.min(8,K.capabilities.getMaxAnisotropy()),W.minFilter=ws,W.generateMipmaps=!0,W.needsUpdate=!0;let ot=E.grid,ht=new $t(ot.x0,ot.z0,ot.x1-ot.x0,ot.z1-ot.z0),Wt={name:u,meta:E,w:Q,h:ne,H:Te,K:Ge,tex:vt,ctex:W,rect:ht,cell:new Ne(ht.z/Q,ht.w/ne)};return gt[u]=Wt,Wt}function bt(u,y,E){let D=(y-u.rect.x)/u.rect.z*u.w-.5,W=(E-u.rect.y)/u.rect.w*u.h-.5;if(D<-.5||W<-.5||D>u.w-.5||W>u.h-.5)return null;let Q=X(Math.floor(D),0,u.w-2),ne=X(Math.floor(W),0,u.h-2),oe=X(D-Q,0,1),le=X(W-ne,0,1),re=u.H,ue=u.w,Te=re[ne*ue+Q],Ge=re[ne*ue+Q+1],Ue=re[(ne+1)*ue+Q],qe=re[(ne+1)*ue+Q+1];return Math.max(0,(Te*(1-oe)+Ge*oe)*(1-le)+(Ue*(1-oe)+qe*oe)*le)}let xt=(u,y)=>{let E=gt.valley?bt(gt.valley,u,y):null;return E==null&&gt.west&&(E=bt(gt.west,u,y)),E||0},Se=(u,y)=>xt(u,y)/1e3*se.uExag.value;function Le(u,y){let E=[],D=[],W=[],Q=[],ne=u+1;for(let ue=0;ue<=y;ue++)for(let Te=0;Te<=u;Te++)E.push(Te/u,0,ue/y),D.push(Te/u,ue/y),W.push(0);for(let ue=0;ue<y;ue++)for(let Te=0;Te<u;Te++){let Ge=ue*ne+Te,Ue=Ge+1,qe=Ge+ne,vt=qe+1;Q.push(Ge,qe,Ue,Ue,qe,vt)}let oe=[];for(let ue=0;ue<u;ue++)oe.push(ue);for(let ue=0;ue<y;ue++)oe.push(ue*ne+u);for(let ue=u;ue>0;ue--)oe.push(y*ne+ue);for(let ue=y;ue>0;ue--)oe.push(ue*ne);let le=E.length/3;oe.forEach(ue=>{E.push(E[ue*3],0,E[ue*3+2]),D.push(D[ue*2],D[ue*2+1]),W.push(1)});for(let ue=0;ue<oe.length;ue++){let Te=oe[ue],Ge=oe[(ue+1)%oe.length],Ue=le+ue,qe=le+(ue+1)%oe.length;Q.push(Te,Ge,Ue,Ge,qe,Ue)}let re=new Zt;return re.setAttribute("position",new et(E,3)),re.setAttribute("uv",new et(D,2)),re.setAttribute("aSkirt",new et(W,1)),re.setIndex(new ar(new Uint32Array(Q),1)),re}let ke=new $t(0,0,-1,-1);function Je(u,y){return new Ft({defines:Be.shadow?{TSHADOW:1}:{},uniforms:{...se,uHT:{value:u.tex},uCol:{value:u.ctex},uRect:{value:u.rect},uTexel:{value:new Ne(1/u.w,1/u.h)},uCell:{value:u.cell},uCut:{value:ke.clone()},uEdge:{value:y.edge||0},uFeather:{value:0},uWaveS:{value:y.waveS},uUrbS:{value:y.urbS},uShStep:{value:y.shStep},uShFloor:{value:y.shFloor??.4},uFeatherV:{value:7},uSkirtK:{value:y.edge?0:1},uWHT:{value:null},uWRect:{value:new $t(0,0,1,1)},uBlendW:{value:0},uSel:{value:new $t(0,0,0,-1)}},vertexShader:`uniform sampler2D uHT; uniform sampler2D uWHT; uniform vec4 uRect; uniform vec4 uWRect; uniform float uExag; uniform float uBlendW; uniform float uFeatherV; uniform float uSkirtK; attribute float aSkirt;
        varying vec2 vUv; varying vec3 vW; varying float vDepth;
        void main(){ vec2 uv0=uv; float h=max(texture2D(uHT,uv0).r,0.); vec2 xz=uRect.xy+uv0*uRect.zw;
          if(uBlendW>.5){ vec2 wuv=(xz-uWRect.xy)/uWRect.zw; float hw=max(texture2D(uWHT,wuv).r,0.); float e=min(min(uv0.x,1.-uv0.x)*uRect.z,min(uv0.y,1.-uv0.y)*uRect.w); h=mix(hw,h,smoothstep(0.,uFeatherV,e)); }
          vec3 p=vec3(xz.x, h*uExag-aSkirt*uSkirtK*(.25+uExag*.06), xz.y); vec4 mv=viewMatrix*vec4(p,1.); vDepth=-mv.z; vW=p; vUv=uv0; gl_Position=projectionMatrix*mv; }`,fragmentShader:`uniform sampler2D uHT; uniform sampler2D uCol; uniform vec4 uRect; uniform vec2 uTexel; uniform vec2 uCell; uniform vec4 uCut; uniform float uEdge; uniform float uFeather;
        uniform float uExag; uniform float uMix; uniform float uTime; uniform float uNight; uniform float uCloud; uniform float uFogD; uniform vec3 uFogCol;
        uniform vec3 uSunDir; uniform vec3 uSunCol; uniform vec3 uAmbTop; uniform vec3 uAmbBot; uniform vec3 uSkyTop; uniform vec3 uSkyHor;
        uniform float uGridS; uniform float uGridF; uniform float uContour; uniform float uWaveS; uniform float uUrbS; uniform float uShStep; uniform float uShFloor; uniform float uCamR; uniform vec4 uSel; uniform vec4 uIsl; uniform float uHoloK; uniform float uPaintK;
        varying vec2 vUv; varying vec3 vW; varying float vDepth;
        ${tt}
        float gl1(vec2 p, float s){ vec2 q=p/s; vec2 g=abs(fract(q-.5)-.5)/max(fwidth(q),vec2(1e-6)); return 1.-min(min(g.x,g.y),1.); }
        float cl1(float v, float s){ float q=v/s; float g=abs(fract(q-.5)-.5)/max(fwidth(q),1e-6); return 1.-min(g,1.); }
        void main(){
          if(vW.x<uIsl.x||vW.x>uIsl.z||vW.z<uIsl.y||vW.z>uIsl.w) discard;
          if(uCut.z>0. && vW.x>uCut.x && vW.x<uCut.x+uCut.z && vW.z>uCut.y && vW.z<uCut.y+uCut.w) discard;
          vec4 s=texture2D(uHT,vUv); float h=s.r; float cls=s.g;
          float water=smoothstep(.80,.92,cls); float urban=clamp(cls/.39,0.,1.)*(1.-smoothstep(.39,.42,cls));
          float hl=max(texture2D(uHT,vUv-vec2(uTexel.x,0.)).r,0.), hr=max(texture2D(uHT,vUv+vec2(uTexel.x,0.)).r,0.);
          float hu=max(texture2D(uHT,vUv-vec2(0.,uTexel.y)).r,0.), hd=max(texture2D(uHT,vUv+vec2(0.,uTexel.y)).r,0.);
          vec3 n=normalize(vec3(-(hr-hl)*uExag/(2.*uCell.x), 1., -(hd-hu)*uExag/(2.*uCell.y)));
          vec3 V=normalize(cameraPosition-vW); vec3 L=uSunDir;
          // ---------- REAL ----------
          vec3 alb=pow(texture2D(uCol,vUv).rgb, vec3(2.2));
          alb=alb*vec3(1.18,1.14,1.05);
          // painter's palette: richer greens/ochres, fields pushed toward wheat, shadows toward viridian
          { float al=dot(alb,vec3(.3,.59,.11)); alb=max(mix(vec3(al),alb,1.75),0.); alb=mix(alb, alb*vec3(1.25,1.08,.62), smoothstep(.05,.16,al)*.45); alb*=1.12;
            float fpat=smoothstep(.45,.75,fbm(vW.xz*(uWaveS*.18)+3.7)); alb=mix(alb, alb*vec3(1.75,1.3,.45)+vec3(.05,.03,0.), fpat*.6*uPaintK); }
          float ndl=max(dot(n,L),0.);
          float sh=1.;
          #ifdef TSHADOW
          if(L.y>0.02 && L.y<.75){ vec2 dir=normalize(L.xz); float tanA=L.y/max(length(L.xz),1e-3);
            for(int i=1;i<=14;i++){ float d=float(i*i)*uShStep; vec2 sxz=vW.xz+dir*d; vec2 suv=(sxz-uRect.xy)/uRect.zw;
              if(suv.x<0.||suv.y<0.||suv.x>1.||suv.y>1.) break; float hh=max(texture2D(uHT,suv).r,0.)*uExag; float ray=vW.y+d*tanA;
              sh=min(sh, smoothstep(-.03*d-.01, .03*d+.01, ray-hh)); } sh=uShFloor+(1.-uShFloor)*sh; }
          #endif
          float cloudN=fbm(vW.xz*(uWaveS*.06)+vec2(uTime*.004,uTime*.0025)); float cloudSh=1.-uCloud*.55*smoothstep(.42,.72,cloudN);
          vec3 amb=mix(uAmbBot,uAmbTop,n.y*.5+.5)*1.25+vec3(.035,.04,.05)*(1.-uNight*.85)+vec3(.10,.09,.07)*uPaintK*(1.-uNight*.7);
          vec3 lit=alb*(uSunCol*ndl*sh*cloudSh+amb);
          // water
          vec2 q=vW.xz*uWaveS; float tw=uTime*.22;
          float n1=vn(q+vec2(tw,tw*.6)), n2=vn(q*2.3-vec2(tw*.7,tw*1.1)), n3=vn(q*5.1+vec2(tw*1.3,-tw*.4));
          vec3 nw=normalize(vec3((n1-.5)*.22+(n3-.5)*.08, 1., (n2-.5)*.22-(n3-.5)*.06));
          float fres=.03+.97*pow(1.-max(dot(nw,V),0.),5.);
          vec3 R=reflect(-V,nw); vec3 sky=mix(uSkyHor,uSkyTop,clamp(R.y*1.6,0.,1.));
          float depth=clamp(-h*1.5,0.,1.);
          vec3 deep=mix(vec3(.02,.07,.09),vec3(.004,.02,.05),depth)*(uAmbTop*1.5+uSunCol*max(L.y,0.)*.4);
          vec3 spec=uSunCol*pow(max(dot(R,L),0.),220.)*3.5*sh + uSunCol*pow(max(dot(R,L),0.),18.)*.12;
          vec3 wat=mix(deep, pow(sky,vec3(2.2))*.9, fres)+spec*(1.-uNight*.8);
          lit=mix(lit,wat,water);
          // city lights at night
          float spark=vn(vW.xz/(uUrbS*.35))*vn(vW.xz/(uUrbS*.11)+7.);
          lit+=vec3(1.,.55,.22)*urban*uNight*(.25+1.6*spark*spark)*.9*(1.-water);
          vec3 real=pow(max(lit,0.),vec3(1./2.2));
          // ---------- SHADOW ----------
          float slope=1.-n.y;
          vec3 sb=vec3(.006,.016,.024)+vec3(.0,.045,.06)*ndl*sh+vec3(0.,.22,.30)*pow(slope,1.4)*.55;
          sb=mix(sb, vec3(.0,.012,.03)+vec3(0.,.03,.05)*(.5+.5*sin(vW.z/uGridS*40.-uTime*1.4)), water);
          vec3 holo=vec3(0.);
          float hm=h*1000.;
          float c1=cl1(hm,uContour)*(1.-water), c5=cl1(hm,uContour*5.)*(1.-water);
          holo+=vec3(0.,.75,.95)*c1*.16+vec3(.95,.72,.25)*c5*.42;
          float g1=gl1(vW.xz,uGridS), g10=gl1(vW.xz,uGridS*10.);
          holo+=vec3(0.,.55,.7)*(g1*(1.-uGridF)*.16+g10*.32);
          float coast=1.-smoothstep(0., fwidth(cls)*1.6+.004, abs(cls-.84));
          holo+=vec3(.2,.95,1.)*coast*1.25;
          float ug=gl1(vW.xz,uUrbS);
          holo+=vec3(1.,.17,.84)*urban*(.03+ug*.4)*(1.-water);
          // scan pulse from HQ
          float rr=length(vW.xz); float wv=fract(uTime*.05); holo+=vec3(0.,.9,1.)*exp(-abs(rr-wv*uCamR*3.)/(uCamR*.012))*(1.-wv)*.35;
          if(uSel.w>0.){ float d=length(vW.xz-uSel.xy); holo+=vec3(.95,.78,.35)*exp(-d/uSel.z)*.35; }
          vec3 shadow=sb+holo;
          float rw=smoothstep(.3,1.,uMix), hw=smoothstep(0.,.55,uMix);
          vec3 c=mix(real,sb,rw)+holo*mix(.10,1.,hw)*uHoloK+vec3(.15,.9,1.)*coast*(1.-hw)*.12;
          float f=1.-exp(-vDepth*uFogD);
          float ea=1.;
          if(uFeather>0.){ float e=min(min(vUv.x,1.-vUv.x)*uRect.z,min(vUv.y,1.-vUv.y)*uRect.w); ea=smoothstep(0.,uFeather,e); }
          if(uEdge>0.){ float e=min(min(vUv.x,1.-vUv.x)*uRect.z,min(vUv.y,1.-vUv.y)*uRect.w); f=max(f,1.-smoothstep(0.,uEdge,e)); }
          gl_FragColor=vec4(mix(c,uFogCol,f),ea);
        }`,extensions:{derivatives:!0}})}function Ve(u,y,E){let D=new Vt(Le(y[0],y[1]),Je(u,E));return D.frustumCulled=!1,D.renderOrder=-5,he.add(D),u.mesh=D,u.o=E,D}function ut(){for(let u of["valley","west"]){let y=gt[u];if(!y||!y.mesh)continue;let E=u==="valley"?Be.vSeg:Be.wSeg;y.mesh.geometry.dispose(),y.mesh.geometry=Le(E[0],E[1]),y.mesh.material.defines=Be.shadow?{TSHADOW:1}:{},y.mesh.material.needsUpdate=!0}rt(),Zo(),ku(),J&&(J.visible=!!Be.clouds)}let je=[];function Ct(u,y){let E=new On;he.add(E);for(let[D,W,Q,ne]of y){let oe=u.meta.layers[D];if(!oe||!oe.length)continue;let le=[],re=[],ue=z(W);for(let qe of oe)for(let vt=0;vt+5<qe.length;vt+=3)le.push(qe[vt],0,qe[vt+1],qe[vt+3],0,qe[vt+4]),re.push(qe[vt+2],qe[vt+5]);let Te=new Zt;Te.setAttribute("position",new et(le,3)),Te.setAttribute("aH",new et(re,1));let Ge=new Ft({uniforms:{uExag:se.uExag,uMix:se.uMix,uFogD:se.uFogD,uTime:se.uTime,uLift:{value:.05},uVis:{value:1},uCut:{value:ke.clone()},uIsl:se.uIsl,uRealA:{value:Q},uShadowA:{value:ne},uColor:{value:ue},uPulse:{value:D==="hwy126"?1:0}},transparent:!0,depthWrite:!1,blending:Pn,vertexShader:`attribute float aH; uniform float uExag; uniform float uLift; uniform vec4 uCut; varying float vDepth; varying float vCut; varying vec2 vXZ;
          void main(){ vec3 p=vec3(position.x, aH/1000.*uExag+uLift, position.z); vCut=0.; if(uCut.z>0.&&p.x>uCut.x&&p.x<uCut.x+uCut.z&&p.z>uCut.y&&p.z<uCut.y+uCut.w) vCut=1.;
            vXZ=p.xz; vec4 mv=viewMatrix*vec4(p,1.); vDepth=-mv.z; gl_Position=projectionMatrix*mv; }`,fragmentShader:`uniform vec3 uColor; uniform float uRealA; uniform float uShadowA; uniform float uMix; uniform float uVis; uniform float uFogD; uniform float uPulse; uniform float uTime;
          varying float vDepth; varying float vCut; varying vec2 vXZ; uniform vec4 uIsl;
          void main(){ if(vCut>.5) discard; if(vXZ.x<uIsl.x||vXZ.x>uIsl.z||vXZ.y<uIsl.y||vXZ.y>uIsl.w) discard; float a=mix(uRealA,uShadowA,uMix)*uVis*(1.-(1.-exp(-vDepth*uFogD))*.9);
            if(uPulse>0.){ a*=.6+.9*pow(.5+.5*sin(length(vXZ)*.9-uTime*2.2),6.); }
            gl_FragColor=vec4(uColor,a); }`}),Ue=new Hi(Te,Ge);Ue.frustumCulled=!1,Ue.renderOrder=2,E.add(Ue),je.push({m:Ge,t:u.name,layer:D})}return E}let At=(()=>{let u=I(7),y=[];for(let E=0;E<18;E++){let D=E<8,W=(D?u():(E-8)/10+u()*.08)*Math.PI*2,Q=D?.12+u()*.7:-(.12+u()*.45),ne=Math.sqrt(1-Q*Q);y.push(new $t(Math.cos(W)*ne,Q,Math.sin(W)*ne,D?.55+u()*.7:.35+u()*.4))}return y})(),V={fog:se.uFogCol,top:{value:z("#020409")},hor:{value:z("#0a2230")},glow:{value:z("#e8b53a")},glowDir:{value:new B(.4,.1,-.9).normalize()},glowAmt:{value:.2},sunDisc:{value:1},uMix:se.uMix,uTime:se.uTime,uStars:{value:At},uStarA:{value:0},uPaint:{value:1}},M=new Vt(new ca(1,48,24),new Ft({uniforms:V,side:Bn,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD; void main(){ vD=normalize(position); vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:`uniform vec3 fog; uniform vec3 top; uniform vec3 hor; uniform vec3 glow; uniform vec3 glowDir; uniform float glowAmt; uniform float sunDisc; uniform float uTime; uniform vec4 uStars[18]; uniform float uStarA; uniform float uPaint; uniform float uMix; varying vec3 vD;
      ${tt}
      vec2 mp(vec3 d){ return d.xz/(abs(d.y)+1.15)*3.2; }
      void main(){ vec3 d=normalize(vD); float y=max(d.y,0.); vec3 c=mix(hor,top,pow(y,.5)); float g=max(dot(d,glowDir),0.);
        c+=glow*(pow(g,5.)*.45+pow(g,48.)*.7)*glowAmt*(1.-y*.5);
        float below=smoothstep(.02,-.10,d.y);
        vec3 voidC=mix(vec3(.035,.06,.17), vec3(.02,.03,.09), smoothstep(-.1,-.8,d.y));
        c=mix(c, voidC, below);
        if(uPaint>.5){
          vec2 p=mp(d); float t=uTime;
          float psi=fbm(p*.55+vec2(t*.012,-t*.008))*2.6+fbm(p*1.3-vec2(t*.02,t*.01))*.7;
          float halo=0., core=0., ring=0.;
          for(int i=0;i<18;i++){ vec4 s=uStars[i]; if((s.y>0.)!=(d.y>0.)) continue; vec2 q=p-mp(s.xyz); float r=length(q);
            psi+=s.w*.55*log(r+.06)+.12*sin(atan(q.y,q.x)*2.-t*.25)*exp(-r*2.);
            float vis = s.y>0. ? uStarA : .8;
            core+=exp(-r*r*260./(s.w*s.w))*vis; halo+=exp(-r*6./s.w)*vis; ring+=pow(.5+.5*sin(r*46./s.w-t*1.1),5.)*exp(-r*3.6/s.w)*vis; }
          // the sun gets the big painted halo
          { vec2 q=p-mp(glowDir); float r=length(q); float sv=sunDisc*step(0.,glowDir.y)*step(0.,d.y);
            psi+=.7*log(r+.08)*sv; core+=exp(-r*r*40.)*sv*1.6; halo+=exp(-r*2.2)*sv*.9; ring+=pow(.5+.5*sin(r*22.-t*.8),4.)*exp(-r*1.8)*sv*.9; }
          float b=sin(psi*7.5+vn(p*5.)*1.1);
          float dash=smoothstep(.30,.62,vn(p*vec2(9.,9.)+psi*2.2));
          float st=smoothstep(.15,.85,b)*dash;
          vec3 lightS=mix(c*1.5+vec3(.05,.07,.12), vec3(.62,.74,.95), .25*(1.-below));
          lightS=mix(lightS, mix(vec3(.20,.36,.78),vec3(.42,.62,.86),vn(p*2.3)), below*.8);
          c=mix(c*(.86+.14*b), lightS, st*mix(.55,.7,below));
          c=mix(c, c*vec3(.85,.95,1.2), (1.-y)*.15);
          vec3 yel=vec3(1.,.84,.38), cream=vec3(1.,.96,.78);
          c+=yel*(halo*.42+ring*.5)+cream*min(core,1.2);
        } else {
          c+=vec3(1.,.95,.85)*smoothstep(.9994,.9998,g)*sunDisc*2.;
        }
        c=mix(c, fog, exp(-abs(d.y)*14.)*.6); gl_FragColor=vec4(c,1.); }`}));M.frustumCulled=!1,M.renderOrder=-20,he.add(M);let S=(()=>{let u=I(42),y=[],E=[],D=[];for(let Q=0;Q<(be?900:1600);Q++){let ne=u()*Math.PI*2,oe=.03+Math.pow(u(),.8)*.97,le=Math.sqrt(1-oe*oe);y.push(Math.cos(ne)*le,oe,Math.sin(ne)*le);let re=z(u()>.86?"#f6d98a":u()>.62?"#9ff6ff":"#e6ecf3");E.push(re.r,re.g,re.b),D.push(u()*u())}let W=new Zt;return W.setAttribute("position",new et(y,3)),W.setAttribute("color",new et(E,3)),W.setAttribute("aS",new et(D,1)),W})(),H=new Ft({uniforms:{uA:{value:0},uTime:se.uTime,uPx:{value:1}},transparent:!0,depthWrite:!1,depthTest:!1,blending:Pn,vertexShader:`attribute vec3 color; attribute float aS; uniform float uTime; uniform float uPx; varying vec3 vC; varying float vA;
      void main(){ vC=color; vA=.35+.65*aS; vA*=.75+.25*sin(uTime*(.6+aS*2.)+position.x*40.); vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position=p.xyww; gl_PointSize=(1.2+aS*2.6)*uPx; }`,fragmentShader:"uniform float uA; varying vec3 vC; varying float vA; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; gl_FragColor=vec4(vC, pow(1.-d,1.6)*vA*uA); }"}),$=new bi(S,H);$.frustumCulled=!1,$.renderOrder=-19,he.add($);let J=new Vt(new ks(1,1).rotateX(-Math.PI/2),new Ft({uniforms:{uTime:se.uTime,uCloud:se.uCloud,uSunCol:se.uSunCol,uAmbTop:se.uAmbTop,uFogCol:se.uFogCol,uFogD:se.uFogD,uMix:se.uMix,uA:{value:1}},transparent:!0,depthWrite:!1,side:Tn,vertexShader:"varying vec3 vW; varying float vDepth; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vec4 mv=viewMatrix*w; vDepth=-mv.z; gl_Position=projectionMatrix*mv; }",fragmentShader:`uniform float uTime; uniform float uCloud; uniform vec3 uSunCol; uniform vec3 uAmbTop; uniform vec3 uFogCol; uniform float uFogD; uniform float uMix; uniform float uA; varying vec3 vW; varying float vDepth; ${tt}
      void main(){ vec2 p=vW.xz*.035+vec2(uTime*.004,uTime*.0025); float n=fbm(p)*.75+fbm(p*3.1+5.)*.25; float cov=mix(.72,.36,uCloud);
        float a=smoothstep(cov,cov+.22,n)*(.22+.4*uCloud)*uA; vec3 c=mix(uAmbTop*1.4+uSunCol*.55, vec3(.25,.8,1.)*.25, uMix*.6);
        float f=1.-exp(-vDepth*uFogD); gl_FragColor=vec4(mix(c,uFogCol,f*.7), a*(1.-f*.6)); }`}));J.frustumCulled=!1,J.renderOrder=6,J.visible=!!Be.clouds,he.add(J);let De=new Vt(new ks(1,1).rotateX(-Math.PI/2),new Ft({uniforms:{uFogCol:se.uFogCol,uFogD:se.uFogD,uMix:se.uMix,uGridS:se.uGridS},vertexShader:"varying vec3 vW; varying float vDepth; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vec4 mv=viewMatrix*w; vDepth=-mv.z; gl_Position=projectionMatrix*mv; }",fragmentShader:`uniform vec3 uFogCol; uniform float uFogD; uniform float uMix; uniform float uGridS; varying vec3 vW; varying float vDepth;
      float gl1(vec2 p, float s){ vec2 q=p/s; vec2 g=abs(fract(q-.5)-.5)/max(fwidth(q),vec2(1e-6)); return 1.-min(min(g.x,g.y),1.); }
      void main(){ float f=1.-exp(-vDepth*uFogD*.8); vec3 c=uFogCol+vec3(0.,.5,.65)*gl1(vW.xz,uGridS*10.)*.10*uMix*(1.-f); gl_FragColor=vec4(c,1.); }`,extensions:{derivatives:!0}}));De.frustumCulled=!1,De.renderOrder=-15,De.position.y=-.6,he.add(De);let ee="float fogF(){ return 1.-exp(-uFogDensity*uFogDensity*vDepth*vDepth); }",Ae="uniform float uTime; uniform vec3 uFogColor; uniform float uFogDensity; uniform vec3 uSky; uniform float uRise; varying float vDepth;",L="p.y = p.y*uRise - (1.-uRise)*14.;",b=new Yt,j=new B,ye=new B,ve=new Rt;class Fe{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[],this.lit=[],this.seed=[],this.bob=[],this.glow=[]}add(y,E,D){let W=y.index?y.toNonIndexed():y,Q=W.attributes.position,ne=W.attributes.normal,oe=W.attributes.uv;ve.getNormalMatrix(E);let le=z(D.color||"#000");for(let re=0;re<Q.count;re++){j.fromBufferAttribute(Q,re).applyMatrix4(E),this.pos.push(j.x,j.y,j.z),ye.fromBufferAttribute(ne,re).applyMatrix3(ve).normalize(),this.nor.push(ye.x,ye.y,ye.z);let ue=-1,Te=-1;D.win&&oe&&Math.abs(ne.getY(re))<.5&&(ue=oe.getX(re)*D.win[0],Te=oe.getY(re)*D.win[1]),this.uv.push(ue,Te),this.col.push(le.r,le.g,le.b),this.lit.push(D.lit||0),this.seed.push(D.seed||0),this.bob.push(D.bob||0),this.glow.push(D.glow||0)}return this}geo(){let y=new Zt;return y.setAttribute("position",new et(this.pos,3)),y.setAttribute("normal",new et(this.nor,3)),y.setAttribute("uv",new et(this.uv,2)),y.setAttribute("color",new et(this.col,3)),y.setAttribute("aLit",new et(this.lit,1)),y.setAttribute("aSeed",new et(this.seed,1)),y.setAttribute("aBob",new et(this.bob,1)),y.setAttribute("aGlow",new et(this.glow,1)),y.computeBoundingSphere(),y}}class He{constructor(){this.pos=[],this.col=[],this.a=[],this.dist=[],this.seed=[],this.bob=[]}seg(y,E,D){let W=z(D.color);this.pos.push(y.x,y.y,y.z,E.x,E.y,E.z),this.col.push(W.r,W.g,W.b,W.r,W.g,W.b),this.a.push(D.a,D.a),this.dist.push(0,y.distanceTo(E)),this.seed.push(D.seed||0,D.seed||0),this.bob.push(D.bob||0,D.bob||0)}box(y,E,D,W,Q,ne,oe){let le=y-W/2,re=y+W/2,ue=D-ne/2,Te=D+ne/2,Ge=E+Q,Ue=(vt,ot,ht)=>new B(vt,ot,ht),qe=[Ue(le,E,ue),Ue(re,E,ue),Ue(re,E,Te),Ue(le,E,Te),Ue(le,Ge,ue),Ue(re,Ge,ue),Ue(re,Ge,Te),Ue(le,Ge,Te)];[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].forEach(([vt,ot])=>this.seg(qe[vt],qe[ot],oe))}circle(y,E,D,W,Q,ne){for(let oe=0;oe<Q;oe++){let le=oe/Q*Math.PI*2,re=(oe+1)/Q*Math.PI*2;this.seg(new B(y+Math.cos(le)*W,E,D+Math.sin(le)*W),new B(y+Math.cos(re)*W,E,D+Math.sin(re)*W),ne)}}geo(){let y=new Zt;return y.setAttribute("position",new et(this.pos,3)),y.setAttribute("color",new et(this.col,3)),y.setAttribute("aA",new et(this.a,1)),y.setAttribute("aDist",new et(this.dist,1)),y.setAttribute("aSeed",new et(this.seed,1)),y.setAttribute("aBob",new et(this.bob,1)),y.computeBoundingSphere(),y}}class xe{constructor(){this.pos=[],this.col=[],this.size=[],this.seed=[],this.bob=[],this.blink=[]}add(y,E,D,W,Q,ne={}){let oe=z(W);this.pos.push(y,E,D),this.col.push(oe.r,oe.g,oe.b),this.size.push(Q),this.seed.push(ne.seed??Math.random()),this.bob.push(ne.bob||0),this.blink.push(ne.blink||0)}geo(){let y=new Zt;return y.setAttribute("position",new et(this.pos,3)),y.setAttribute("color",new et(this.col,3)),y.setAttribute("aSize",new et(this.size,1)),y.setAttribute("aSeed",new et(this.seed,1)),y.setAttribute("aBob",new et(this.bob,1)),y.setAttribute("aBlink",new et(this.blink,1)),y.computeBoundingSphere(),y}}let we="p.y += aBob*sin(uTime*.6+aSeed*6.2831)*.45;",$e="vec3 sd=normalize(vec3(.45,.75,.35));";function at(u,y="#0a1418"){return new Ft({uniforms:{...Qe,uRise:u,uBase:{value:z(y)},uSunDir:se.uSunDir,uSunCol:se.uSunCol,uNight:se.uNight,uMix:se.uMix},vertexShader:`${Ae} attribute float aLit; attribute float aSeed; attribute float aBob; attribute float aGlow; attribute vec3 color;
        varying vec3 vCol; varying float vLit; varying vec2 vUv; varying vec3 vN; varying float vY; varying float vSeed; varying float vGlow;
        void main(){ vec3 p=position; vec3 nn=normal; float sd=aSeed;
          #ifdef USE_INSTANCING
          p=(instanceMatrix*vec4(p,1.)).xyz; nn=mat3(instanceMatrix)*nn; sd=fract(instanceMatrix[3].x*.0713+instanceMatrix[3].z*.0391);
          #endif
          vY=p.y; ${L} p.y += aBob*sin(uTime*.6+sd*6.2831)*.45;
          vec4 mv=modelViewMatrix*vec4(p,1.); vDepth=-mv.z; vN=normalize(mat3(modelMatrix)*nn); vCol=color; vLit=aLit; vUv=uv; vSeed=sd; vGlow=aGlow;
          gl_Position=projectionMatrix*mv; }`,fragmentShader:`${Ae} uniform vec3 uBase; uniform vec3 uSunDir; uniform vec3 uSunCol; uniform float uNight; uniform float uMix; varying vec3 vCol; varying float vLit; varying vec2 vUv; varying vec3 vN; varying float vY; varying float vSeed; varying float vGlow; ${ee}
        float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
        void main(){ vec3 n=normalize(vN);
          float d=.28+.5*max(dot(n,normalize(vec3(.45,.75,.35))),0.)+.35*max(dot(n,uSunDir),0.)*(1.-uNight);
          vec3 col=uBase*d+uSky*(.10+.30*max(n.y,0.))+uSky*.05+uBase*uSunCol*max(dot(n,uSunDir),0.)*.4;
          // painted landmark: lime-plaster walls, terracotta / ultramarine roofs, sunlit like the land; Shadow twin keeps the dark neon
          { float ps=fract(vSeed*7.31); vec3 wall= ps<.3?vec3(.80,.56,.24): ps<.55?vec3(.68,.34,.22): ps<.8?vec3(.26,.36,.68): vec3(.44,.56,.38); vec3 roof=mix(vec3(.74,.32,.16),vec3(.20,.30,.66),step(.5,fract(vSeed*13.7)));
            vec3 alb=mix(wall,roof,smoothstep(.6,.85,n.y)); if(vGlow<-.5) alb=vCol; float sun=max(dot(n,uSunDir),0.);
            vec3 pc=alb*(.30+.22*max(n.y,0.)+uSunCol*sun*.75)*(1.-uNight*.55)+alb*uSky*.7;
            col=mix(pc*.85,col,smoothstep(.25,.95,uMix)); }
          if(vUv.x>=0.){ vec2 c=floor(vUv), f=fract(vUv); vec2 aa=max(fwidth(vUv),vec2(1e-4));
            float wx=smoothstep(.16-aa.x,.16+aa.x,f.x)-smoothstep(.84-aa.x,.84+aa.x,f.x);
            float wy=smoothstep(.22-aa.y,.22+aa.y,f.y)-smoothstep(.78-aa.y,.78+aa.y,f.y);
            float sq=floor(vSeed*61.+.5); float h=h21(c+vec2(sq*7.,sq*3.)); float on=step(.28,h);
            float fl=.82+.18*sin(uTime*(.3+h*1.7)+h*40.);
            float w=wx*wy*on*(.35+.65*fract(h*9.17))*fl;
            float far=1.-smoothstep(.10,.28,max(aa.x,aa.y)); w=mix(.30,w,far);
            col+=vCol*w*vLit*mix(.7,1.55,smoothstep(.25,.95,uMix)); }
          col+=vCol*max(vGlow,0.);
          col+=vCol*vLit*.20*exp(-max(vY,0.)*.42);
          col=mix(col,uFogColor,fogF()); gl_FragColor=vec4(col,.3); }`})}function _(u,y={}){return new Ft({uniforms:{...Qe,uRise:u,uDash:{value:y.dash?1:0},uFlick:{value:y.flick||0},uBoost:{value:y.boost||1}},transparent:!0,depthWrite:!1,blending:Pn,vertexShader:`${Ae} attribute vec3 color; attribute float aA; attribute float aDist; attribute float aSeed; attribute float aBob; varying vec3 vCol; varying float vA; varying float vDist; varying float vSeed;
        void main(){ vec3 p=position; ${L} ${we} vec4 mv=modelViewMatrix*vec4(p,1.); vDepth=-mv.z; vCol=color; vA=aA; vDist=aDist; vSeed=aSeed; gl_Position=projectionMatrix*mv; }`,fragmentShader:`${Ae} uniform float uDash; uniform float uFlick; uniform float uBoost; uniform float uGlowK; varying vec3 vCol; varying float vA; varying float vDist; varying float vSeed; ${ee}
        void main(){ float a=vA*uBoost; if(uDash>.5) a*=.25+.75*step(.42,fract(vDist*.55-uTime*.35));
          if(uFlick>0.){ float g=step(.86,fract(sin(floor(uTime*6.)*1.37+floor(vSeed*61.+.5)*7.13)*43758.5)); a*=1.-uFlick*g*.8; a*=.75+.25*sin(uTime*1.3+vSeed*20.); }
          gl_FragColor=vec4(vCol, a*uRise*uGlowK*(1.-fogF()*.9)); }`})}function U(u,y,E={}){return new Ft({uniforms:{...Qe,uRise:u,uPS:y,uDrift:{value:E.drift||0},uSoft:{value:E.soft||2.2},uAlpha:{value:(E.alpha||1)*.6},uMax:{value:E.max||320}},transparent:!0,depthWrite:!1,blending:Pn,vertexShader:`${Ae} uniform float uScale; uniform float uPS; uniform float uDrift; uniform float uMax; uniform float uGlowK; attribute vec3 color; attribute float aSize; attribute float aSeed; attribute float aBob; attribute float aBlink; varying vec3 vCol; varying float vA;
        void main(){ vec3 p=position; ${L} ${we}
          if(uDrift>0.){ p+=vec3(sin(uTime*.11+aSeed*20.)*3.,sin(uTime*.19+aSeed*11.)*.7,cos(uTime*.09+aSeed*7.)*3.)*uDrift; }
          vec4 mv=modelViewMatrix*vec4(p,1.); vDepth=-mv.z;
          gl_PointSize=clamp(aSize*uPS*uScale/max(-mv.z,.001),0.,uMax*uGlowK*uGlowK);
          vA=1.; if(aBlink>0.) vA=.25+.75*pow(.5+.5*sin(uTime*aBlink+aSeed*6.2831),3.);
          vA*=uRise; vCol=color; gl_Position=projectionMatrix*mv; }`,fragmentShader:`${Ae} uniform float uSoft; uniform float uAlpha; uniform float uGlowK; varying vec3 vCol; varying float vA; ${ee}
        void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; float a=pow(1.-d,uSoft); a+=pow(max(1.-d*2.6,0.),2.)*.8;
          gl_FragColor=vec4(vCol, a*vA*uAlpha*uGlowK*(1.-fogF()*.85)); }`})}let N=new Us(1,1,1).translate(0,.5,0).toNonIndexed(),q=new Mi(1,.93,.9,12,1).toNonIndexed(),fe=(()=>{let u=new Fs(.93,5.2,10,3).rotateX(Math.PI).toNonIndexed(),y=u.attributes.position;for(let E=0;E<y.count;E++){let D=y.getX(E),W=y.getY(E),Q=y.getZ(E),ne=Math.sin(Math.round(D*50)*12.9898+Math.round(Q*50)*78.233+Math.round(W*50)*3.1)*43758.5453%1,oe=1+Math.abs(ne)*.28*(1-Math.abs(W)/2.6*.3);y.setXYZ(E,D*oe,W,Q*oe)}return u.computeVertexNormals(),u})(),te=(u,y,E,D,W,Q,ne=0)=>b.compose(new B(u,y,E),new _i().setFromAxisAngle(new B(0,1,0),ne),new B(D,W,Q)).clone(),Ee=3.6;function pe(u,y,E,D,W,Q,ne,oe,le){let re=Math.cos(oe),ue=Math.sin(oe),Te=(ot,ht,Wt)=>new B(y+ot*re+Wt*ue,ht,D-ot*ue+Wt*re),Ge=W/2,Ue=ne/2,qe=E+Q,vt=[Te(-Ge,E,-Ue),Te(Ge,E,-Ue),Te(Ge,E,Ue),Te(-Ge,E,Ue),Te(-Ge,qe,-Ue),Te(Ge,qe,-Ue),Te(Ge,qe,Ue),Te(-Ge,qe,Ue)];[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].forEach(([ot,ht])=>u.seg(vt[ot],vt[ht],le))}function Oe(u,y,E,D,W,Q,ne,oe,le){let re=Math.cos(oe),ue=Math.sin(oe),Te=(ht,Wt,pt)=>new B(y+ht*re+pt*ue,Wt,D-ht*ue+pt*re),Ge=W/2,Ue=ne/2,qe=Math.max(2,Math.round(Q/1.6)),vt=Q/qe,ot=[[-Ge,-Ue],[0,-Ue],[Ge,-Ue],[Ge,0],[Ge,Ue],[0,Ue],[-Ge,Ue],[-Ge,0]];ot.forEach(([ht,Wt])=>u.seg(Te(ht,E,Wt),Te(ht,E+Q,Wt),le));for(let ht=0;ht<=qe;ht++){let Wt=E+ht*vt;for(let pt=0;pt<8;pt++){let[vn,rn]=ot[pt],[Fi,pi]=ot[(pt+1)%8];u.seg(Te(vn,Wt,rn),Te(Fi,Wt,pi),{...le,a:le.a*(ht===qe?1:.8)})}}for(let ht=0;ht<qe;ht++){let Wt=E+ht*vt;for(let pt=0;pt<8;pt+=2){let[vn,rn]=ot[pt],[Fi,pi]=ot[(pt+1)%8];(ht+pt/2)%2?u.seg(Te(vn,Wt,rn),Te(Fi,Wt+vt,pi),{...le,a:le.a*.55}):u.seg(Te(Fi,Wt,pi),Te(vn,Wt+vt,rn),{...le,a:le.a*.55})}}}function Ce(u,y,E,D,W,Q,ne,oe){let le=Math.max(3,Math.round(Q/1.2)),re=Q/le,ue=W*.9;for(let Te=0;Te<le;Te++){let Ge=E+Te*re;u.seg(new B(y-ue,Ge,D),new B(y+ue,Ge+re,D),oe),u.seg(new B(y,Ge,D-ue),new B(y,Ge+re,D+ue),oe)}}let ze=(()=>{let u=new Os;return u.moveTo(-1,0),u.lineTo(1,0),u.lineTo(0,1),u.closePath(),new pr(u,{depth:1,bevelEnabled:!1}).translate(0,0,-.5).rotateY(Math.PI/2)})(),yt=new Fs(1,1,4,1).rotateY(Math.PI/4).translate(0,.5,0).toNonIndexed(),Ot=(()=>{let u=new Os;return u.moveTo(-1.1,-.25),u.lineTo(1.1,-.25),u.absarc(1.25,-.42,.36,Math.PI*.85,Math.PI*.1,!1),u.absarc(1.25,.42,.36,-Math.PI*.1,-Math.PI*.85+Math.PI*2,!1),u.lineTo(1.1,.25),u.lineTo(-1.1,.25),u.absarc(-1.25,.42,.36,Math.PI*.15,Math.PI*1.1,!1),u.absarc(-1.25,-.42,.36,Math.PI*.9,Math.PI*1.85,!1),u.closePath(),new pr(u,{depth:.14,bevelEnabled:!1}).center()})(),cn=new Ft({uniforms:{...Qe,uRise:Pe.built,uMix:se.uMix},transparent:!0,depthWrite:!1,side:Tn,vertexShader:`${Ae} varying vec3 vN; varying vec3 vV; varying float vY; void main(){ vec4 w=modelMatrix*vec4(position,1.); vec4 mv=viewMatrix*w; vDepth=-mv.z; vY=position.y; vN=normalize(mat3(modelMatrix)*normal); vV=normalize(cameraPosition-w.xyz); gl_Position=projectionMatrix*mv; }`,fragmentShader:`${Ae} uniform float uMix; varying vec3 vN; varying vec3 vV; varying float vY; ${ee} void main(){ float f=pow(1.-abs(dot(normalize(vN),vV)),2.2);
      float rib=pow(.5+.5*sin(atan(vN.z,vN.x)*12.),18.)+pow(.5+.5*sin(vY*3.2),24.);
      vec3 c=mix(vec3(.55,.85,.95),vec3(.2,.9,1.),uMix)*(.25+f*1.3)+vec3(1.,.97,.85)*rib*.55; float a=(.18+f*.6+rib*.45)*uRise;
      gl_FragColor=vec4(mix(c,uFogColor,fogF()*.6),a*(1.-fogF()*.8)); }`});function In(u,y,E,D,W,Q,ne,oe){let le=y.x,re=y.z,ue=(Te,Ge={})=>({color:Te,glow:-1,seed:ne,...Ge});if(u==="schoolhouse")return D.add(N,te(le,0,re,9,.6,6.4),ue("#6b5b4a")),D.add(N,te(le,.6,re,8.4,4.6,5.8),ue("#b4432c",{lit:.9,win:[4.2,1.3]})),D.add(ze,te(le,5.2,re,9.2,2.6,3.4),ue("#3a4f86")),D.add(N,te(le+0,.6,re+2.95,1.6,3,.25),ue("#f1e6c8")),D.add(N,te(le-2.2,7.1,re,1.6,2.4,1.6),ue("#f1e6c8")),D.add(yt,te(le-2.2,9.5,re,1.4,1.9,1.4),ue("#c0582f")),D.add(N,te(le+5.6,0,re+1.5,.22,13.5,.22),ue("#e9dcc0")),D.add(Ot,te(le+7.6,12,re+1.5,1.7,1.7,2.5),ue("#fff3d6")),W.box(le,.6,re,8.4,4.6,5.8,{color:"#f6d98a",a:.3,seed:ne}),Q.add(le+7.6,12,re+1.5,"#fff1c4",16,{seed:ne,blink:.9}),Q.add(le,1,re+3.4,"#ffd27a",18,{seed:ne}),13.2;if(u==="aquarium"){D.add(new Mi(1,1.08,1,28,1).translate(0,.5,0).toNonIndexed(),te(le,0,re,6.6,.9,6.6),ue("#7d7468")),D.add(new ra(1,40).rotateX(-Math.PI/2).toNonIndexed(),te(le,.92,re,6.1,1,6.1),ue("#1d7f9a",{lit:0}));for(let Ge=0;Ge<7;Ge++){let Ue=Ge/7*6.283+ne*6,qe=3.6+Ge%3*.7;D.add(new Bs(1,0),te(le+Math.cos(Ue)*qe,1,re+Math.sin(Ue)*qe,.7+Ge%2*.3,.55,.8),ue(Ge%2?"#5c4f6e":"#8a5a3c"))}for(let Ge=0;Ge<4;Ge++){let Ue=new ua(1.2+Ge*.25,.22-Ge*.03,6,18,Math.PI*(1.1-Ge*.12)).toNonIndexed(),qe=Ge*1.6+.4;D.add(Ue,b.compose(new B(le+Math.cos(qe)*1.4,1.6+Ge*.55,re+Math.sin(qe)*1.4),new _i().setFromEuler(new Yn().rotation.set(Math.PI/2+Ge*.4,qe,Ge)),new B(1,1,1)).clone(),ue("#e0563a"))}let Te=new Vt(new ca(5.6,36,16,0,Math.PI*2,0,Math.PI/2),cn);return Te.position.set(le,.9,re),Te.renderOrder=4,oe.push([E,Te]),W.circle(le,.95,re,5.6,48,{color:"#bff6ff",a:.6,seed:ne}),Q.add(le,6.6,re,"#bff6ff",20,{seed:ne,blink:.7}),Q.add(le,1.4,re,"#4de8ff",26,{seed:ne}),7.4}return 8}function an(u,y={}){let E=new On;he.add(E);let D={value:1},W={built:new On,prototype:new On,idea:new On};Object.values(W).forEach(Re=>E.add(Re));let Q={built:new Fe,prototype:new Fe,idea:new Fe},ne={built:new He,prototype:new He,idea:new He},oe=new He,le=new He,re=new Fe,ue={built:new xe,prototype:new xe,idea:new xe},Te=new xe,Ge=[],Ue=[],qe=[],vt=[];for(let Re of u){let St=I(Re.seed),Lt=Re.p,Nt=Lt.tone||"unclear",An=g[Nt]||g.unclear,bn=Math.max(0,1-A(Lt.updated)/20),Un=Re.district==="games"&&!y.ground,un=Un?1:0,Qt=St(),on=Un?Ee+.45:0,mi=Math.atan2(Re.z,Re.x)+(St()-.5)*.3,Qn=Re.lane,Oi=Un?2.6+St()*.8:3.4+St()*1.6,Fn=Un?7+bn*5+St()*3:10+bn*9+St()*6+((Lt.links||[]).length?2:0);if(Qn==="idea"&&(Fn*=.8),Re.h=Fn,Re.by=on,Re.top=on+Fn,Re.games=Un,Un){let sn=4.4+St()*1.2;Q[Qn].add(q,te(Re.x,Ee,Re.z,sn,1,sn,St()*6),{color:"#2a1d44",glow:.1,seed:Qt,bob:un}),Q[Qn].add(fe,te(Re.x,Ee-3,Re.z,sn,1,sn,St()*6),{color:"#3a2466",glow:.05,seed:Qt,bob:un}),ne[Qn].circle(Re.x,Ee+.46,Re.z,sn+.05,24,{color:Qn==="idea"?"#9aa3ae":"#b48cff",a:Qn==="idea"?.25:.7,seed:Qt,bob:un}),ue[Qn].add(Re.x,Ee-4.2,Re.z,"#b48cff",10,{seed:Qt,bob:un})}if(y.ground&&ne[Qn].circle(Re.x,.15,Re.z,y.landmark?7.5:Oi*.95,28,{color:m[Qn],a:.55,seed:Qt}),y.landmark){Re.top=In(y.landmark,Re,Qn,Q[Qn],ne[Qn],ue[Qn],Qt,vt);continue}if(Qn==="built")if(Un)Q.built.add(N,te(Re.x,on,Re.z,Oi,1.6,Oi,mi),{color:An,lit:1,win:[Oi/1.1,1.6/1.4],seed:Qt,bob:un}),ne.built.box(Re.x,on,Re.z,Oi,1.6,Oi,{color:"#7ef4ff",a:.35,seed:Qt,bob:un}),Ue.push({x:Re.x,y:on+1.6+3.6,z:Re.z,s:1.3+bn*.5,c:v[Nt]||v.live,sd:Qt}),ue.built.add(Re.x,on+5.2,Re.z,v[Nt]||v.live,22,{seed:Qt,bob:un,blink:.9}),Re.top=on+9;else{let sn=0,ri=Oi,ai=Oi*(.75+St()*.4),gi=2+Math.floor(St()*2.5);for(let ji=0;ji<gi;ji++){let fs=ji===gi-1?Fn-sn:Fn*(ji===0?.45+St()*.15:.25+St()*.1);Q.built.add(N,te(Re.x,sn,Re.z,ri,fs,ai,mi),{color:An,lit:1,win:[ri/1.1,fs/1.45],seed:Qt}),pe(ne.built,Re.x,sn,Re.z,ri,fs,ai,mi,{color:Nt==="wait"?"#f6d98a":"#7ef4ff",a:.42,seed:Qt}),sn+=fs,ri*=.72+St()*.1,ai*=.72+St()*.1}Q.built.add(N,te(Re.x,sn,Re.z,.18,3.5+bn*3,.18,0),{color:An,glow:.8,seed:Qt}),ue.built.add(Re.x,sn+3.6+bn*3,Re.z,v[Nt]||"#7ef4ff",16+bn*8,{seed:Qt,blink:1.2+St()}),ue.built.add(Re.x,.6,Re.z,An,26,{seed:Qt}),Re.top=sn+4}else if(Qn==="prototype"){let sn=Un?Oi*.9:Oi,ri=sn*(.8+St()*.3),ai=Fn*(.32+St()*.26);Q.prototype.add(N,te(Re.x,on,Re.z,sn,ai,ri,mi),{color:An,lit:.55,win:[sn/1.1,ai/1.45],seed:Qt,bob:un}),pe(ne.prototype,Re.x,on,Re.z,sn,ai,ri,mi,{color:"#7ef4ff",a:.3,seed:Qt,bob:un}),Oe(oe,Re.x,on+ai,Re.z,sn+.7,Fn-ai,ri+.7,mi,{color:"#e8b53a",a:.5,seed:Qt,bob:un});let gi=Un?.65:1,ji=new B(sn/2+1.3*gi,0,-ri/2-1.3*gi).applyAxisAngle(new B(0,1,0),mi),fs=on+Fn+4*gi,ju=Re.x+ji.x,Ku=Re.z+ji.z;Q.prototype.add(N,te(ju,on,Ku,.26*gi,fs-on,.26*gi,mi),{color:"#f0c050",glow:.55,seed:Qt,bob:un}),Ce(oe,ju,on,Ku,.5*gi,fs-on,mi,{color:"#f6d98a",a:.35,seed:Qt,bob:un}),Ge.push({x:ju,y:fs,z:Ku,s:gi,a0:St()*6.28,sp:(.12+St()*.18)*(St()>.5?1:-1),sd:Qt,bob:un}),qe.push({x:Re.x,y:on+ai,z:Re.z,w:sn,sd:Qt,bob:un}),ue.prototype.add(Re.x,on+ai+.3,Re.z,"#ffb070",14,{seed:Qt,bob:un,blink:5+St()*4}),ue.prototype.add(Re.x,on+.6,Re.z,An,20,{seed:Qt,bob:un}),Re.top=fs+1}else{let sn=Oi,ri=sn*.85;pe(le,Re.x,on,Re.z,sn,Fn*.6,ri,mi,{color:"#bcd6ea",a:.85,seed:Qt,bob:un}),pe(le,Re.x,on+Fn*.6,Re.z,sn*.66,Fn*.4,ri*.66,mi,{color:"#bcd6ea",a:.7,seed:Qt,bob:un}),re.add(N,te(Re.x,on,Re.z,sn,Fn*.6,ri,mi),{seed:Qt,bob:un}),re.add(N,te(Re.x,on+Fn*.6,Re.z,sn*.66,Fn*.4,ri*.66,mi),{seed:Qt,bob:un}),ue.idea.add(Re.x,on+Fn*.55,Re.z,"#f6d98a",14,{seed:Qt,bob:un,blink:.7});for(let ai=0;ai<9;ai++){let gi=St()*6.28,ji=1+St()*6;Te.add(Re.x+Math.cos(gi)*ji,on+.5+St()*Fn*.9,Re.z+Math.sin(gi)*ji,St()>.5?"#5e7385":"#46586b",22+St()*24,{seed:St()})}Re.top=on+Fn+1}}for(let Re of["built","prototype","idea"])Q[Re].pos.length&&W[Re].add(new Vt(Q[Re].geo(),at(Pe[Re]))),ne[Re].pos.length&&W[Re].add(new Hi(ne[Re].geo(),_(Pe[Re]))),ue[Re].pos.length&&W[Re].add(new bi(ue[Re].geo(),U(Pe[Re],D,{soft:2.4})));oe.pos.length&&W.prototype.add(new Hi(oe.geo(),_(Pe.prototype))),le.pos.length&&W.idea.add(new Hi(le.geo(),_(Pe.idea,{dash:!0,flick:1}))),Te.pos.length&&W.idea.add(new bi(Te.geo(),U(Pe.idea,D,{drift:1,soft:1.8,alpha:.07,max:240}))),re.pos.length&&W.idea.add(new Vt(re.geo(),new Ft({uniforms:{...Qe,uRise:Pe.idea},transparent:!0,depthWrite:!1,blending:Pn,side:Tn,vertexShader:`${Ae} attribute float aSeed; attribute float aBob; varying vec3 vN; varying vec3 vV; varying float vY; void main(){ vec3 p=position; ${L} ${we} vec4 w=modelMatrix*vec4(p,1.); vec4 mv=viewMatrix*w; vDepth=-mv.z; vY=p.y; vN=normalize(mat3(modelMatrix)*normal); vV=normalize(cameraPosition-w.xyz); gl_Position=projectionMatrix*mv; }`,fragmentShader:`${Ae} varying vec3 vN; varying vec3 vV; varying float vY; ${ee} void main(){ float f=pow(1.-abs(dot(normalize(vN),vV)),2.); float scan=.6+.4*step(.5,fract(vY*1.4-uTime*.6)); float a=(.035+f*.16)*scan*(.8+.2*sin(uTime*2.3)); gl_FragColor=vec4(vec3(.62,.78,.92),a*uRise*(1.-fogF())); }`})));for(let[Re,St]of vt)W[Re].add(St);W.built.children.concat(W.prototype.children,W.idea.children).forEach(Re=>Re.frustumCulled=!1);let ot=null,ht=null,Wt=new Yn;if(Ge.length){let Re=new Fe;Re.add(N,te(3.2,0,0,8.4,.26,.3),{color:"#f0c050",glow:.6}),Re.add(N,te(-2.4,0,0,2.8,.24,.26),{color:"#f0c050",glow:.5}),Re.add(N,te(-3.3,-.7,0,1.2,1.1,1),{color:"#6b4a1c",glow:.12}),Re.add(N,te(0,.4,0,.45,1.4,.45),{color:"#f0c050",glow:.5}),Re.add(N,te(5.8,-4.2,0,.06,4.2,.06),{color:"#f6d98a",glow:.6}),Re.add(N,te(5.8,-4.5,0,.45,.35,.45),{color:"#f6d98a",glow:.5}),ot=new ur(Re.geo(),at(Pe.prototype),Ge.length),ot.frustumCulled=!1,W.prototype.add(ot);let St=new xe;Ge.forEach(Lt=>St.add(0,0,0,"#ff5a3c",9*Lt.s,{seed:Lt.sd,blink:3.2})),ht=new bi(St.geo(),U(Pe.prototype,D,{soft:2})),ht.frustumCulled=!1,W.prototype.add(ht)}let pt=null;if(Ue.length){let Re=new Bs(1,0).scale(1,2.6,1);pt=new ur(Re,new Ft({uniforms:{...Qe,uRise:Pe.built},vertexShader:`${Ae} attribute vec3 iColor; varying vec3 vN; varying vec3 vV; varying vec3 vC; void main(){ vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vec4 mv=viewMatrix*w; vDepth=-mv.z; vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal); vV=normalize(cameraPosition-w.xyz); vC=iColor; gl_Position=projectionMatrix*mv; }`,fragmentShader:`${Ae} varying vec3 vN; varying vec3 vV; varying vec3 vC; ${ee} void main(){ float f=pow(1.-abs(dot(normalize(vN),vV)),2.); vec3 c=vC*(.35+f*1.6)+vec3(1.)*pow(f,6.)*.6; c*=.85+.15*sin(uTime*2.+vN.y*4.); gl_FragColor=vec4(mix(c,uFogColor,fogF()),uRise); }`,transparent:!0}),Ue.length);let St=new Float32Array(Ue.length*3);Ue.forEach((Lt,Nt)=>{let An=z(Lt.c);St.set([An.r,An.g,An.b],Nt*3)}),pt.geometry.setAttribute("iColor",new cr(St,3)),pt.frustumCulled=!1,W.built.add(pt)}let vn=p?0:Math.min(be?120:220,qe.length*16),rn=null,Fi=[];if(vn){let Re=new xe;for(let St=0;St<vn;St++)Re.add(0,-999,0,St%3?"#ffb070":"#fff1c4",3.2+Math.random()*2.5,{seed:Math.random()}),Fi.push({e:qe[St%qe.length],t:-Math.random()*2,v:new B,p:new B});rn=new bi(Re.geo(),U(Pe.prototype,D,{soft:1.4})),rn.frustumCulled=!1,W.prototype.add(rn)}function pi(Re,St){if(ot&&(Ge.forEach((Lt,Nt)=>{let An=Lt.a0+(p?0:Re*Lt.sp),bn=Lt.bob?Math.sin(Re*.6+Lt.sd*6.2831)*.45:0;Wt.position.set(Lt.x,Lt.y+bn,Lt.z),Wt.rotation.set(0,An,0),Wt.scale.setScalar(Lt.s),Wt.updateMatrix(),ot.setMatrixAt(Nt,Wt.matrix),ht.geometry.attributes.position.setXYZ(Nt,Lt.x+Math.cos(An)*7.4*Lt.s,Lt.y+bn+.5*Lt.s,Lt.z-Math.sin(An)*7.4*Lt.s)}),ot.instanceMatrix.needsUpdate=!0,ht.geometry.attributes.position.needsUpdate=!0),pt&&(Ue.forEach((Lt,Nt)=>{Wt.position.set(Lt.x,Lt.y+Math.sin(Re*.6+Lt.sd*6.2831)*.45+Math.sin(Re*1.3+Nt)*.3,Lt.z),Wt.rotation.set(0,Re*.7+Nt,0),Wt.scale.setScalar(Lt.s),Wt.updateMatrix(),pt.setMatrixAt(Nt,Wt.matrix)}),pt.instanceMatrix.needsUpdate=!0),rn&&W.prototype.visible){let Lt=rn.geometry.attributes.position;Fi.forEach((Nt,An)=>{if(Nt.t-=St,Nt.t<=0){let bn=Nt.e,Un=Math.random()*6.28;Nt.p.set(bn.x+Math.cos(Un)*bn.w*.5,bn.y+(bn.bob?Math.sin(Re*.6+bn.sd*6.2831)*.45:0),bn.z+Math.sin(Un)*bn.w*.5),Nt.v.set(Math.cos(Un)*(1+Math.random()*3),2+Math.random()*4,Math.sin(Un)*(1+Math.random()*3)),Nt.t=.5+Math.random()*.9,Math.random()<.55&&(Nt.t+=1.2+Math.random()*2,Nt.p.y=-999,Nt.v.set(0,0,0))}else Nt.p.y>-500&&(Nt.v.y-=14*St,Nt.p.addScaledVector(Nt.v,St));Lt.setXYZ(An,Nt.p.x,Nt.p.y,Nt.p.z)}),Lt.needsUpdate=!0}}return{root:E,lanes:W,ps:D,update:pi}}O("#sline").textContent="Loading the real terrain\u2026";let zt=await Xe("valley"),hn=bt(zt,0,0);hn>40&&hn<400||console.warn("HQ elevation decode looks off",hn),window.__bw.hqElev=hn,Ve(zt,Be.vSeg,{waveS:1.6,urbS:.32,shStep:.06});let $s=Ct(zt,[["coast","#00e5ff",.25,.95],["lakes","#7ef4ff",.16,.75],["rivers","#38c8ff",.3,.8],["roads","#f0c050",.22,.55],["hwy126","#ffd36b",.55,1]]),dn=zt.rect,zn=7,hs=null,Sr=null,Ln=new $t(dn.x+zn+1,dn.y+zn+1,dn.x+dn.z-zn-1,dn.y+dn.w-zn-1),st=Ln.clone(),Dt={...se,uVH:{value:zt.tex},uVRect:{value:zt.rect},uWH:{value:zt.tex},uWR:{value:new $t(0,0,1,1)},uHasW:{value:0}},$i=(()=>{let u=Be===de.low?140:Be===de.med?240:380,y=[],E=[],D=[],W=0;for(let oe=0;oe<4;oe++){for(let le=0;le<=u;le++){let re=oe+le/u;for(let ue of[0,.5,1])y.push(re),E.push(ue)}for(let le=0;le<u;le++){let re=W+le*3;for(let ue=0;ue<2;ue++)D.push(re+ue,re+3+ue,re+ue+1,re+ue+1,re+3+ue,re+4+ue)}W+=(u+1)*3}let Q=new Zt;Q.setAttribute("position",new et(new Float32Array(y.length*3),3)),Q.setAttribute("aS",new et(y,1)),Q.setAttribute("aB",new et(E,1)),Q.setIndex(D);let ne=new Vt(Q,new Ft({uniforms:Dt,side:Tn,vertexShader:`uniform sampler2D uVH; uniform sampler2D uWH; uniform vec4 uVRect; uniform vec4 uWR; uniform float uHasW; uniform vec4 uIsl; uniform float uExag; attribute float aS; attribute float aB;
        varying vec3 vW; varying float vTop; varying float vBot; varying float vSea; varying vec3 vN; varying float vU; varying float vDepth; varying float vScale;
        ${tt}
        float hAt(vec2 xz){ float hw=0.; if(uHasW>.5){ vec2 wuv=(xz-uWR.xy)/uWR.zw; hw=max(texture2D(uWH,clamp(wuv,0.,1.)).r,0.); }
          vec2 vuv=(xz-uVRect.xy)/uVRect.zw; if(vuv.x>0.&&vuv.y>0.&&vuv.x<1.&&vuv.y<1.){ float hv=max(texture2D(uVH,vuv).r,0.); float e=min(min(vuv.x,1.-vuv.x)*uVRect.z,min(vuv.y,1.-vuv.y)*uVRect.w); return uHasW>.5?mix(hw,hv,smoothstep(0.,7.,e)):hv; } return hw; }
        void main(){ float s=aS; vec2 a=uIsl.xy, b=uIsl.zw; vec2 xz; float side=floor(min(s,3.999)); float f=s-side;
          if(side<.5){ xz=vec2(mix(a.x,b.x,f),a.y); vN=vec3(0.,0.,-1.); vU=xz.x; } else if(side<1.5){ xz=vec2(b.x,mix(a.y,b.y,f)); vN=vec3(1.,0.,0.); vU=xz.y; }
          else if(side<2.5){ xz=vec2(mix(b.x,a.x,f),b.y); vN=vec3(0.,0.,1.); vU=-xz.x; } else { xz=vec2(a.x,mix(b.y,a.y,f)); vN=vec3(-1.,0.,0.); vU=-xz.y; }
          float Wd=max(b.x-a.x,b.y-a.y); vScale=Wd; float hm=hAt(xz); vSea=1.-smoothstep(0.,.004,hm);
          float top=hm*uExag+Wd*.0016; float depth=Wd*.15;
          float jag=fbm(vec2(vU/Wd*38.,3.1))*.9+vn(vec2(vU/Wd*160.,.7))*.25;
          float bot=-depth*(.55+jag);
          float y=aB<.25?top:(aB<.75?mix(top,bot,.18+.1*vn(vec2(vU/Wd*90.,5.))):bot);
          vec3 p=vec3(xz.x,y,xz.y); vW=p; vTop=top; vBot=bot; vec4 mv=viewMatrix*vec4(p,1.); vDepth=-mv.z; gl_Position=projectionMatrix*mv; }`,fragmentShader:`uniform vec3 uSunDir; uniform vec3 uSunCol; uniform vec3 uAmbTop; uniform vec3 uFogCol; uniform float uFogD; uniform float uMix; uniform float uTime;
        varying vec3 vW; varying float vTop; varying float vBot; varying float vSea; varying vec3 vN; varying float vU; varying float vDepth; varying float vScale;
        ${tt}
        void main(){ float t=clamp((vTop-vW.y)/max(vTop-vBot,1e-4),0.,1.); float k=60./vScale; float u=vU*k, yy=vW.y*k*7.;
          float wob=fbm(vec2(u*.35,yy*.08))*3.;
          float L=yy*.55+wob; float band=fract(L*.18); float bi=floor(L*.18);
          float hsh=fract(sin(bi*12.9898)*43758.5);
          vec3 umber=vec3(.25,.14,.07), sienna=vec3(.58,.28,.11), ochre=vec3(.82,.56,.20), dark=vec3(.13,.08,.06), slate=vec3(.30,.31,.40), rose=vec3(.62,.36,.30);
          vec3 c = hsh<.22?sienna: hsh<.42?ochre: hsh<.6?umber: hsh<.75?rose: hsh<.9?slate: dark;
          c*=.82+.36*vn(vec2(u*2.2, yy*.25));            // vertical palette-knife streaks
          c=mix(c, c*.7, smoothstep(.0,.08,band)*smoothstep(.16,.08,band));
          // turf lip + roots near the top, water column where the cut goes through the sea
          float lip=1.-smoothstep(.0,.045+.02*vn(vec2(u*3.,1.)),t);
          c=mix(c, vec3(.18,.30,.10)*(.8+.4*vn(vec2(u*6.,2.))), lip);
          if(vSea>.5){ float wt=smoothstep(.0,.32,t); vec3 w=mix(vec3(.16,.42,.62),vec3(.05,.12,.30),wt); w+=vec3(.25,.4,.5)*pow(vn(vec2(u*1.4,yy*.9+uTime*.3)),5.)*(1.-wt);
            c=mix(w, c, smoothstep(.3,.42,t)); }
          c*=mix(1.,.42,smoothstep(.2,1.,t));
          float ndl=max(dot(vN,uSunDir),0.); c*=(.85+uSunCol*ndl*.7+uAmbTop*.5);
          c+=vec3(0.,.55,.7)*pow(1.-abs(band-.5)*2.,30.)*uMix*.5;
          float fg=1.-exp(-vDepth*uFogD*.9); gl_FragColor=vec4(mix(c,uFogCol,fg*.85),1.); }`,extensions:{derivatives:!0}}));return ne.frustumCulled=!1,ne.renderOrder=-6,he.add(ne),ne})(),Ys=r.filter(u=>!u.site);x(Ys);let ii=an(Ys),Ei=new Vt(new ra(T+4,96).rotateX(-Math.PI/2),new Ft({uniforms:{...Qe,uSel:{value:new B(0,0,-1)},uPaintK:se.uPaintK},transparent:!0,depthWrite:!1,blending:Pn,side:Tn,vertexShader:"varying vec2 vP; varying float vDepth; void main(){ vP=position.xz; vec4 mv=modelViewMatrix*vec4(position,1.); vDepth=-mv.z; gl_Position=projectionMatrix*mv; }",fragmentShader:`uniform float uTime; uniform vec3 uSel; uniform float uGlowK; uniform float uPaintK; varying vec2 vP; varying float vDepth;
      float grid(vec2 p,float s){ vec2 q=p/s; vec2 g=abs(fract(q-.5)-.5)/max(fwidth(q),vec2(1e-4)); return 1.-min(min(g.x,g.y),1.); }
      void main(){ float r=length(vP); float ang=atan(vP.y,vP.x); float west=smoothstep(.12,-.12,cos(ang));
        vec3 col=mix(vec3(.010,.030,.036),vec3(.030,.014,.050),west)*1.4;
        col+=vec3(0.,.55,.65)*grid(vP,4.)*.10; col+=vec3(0.,.55,.65)*grid(vP,20.)*.10;
        col+=west*vec3(.30,.16,.55)*pow(.5+.5*sin(r*1.1-uTime*1.2+sin(ang*7.)*.6),18.)*.16;
        col+=vec3(.91,.71,.23)*exp(-abs(r-${T}.)*1.1)*.65; col+=vec3(.91,.71,.23)*exp(-abs(r-15.)*2.5)*.30; col+=vec3(.50,.95,1.)*exp(-r*.18)*.22;
        float wv=fract(uTime*.08); col+=vec3(0.,.9,1.)*exp(-abs(r-wv*70.)*.6)*(1.-wv)*.4;
        if(uSel.z>0.){ float d=length(vP-uSel.xy); col+=vec3(.91,.75,.35)*exp(-d*.35)*.3; }
        col*=1.-smoothstep(${T+1}.,${T+4}.,r); if(uPaintK>.5){ float n=fract(sin(dot(floor(vP*.5),vec2(12.9898,78.233)))*43758.5); vec3 stone=mix(vec3(.13,.11,.24),vec3(.24,.15,.20),n)*(.8+.25*sin(r*.9)); col=stone+col*.55; if(r>${T+3}.) discard; }
        gl_FragColor=vec4(col*mix(1.,mix(1.,uGlowK*.9,.9),1.-uPaintK),1.); }`,extensions:{derivatives:!0}}));Ei.frustumCulled=!1,ii.root.add(Ei);let Du=(()=>{let u=new Fe,y=new Fs(1,1,18,4).rotateX(Math.PI).translate(0,-.5,0).toNonIndexed(),E=y.attributes.position;for(let W=0;W<E.count;W++){let Q=E.getX(W),ne=E.getY(W),oe=E.getZ(W),le=1+.18*Math.sin(Math.atan2(oe,Q)*5+ne*7)*(1+ne);E.setXYZ(W,Q*le,ne,oe*le)}y.computeVertexNormals(),u.add(y,te(0,-.2,0,T+3.5,34,T+3.5),{color:"#6e4a2c",glow:-1,seed:.37}),u.add(new Mi(1,1,1,48,1).translate(0,-.5,0).toNonIndexed(),te(0,-.05,0,T+3.5,2.2,T+3.5),{color:"#3f5a2a",glow:-1,seed:.1});let D=new Vt(u.geo(),at(Pe.all));return D.frustumCulled=!1,ii.root.add(D),D})(),Wo=o.filter(u=>u.shadow);if(Wo.length){let u=new xe,y=new He;Wo.forEach(D=>{D.lx=-52,D.lz=-40,u.add(D.lx,1.5,D.lz,D.color,30,{seed:.3,blink:.8}),u.add(D.lx,14,D.lz,D.color,14,{seed:.6}),y.circle(D.lx,.2,D.lz,3.2,40,{color:D.color,a:.9}),y.seg(new B(D.lx,0,D.lz),new B(D.lx,18,D.lz),{color:D.color,a:.8}),D.top=18});let E=new bi(u.geo(),U(Pe.all,ii.ps,{soft:2.4}));E.frustumCulled=!1,ii.root.add(E,new Hi(y.geo(),_(Pe.all)))}let Yi=.085,Aa=6.2,R=a.map(u=>{let y=u.items.length;u.items.forEach((oe,le)=>{if(y===1)oe.x=0,oe.z=0;else{let re=le/y*Math.PI*2+.4,ue=7+y*2.2;oe.x=Math.cos(re)*ue,oe.z=Math.sin(re)*ue}});let E=an(u.items,{ground:!0,landmark:u.place.landmark}),D=y===1?7:7+y*2.2+7,W=new He;W.circle(0,.3,0,D,72,{color:"#7ef4ff",a:.75}),W.circle(0,.3,0,D+1.2,72,{color:"#e8b53a",a:.35});for(let oe=0;oe<24;oe++){let le=oe/24*Math.PI*2;W.seg(new B(Math.cos(le)*D,.3,Math.sin(le)*D),new B(Math.cos(le)*(D+(oe%6?1.2:3)),.3,Math.sin(le)*(D+(oe%6?1.2:3))),{color:"#e8b53a",a:.6})}let Q=new Hi(W.geo(),_(Pe.all));Q.frustumCulled=!1,E.root.add(Q);let ne=Math.hypot(u.x,u.z)<150;return{...u,c:E,R0:D,base:ne?.035:.08}});for(let u of R)for(let y of u.items)y.cluster=u;let Y=new On;he.add(Y);let ge={value:1};{let u=new Fe,y=new He,E=new Mi(1,1,1,6,1).translate(0,.5,0).toNonIndexed();[[11,1.1,0],[8.6,1.1,1.1],[6.6,1.2,2.2]].forEach(([Q,ne,oe])=>{u.add(E,te(0,oe,0,Q,ne,Q,Math.PI/6),{color:"#e8b53a",glow:.05,seed:.3});for(let le=0;le<6;le++){let re=le/6*6.283+Math.PI/3,ue=(le+1)/6*6.283+Math.PI/3;for(let Te of[oe,oe+ne])y.seg(new B(Math.cos(re)*Q,Te,Math.sin(re)*Q),new B(Math.cos(ue)*Q,Te,Math.sin(ue)*Q),{color:"#e8b53a",a:.8})}});let D=new Mi(.55,3.1,22,6,1).translate(0,11,0).toNonIndexed();u.add(D,te(0,3.4,0,1,1,1,0),{color:"#f0c45a",lit:1,win:[3.2,12],seed:.7});for(let Q=0;Q<6;Q++){let ne=Q/6*6.283+Math.PI/6;y.seg(new B(Math.cos(ne)*3.1,3.4,Math.sin(ne)*3.1),new B(Math.cos(ne)*.55,25.4,Math.sin(ne)*.55),{color:"#f6d98a",a:.7})}y.circle(0,.2,0,16,64,{color:"#e8b53a",a:.7}),y.circle(0,.2,0,18,64,{color:"#00e5ff",a:.4}),Y.add(new Vt(u.geo(),at(Pe.all,"#0c1014")),new Hi(y.geo(),_(Pe.all)));let W=new xe;W.add(0,28.5,0,"#f6d98a",16,{seed:.1}),W.add(0,28.5,0,"#ffffff",5,{seed:.2,blink:1.1}),W.add(0,1,0,"#e8b53a",22,{seed:.4}),Y.add(new bi(W.geo(),U(Pe.all,ge,{soft:2.6}))),Y.children.forEach(Q=>Q.frustumCulled=!1)}let ae=(()=>{let u=new Os;for(let D=0;D<10;D++){let W=D%2?1.05:2.6,Q=Math.PI/2+D*Math.PI/5;D?u.lineTo(Math.cos(Q)*W,Math.sin(Q)*W):u.moveTo(Math.cos(Q)*W,Math.sin(Q)*W)}u.closePath();let y=new pr(u,{depth:.5,bevelEnabled:!0,bevelThickness:.15,bevelSize:.12,bevelSegments:1}).center(),E=new Vt(y,new Ft({uniforms:{...Qe,uRise:Pe.all},vertexShader:`${Ae} varying vec3 vN; varying vec3 vV; void main(){ vec4 w=modelMatrix*vec4(position,1.); vec4 mv=viewMatrix*w; vDepth=-mv.z; vN=normalize(mat3(modelMatrix)*normal); vV=normalize(cameraPosition-w.xyz); gl_Position=projectionMatrix*mv; }`,fragmentShader:`${Ae} varying vec3 vN; varying vec3 vV; ${ee} void main(){ float f=pow(1.-abs(dot(normalize(vN),vV)),2.); vec3 c=vec3(.95,.72,.25)*(.75+f*1.2)+vec3(1.,.95,.8)*pow(max(dot(normalize(vN),normalize(vec3(.3,.8,.5))),0.),8.)*.8; gl_FragColor=vec4(mix(c,uFogColor,fogF()*.5),1.); }`}));return E.position.set(0,28.5,0),E.frustumCulled=!1,Y.add(E),E})(),ce=[[4.4,"#e8b53a",.9],[5.6,"#00e5ff",.6]].map(([u,y,E],D)=>{let W=new Vt(new ua(u,.06,6,72),new oi({color:z(y),transparent:!0,opacity:E,blending:Pn,depthWrite:!1}));return W.position.y=28.5,W.rotation.x=Math.PI/2+(D?.5:-.35),W.frustumCulled=!1,Y.add(W),W}),Ye=.045,ct=new Ft({uniforms:{uTime:se.uTime,uA:{value:.5}},transparent:!0,depthWrite:!1,blending:Pn,side:Tn,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform float uTime; uniform float uA; varying vec2 vUv; void main(){ float a=(.35+.65*pow(.5+.5*sin(vUv.y*40.-uTime*3.),6.))*uA*(1.-pow(abs(vUv.y-.5)*2.,6.)); gl_FragColor=vec4(vec3(.95,.8,.4)*a,a); }"}),Ze=new Vt(new Mi(1,1,1,16,1,!0).translate(0,.5,0),ct);Ze.frustumCulled=!1,he.add(Ze);let nt={w0:0,w1:1,w2:2,w3:3,w4:4,r3:5,applyline:6,wedding:7,w5:4},dt=o.filter(u=>!u.shadow);dt.forEach(u=>{u.grp=nt[u.g]??0,u.armed=u.campaign==="applyline"&&u.start&&u.start>F?1:0,u.hm=xt(u.x,u.z)});let _t={value:1},Pt=new Ft({uniforms:{...Qe,uRise:Pe.all,uBoost:{value:new Array(9).fill(1)},uRW:_t,uExag:se.uExag,uFogD:se.uFogD,uCamR:se.uCamR,uSelR:{value:-1},uSelT:{value:0},uCore:{value:0}},transparent:!0,depthWrite:!1,blending:Pn,vertexShader:`attribute vec3 aN; attribute float aR; attribute float aG; attribute vec3 color; attribute float aPhase; attribute float aRep; attribute float aGrp; attribute float aArmed; attribute float aA; attribute float aRid; uniform float uBoost[9]; uniform float uRW; uniform float uExag; uniform float uSelR; uniform float uCore;
      varying vec3 vCol; varying vec2 vUv; varying float vPh; varying float vRep; varying float vB; varying float vArmed; varying float vA; varying float vDepth; varying float vSel;
      void main(){ vec3 p=position+aN*aR*uRW*mix(1.,.28,uCore); p.y+=aG*uExag; vec4 mv=viewMatrix*vec4(p,1.); vDepth=-mv.z; vCol=color; vUv=uv; vPh=aPhase; vRep=aRep; vArmed=aArmed; vA=aA;
        int gi=int(aGrp+.5); float b=1.; for(int i=0;i<9;i++){ if(i==gi) b=uBoost[i]; } vSel=0.; if(uSelR>-.5){ if(abs(aRid-uSelR)<.5){ vSel=1.; b=max(b,1.)*1.7; } else b*=.32; } vB=b; gl_Position=projectionMatrix*mv; }`,fragmentShader:`uniform float uTime; uniform float uFogD; uniform float uCamR; uniform float uSelT; uniform float uCore; varying vec3 vCol; varying vec2 vUv; varying float vPh; varying float vRep; varying float vB; varying float vArmed; varying float vA; varying float vDepth; varying float vSel;
      void main(){ float h=fract(vUv.x*vRep-uTime*.42-vPh); float head=pow(1.-h,14.)*2.2+pow(1.-h,3.)*.3; float a=(.22+head);
        if(vArmed>.5){ a=.12+.5*step(.55,fract(vUv.x*vRep*5.-uTime*.18)); }
        float edge=smoothstep(.0,.06,vUv.x)*.85+.15; float pl=0.; if(vSel>.5){ float q=fract(vUv.x-(uTime-uSelT)*.5); pl=pow(1.-q,22.)*3.2+pow(1.-q,4.)*.35; a=a+.35+pl; }
        a*=vA*vB*edge*(.15+.85*smoothstep(uCamR*.15,uCamR*.75,vDepth)); float f=1.-exp(-vDepth*uFogD*.5); vec3 cc=vCol*(1.+head*.6+pl*.5)+vec3(pl*.35); if(uCore>.5){ cc=mix(cc,vec3(1.,.93,.78),.45); a*=.9; } gl_FragColor=vec4(cc,a*(1.-f*.7)); }`}),ft=new Ft({uniforms:{uTime:se.uTime,uBoost:Pt.uniforms.uBoost,uRW:_t,uExag:se.uExag,uFogD:se.uFogD},transparent:!0,depthWrite:!1,blending:Pn,side:Tn,vertexShader:`attribute vec3 aC; attribute float aG; attribute vec3 color; attribute float aA; attribute float aSeed; attribute float aGrp; uniform float uBoost[9]; uniform float uRW; uniform float uExag; uniform float uTime;
      varying vec3 vCol; varying float vA; varying vec2 vUv; varying float vDepth;
      void main(){ vec3 p=aC+position*uRW; p.y+=aG*uExag; vec4 mv=viewMatrix*vec4(p,1.); vDepth=-mv.z; vCol=color; vUv=uv; int gi=int(aGrp+.5); float b=1.; for(int i=0;i<9;i++){ if(i==gi) b=uBoost[i]; }
        vA=aA*b*(.8+.2*sin(uTime*1.7+aSeed*6.28)); gl_Position=projectionMatrix*mv; }`,fragmentShader:"uniform float uFogD; varying vec3 vCol; varying float vA; varying vec2 vUv; varying float vDepth; void main(){ float a=pow(1.-vUv.y,2.2)*vA; float f=1.-exp(-vDepth*uFogD*.5); gl_FragColor=vec4(vCol,a*(1.-f*.7)); }"}),It=new On;he.add(It);let nn=[];{let u={pos:[],uv:[],n:[],r:[],g:[],col:[],ph:[],rep:[],grp:[],armed:[],a:[],rid:[]},y={pos:[],uv:[],c:[],g:[],col:[],a:[],seed:[],grp:[]},E=xt(0,0)/1e3;for(let[W,Q]of dt.entries()){let ne=Math.hypot(Q.x,Q.z),oe=z(Q.color),le=Q.grp;Q.rid=W;let re=1.2+Math.pow(ne,.92)*.19,ue=new B(0,.6,0),Te=new B(Q.x,.15,Q.z),Ge=ue.clone().lerp(Te,.5);Ge.y=re;let Ue=new dr(ue,Ge,Te);Q.curve=Ue,Q.apex=re;let qe=Math.max(48,Math.min(160,Math.round(ne/6)));for(let[rn,Fi]of[[(.035+ne*6e-5)*(Q.major?1.2:.9),1],[(.035+ne*6e-5)*3,.09]]){let pi=new xo(Ue,qe,1,6,!1).toNonIndexed(),Re=pi.attributes.position,St=pi.attributes.normal,Lt=pi.attributes.uv;for(let Nt=0;Nt<Re.count;Nt++){let An=St.getX(Nt),bn=St.getY(Nt),Un=St.getZ(Nt),un=Lt.getX(Nt);u.pos.push(Re.getX(Nt)-An,Re.getY(Nt)-bn,Re.getZ(Nt)-Un),u.n.push(An,bn,Un),u.r.push(rn),u.uv.push(un,Lt.getY(Nt)),u.g.push(E+(Q.hm/1e3-E)*un),u.col.push(oe.r,oe.g,oe.b),u.ph.push(Q.seed%100/100),u.rep.push(Math.max(1,Math.sqrt(ne)/3)),u.grp.push(le),u.armed.push(Q.armed),u.a.push(Fi*(Q.major?1:.75)),u.rid.push(W)}}let vt=Q.local?1.6:2.6,ot=Q.major?.16:.11,ht=(rn,Fi)=>{let pi=rn.toNonIndexed(),Re=pi.attributes.position,St=pi.attributes.uv;for(let Lt=0;Lt<Re.count;Lt++)y.pos.push(Re.getX(Lt),Re.getY(Lt),Re.getZ(Lt)),y.uv.push(St.getX(Lt),St.getY(Lt)),y.c.push(Q.x,0,Q.z),y.g.push(Q.hm/1e3),y.col.push(oe.r,oe.g,oe.b),y.seed.push(Q.seed%100/100),y.grp.push(le),Fi()};ht(new Mi(ot*.6,ot,vt,14,1,!0).translate(0,vt/2,0),()=>y.a.push(Q.major?.75:.5));let Wt=new mr(ot*1.8,ot*2.4,40,1).rotateX(-Math.PI/2).translate(0,.02,0),pt=Wt.attributes.uv;for(let rn=0;rn<pt.count;rn++)pt.setY(rn,.55);ht(Wt,()=>y.a.push(.9)),Q.top=vt,Q.R=ot;let vn=p?0:Q.armed?2:Q.major?4:3;for(let rn=0;rn<vn;rn++)nn.push({c:Q,u:.06+.94*rn/vn,sp:(.05+.05*(60/Math.max(60,ne)))*(Q.armed?.35:1)*(.85+Q.seed%13/40)})}let D=(W,Q,ne)=>{let oe=new Zt;oe.setAttribute("position",new et(W.pos,3)),oe.setAttribute("uv",new et(W.uv,2)),oe.setAttribute("color",new et(W.col,3));for(let[re,ue,Te]of ne)oe.setAttribute(re,new et(ue,Te));let le=new Vt(oe,Q);return le.frustumCulled=!1,Q===Pt&&le.layers.enable(1),It.add(le),le};u.pos.length&&D(u,Pt,[["aN",u.n,3],["aR",u.r,1],["aG",u.g,1],["aPhase",u.ph,1],["aRep",u.rep,1],["aGrp",u.grp,1],["aArmed",u.armed,1],["aA",u.a,1],["aRid",u.rid,1]]),y.pos.length&&D(y,ft,[["aC",y.c,3],["aG",y.g,1],["aA",y.a,1],["aSeed",y.seed,1],["aGrp",y.grp,1]])}let Jt={value:1},Kt=(()=>{let u=new xe;dt.forEach(E=>{u.add(0,0,0,E.color,E.major?.9:.6,{seed:E.seed%100/100,blink:E.major?.8:0}),u.add(0,0,0,E.color,.35,{seed:.5})});let y=new bi(u.geo(),U(Pe.all,Jt,{soft:2.4,max:90}));return y.frustumCulled=!1,It.add(y),y})(),gn=null;if(nn.length){let u=new xe;nn.forEach(y=>u.add(0,0,0,y.c.color,.1,{seed:Math.random()})),gn=new bi(u.geo(),U(Pe.all,Jt,{soft:1.8,max:40})),gn.frustumCulled=!1,It.add(gn)}let lt=[];function Dn(u,y,E,D={}){let W=!!D.geo,Q=!W||D.feature,ne=W?320:512,oe=W?80:128,le=Q?W?44:78:0,re=oe+le,ue=document.createElement("canvas");ue.width=ne,ue.height=re;let Te=ue.getContext("2d");Te.textAlign="center",Te.shadowColor="rgba(10,8,20,.95)",Te.shadowBlur=W?7:10;let Ge=(ht,Wt,pt,vn)=>{let rn=pt;do Te.font=Wt.replace("#",rn),rn-=2;while(Te.measureText(ht).width>vn&&rn>10);return Te.measureText(ht).width},Ue,qe=0;if(W){let ht=D.feature?u:u.toUpperCase().split("").join("\u200A");Ue=Ge(ht,D.feature?'italic 500 #px "Cormorant Garamond", Georgia, serif':"600 #px ui-monospace, Menlo, Consolas, monospace",D.feature?40:26,ne-20),Te.fillStyle=D.ink||"#f4ecd8",Te.fillText(ht,ne/2,oe*.62)}else if(Ue=Ge(u,'600 #px "Cormorant Garamond", Georgia, serif',D.big?70:62,ne-24),Te.fillStyle=D.ink||"#fbf4e2",Te.fillText(u,ne/2,y?64:80),y){let ht=y.toUpperCase().split("").join("\u200A");qe=Ge(ht,"600 #px ui-monospace, Menlo, Consolas, monospace",24,ne-28),Te.fillStyle=E,Te.shadowBlur=8,Te.fillText(ht,ne/2,106)}if(Q){let ht=ne/2,Wt=oe-(W?14:8),pt=re-7;Te.shadowBlur=5,Te.strokeStyle="rgba(251,244,226,.92)",Te.lineWidth=W?2:2.6,Te.beginPath(),Te.moveTo(ht,Wt),Te.lineTo(ht,pt-4),Te.stroke(),Te.fillStyle=E&&!W?E:"#fbf4e2",Te.beginPath(),Te.moveTo(ht,pt-6),Te.lineTo(ht+5,pt),Te.lineTo(ht,pt+6),Te.lineTo(ht-5,pt),Te.closePath(),Te.fill(),Te.strokeStyle="rgba(20,14,30,.9)",Te.lineWidth=1.4,Te.stroke()}let vt=new ao(ue);vt.anisotropy=4,vt.colorSpace=li;let ot=new so(new sa({map:vt,transparent:!0,depthWrite:!1,depthTest:!1,opacity:0,sizeAttenuation:!1,fog:!1}));return ot.layers.set(1),ot.renderOrder=10,ot.userData.frac=Math.min(1,(Math.max(Ue,qe)+30)/ne),ot.userData.aspect=re/ne,ot.userData.cy=Q?7/re:W?.3:.12,ot.userData.textH=oe/re,ot}function Ht(u,y,E,D={}){let W=D.sub??(u.type==="place"?`${w[u.lane]} \xB7 ${u.p.status}`:u.sub||"");W.length>40&&(W=W.slice(0,38).replace(/[\s·]+$/,"")+"\u2026");let Q=Dn(D.title||u.name,W,D.color||"#e8b53a",D);he.add(Q);let ne={s:Q,item:u,posFn:y,px:E,pri:D.pri??5,rmin:D.rmin??0,rmax:D.rmax??1e9,near:D.near??1e9,geo:!!D.geo};return lt.push(ne),ne}let xn=new B,fn=new B,jn=1,ui=1,hi=1,Bt=new B;function en(u,y=new B){if(u.type==="hq")return y.set(0,Se(0,0),0),{p:y,s:Ye*hi,top:30};if(u.type==="city")return u.shadow?(y.set(u.lx,0,u.lz).multiplyScalar(Yi*jn).add(Bt),{p:y,s:Yi*jn,top:u.top}):(y.set(u.x,u.hm/1e3*se.uExag.value,u.z),{p:y,s:_t.value,top:u.top||2});if(u.cluster){let D=u.cluster,W=D.base*ui;return y.set(D.x+u.x*W,Se(D.x,D.z)+(u.by||0)*W,D.z+u.z*W),{p:y,s:W,top:u.top-(u.by||0)}}let E=Yi*jn;return y.set(u.x,u.by||0,u.z).multiplyScalar(E).add(Bt),{p:y,s:E,top:u.top-(u.by||0)}}function di(){Ht(c,()=>{let u=en(c);return fn.copy(u.p).setY(u.p.y+33*u.s)},250,{title:"Veneta HQ",sub:"Dojo Studios \xB7 home base",big:!0,pri:2}),Ht({name:"Shadow District",type:"district"},()=>fn.set(0,46,0).multiplyScalar(Yi*jn).add(Bt),230,{sub:`${Ys.length} projects with no real place`,color:"#b48cff",big:!0,pri:3,rmin:3,rmax:900});for(let u of r)Ht(u,()=>{let y=en(u);return fn.copy(y.p).setY(y.p.y+(y.top+1.5)*y.s)},200,{color:m[u.lane],pri:5,near:u.site?14:9});for(let u of R)u.place.landmark||Ht({name:u.place.name,type:"site"},()=>{let y=u.base*ui;return fn.set(u.x,Se(u.x,u.z)+40*y,u.z)},220,{sub:`${u.items.length} project${u.items.length>1?"s":""} stand here`,color:"#7ef4ff",big:!0,pri:3,rmin:8});for(let u of o)Ht(u,()=>{let y=en(u);return fn.copy(y.p).setY(y.p.y+(u.top+.6)*y.s)},u.major?180:150,{color:u.color,sub:u.sub,pri:u.major?4:6,rmax:u.local?420:1e9,rmin:u.local?0:60})}function tn(u,y){for(let E of u.meta.labels){if(y){if(E.k==="town"&&(E.pop||0)<900&&E.n!=="Elmira")continue}else if(E.k==="city"&&(E.pop||0)<9e5&&!/Salem|Boise|Sacramento|Reno|Carson City|Santa Fe|Cheyenne|Helena|Olympia|Phoenix|Las Vegas|Salt Lake/.test(E.n))continue;if(y&&E.n==="Veneta"||o.some(ne=>!ne.shadow&&ne.name===E.n))continue;let D=E.k==="feature",W={name:E.n,type:"geo"};Ht(W,()=>fn.set(E.x,E.h/1e3*se.uExag.value+se.uCamR.value*.012,E.z),D?150:120,{geo:!0,feature:D,ink:D?E.n.includes("River")||E.n.includes("Reservoir")||E.n.includes("Ocean")||E.n.includes("Gulf")||E.n.includes("Lake")?"#8fe9ff":"#f6d98a":"#dfe8ef",pri:D?7:8-Math.min(1.5,Math.log10(1+(E.pop||0))/6),rmin:y?4:D?400:160,rmax:y?D?260:330:1e9})}}let Ut=null,fi=null,Ni=[],mg=0;function Hd(u){let y=innerWidth,E=innerHeight,D=Me.projectionMatrix.elements[0],W=Me.projectionMatrix.elements[5],Q=y<600,ne=Q?.8:1,oe=Ie.r;if(mg++%3===0){let le=[];for(let Ue of lt){let qe=Ue.item;if(Ue.want=0,qe.type==="place"&&!Es[qe.lane])continue;let vt=qe===Ut||qe===fi;if(Ue.s.position.copy(Ue.posFn()),!vt&&(oe<Ue.rmin||oe>Ue.rmax))continue;let ot=Me.position.distanceTo(Ue.s.position);if(!vt&&qe.type==="place"){let pt=en(qe);if(ot>pt.s*175)continue}if(!vt&&Ue.near<1e9&&ot>Ue.near*(qe.type==="place"?1e9:1))continue;{let pt=se.uIsl.value,vn=Ue.s.position;if(!vt&&qe.type!=="city"&&(vn.x<pt.x||vn.x>pt.z||vn.z<pt.y||vn.z>pt.w))continue}if(xn.copy(Ue.s.position).project(Me),xn.z>1||Math.abs(xn.x)>1.1||Math.abs(xn.y)>1.1)continue;let ht=Ue.px*ne*Ue.s.userData.frac,Wt=Ue.px*ne*Ue.s.userData.aspect;le.push({L:Ue,x:(xn.x+1)/2*y,y:(1-xn.y)/2*E,pw:ht,ph:Wt,p:vt?qe===Ut?0:1:Ue.pri,d:ot})}le.sort((Ue,qe)=>Ue.p-qe.p||Ue.d-qe.d),Ni.length=0;let re=y>=900;Ni.push(re?[0,0,470,112]:[0,0,y,104]),Ni.push(re?[0,E-150,600,E]:[0,E-170,y,E]);let ue=document.getElementById("sheet");if(ue.classList.contains("open")){let Ue=ue.getBoundingClientRect();Ni.push([Ue.left-8,Ue.top-8,Ue.right+8,Ue.bottom+8])}let Te=Ni.length,Ge=(Ut?Q?7:11:Q?11:18)+Te;for(let Ue of le){if(Ni.length>=Ge&&Ue.p>1)break;let qe=Ue.L.s.userData.cy,vt=Ue.L.s.userData.textH,ot=[Ue.x-Ue.pw/2,Ue.y-Ue.ph*(1-qe),Ue.x+Ue.pw/2,Ue.y-Ue.ph*(1-qe-vt)];Ue.p>1&&Ni.some(ht=>!(ot[2]<ht[0]||ot[0]>ht[2]||ot[3]<ht[1]||ot[1]>ht[3]))||(Ni.push(ot),Ue.L.want=1)}}for(let le of lt){let re=le.s.material;if(re.opacity+=(le.want-re.opacity)*Math.min(1,u*7),le.s.visible=re.opacity>.02,le.s.visible){le.s.position.copy(le.posFn());let ue=le.px*ne*(le.item===Ut?1.22:1);le.s.scale.set(ue*2/(y*D),ue*le.s.userData.aspect*2/(E*W),1),le.s.center.set(.5,le.s.userData.cy)}}}let Xo=[c,...r,...o],Zs=new ur(N,new oi,Xo.length);Zs.visible=!1,Zs.frustumCulled=!1,he.add(Zs);function gg(){Xo.forEach((u,y)=>{let E=en(u,xn),D,W,Q=E.p.y;u.type==="hq"?(D=22*E.s,W=34*E.s):u.type==="city"?(D=(u.R||.3)*9*E.s,W=(u.top+1)*E.s):(D=(u.games?11:9)*E.s,W=(E.top+2)*E.s,u.games&&!u.cluster&&(Q-=4*E.s)),Zs.setMatrixAt(y,te(E.p.x,Q,E.p.z,D,W,D))}),Zs.instanceMatrix.needsUpdate=!0,Zs.computeBoundingSphere()}let Wd=new oi({color:z("#f6d98a"),transparent:!0,opacity:.9,blending:Pn,depthWrite:!1,side:Tn}),Xd=new Vt(new mr(5.6,6,64).rotateX(-Math.PI/2),Wd),Nu=new Vt(new mr(6.6,6.75,64,1,0,Math.PI*1.4).rotateX(-Math.PI/2),Wd.clone());Nu.material.opacity=.55;let qd=new Vt(new Mi(.18,.5,90,12,1,!0).translate(0,45,0),ct.clone());qd.material.uniforms={uTime:se.uTime,uA:{value:.55}};let ds=new On;ds.add(Xd,Nu,qd),ds.visible=!1,ds.children.forEach(u=>u.frustumCulled=!1),he.add(ds);let vg=u=>{try{let y=new Intl.DateTimeFormat("en-US",{timeZone:Fd,timeZoneName:"shortOffset"}).formatToParts(u).find(D=>D.type==="timeZoneName").value,E=/GMT([+-]\d+)(?::(\d+))?/.exec(y);return E?+E[1]*60+Math.sign(+E[1])*+(E[2]||0):-480}catch{return-480}};function xg(){if(!G.has("hour"))return new Date;let u=+G.get("hour"),y=new Intl.DateTimeFormat("en-CA",{timeZone:Fd,year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date),E=Date.parse(y+"T00:00:00Z"),D=vg(new Date);return new Date(E+(u*60-D)*6e4)}let wr=null,yg={k:[[-90,"#01030a","#050c18","#02030a","#061520","#00e5ff",.1],[-14,"#02040c","#0a1424","#03040e","#0b1a2a","#b48cff",.2],[-5,"#0b1230","#3b2a48","#070a1a","#2a1a33","#ff7a4a",.8],[0,"#1a3058","#d58a62","#090a1c","#3a1b26","#ff8a5c",1],[6,"#2f5f96","#e9b98a","#061223","#2a2a3a","#f6c48a",.7],[18,"#3a74b2","#a7c6df","#061223","#0e2f40","#f6d98a",.4],[90,"#2f6aa8","#9cbdd8","#061223","#0e2f40","#f6d98a",.3]]},_g=new Mt,bg=new Mt,Tr=new Mt,Js=(u,y)=>{let E=yg.k,D=0;for(;D<E.length-2&&E[D+1][0]<=u;)D++;let W=E[D],Q=E[D+1],ne=X((u-W[0])/(Q[0]-W[0]),0,1),oe=ne*ne*(3-2*ne);return typeof W[y]=="number"?W[y]+(Q[y]-W[y])*oe:new Mt(W[y]).lerp(new Mt(Q[y]),oe)},Uu=20,Fu=180,$d=new Mt("#0e2f40");function Ou(){let u=xg(),y=If(u,h.lat,h.lon);Uu=y.alt,Fu=y.az;let E=se.uMix.value,D=Uu,W=Js(D,1).lerp(Js(D,3),E),Q=Js(D,2).lerp(Js(D,4),E),ne=wr?X(wr.cloud/100,0,1):.3;se.uCloud.value=ne,W.lerp(Tr.set("#5b6672"),ne*.45*(1-E)*k(-6,10,D)),Q.lerp(Tr.set("#8a939c"),ne*.5*(1-E)*k(-6,10,D)),V.top.value.copy(W),V.hor.value.copy(Q),$d.copy(Js(D,4)),V.glow.value.copy(Js(D,5)),V.glowAmt.value=Js(D,6)*(1-ne*.6);let oe=D*Math.PI/180,le=Fu*Math.PI/180,re=new B(Math.sin(le)*Math.cos(oe),Math.sin(oe),-Math.cos(le)*Math.cos(oe));V.glowDir.value.copy(re),V.sunDisc.value=k(-1,2,D)*(1-ne*.8),se.uSkyTop.value.copy(W),se.uSkyHor.value.copy(Q);let ue=k(3,-7,D);se.uNight.value=ue;let Te=Lf(u),Ge=.5-.5*Math.cos(Te*2*Math.PI);if(D>-2){se.uSunDir.value.copy(re).setY(Math.max(re.y,.02)).normalize();let ot=k(25,2,D);se.uSunCol.value.set("#fff6e8").lerp(Tr.set("#ff9a5a"),ot).multiplyScalar((.55+.9*k(-2,30,D))*(1-ne*.55))}else se.uSunDir.value.set(-re.x,Math.max(.25,-re.y),-re.z).normalize(),se.uSunCol.value.set("#8fa8ff").multiplyScalar(.1+.14*Ge);se.uAmbTop.value.copy(W).multiplyScalar(.55).lerp(Tr.set("#16243a"),ue*.6).multiplyScalar(1-ue*.55),se.uAmbTop.value.r+=.02,se.uAmbTop.value.g+=.03,se.uAmbTop.value.b+=.05,se.uAmbBot.value.copy(Q).multiplyScalar(.18).addScalar(.01),H.uniforms.uA.value=k(-3,-12,D)*(1-ne*.75)+E*.25*k(8,-4,D),V.uStarA.value=X(k(4,-8,D)*(1-ne*.6)+.1+E*.2,0,1);let Ue=new Intl.DateTimeFormat("en-US",{timeZone:Fd,hour:"numeric",minute:"2-digit"}).format(u),qe=D>6?"day":D>-1?Fu<180?"sunrise":"sunset":D>-12?"twilight":"night",vt=wr?` \xB7 ${Math.round(wr.temp_f)}\xB0F ${wr.text}`:"";O("#clock").textContent=`Veneta ${Ue} \xB7 ${qe} \xB7 sun ${Math.round(D)}\xB0${vt}`}async function Yd(){try{let u=await fetch("weather.json");if(u.ok){let y=await u.json();y&&typeof y.temp_f=="number"&&(wr=y,window.__bw.weather=y,Ou())}}catch{}}Ou(),setInterval(Ou,3e4),(!C||G.has("wx"))&&(Yd(),setInterval(Yd,15*6e4));let Ie={t:new B(-8,.3,4),r:110,th:-.3,ph:.95},Ke={t:Ie.t.clone(),r:Ie.r,th:Ie.th,ph:Ie.ph},Nn=null,Bu=performance.now(),Zd=!1,Zi=!1,Ui=()=>innerWidth<innerHeight,Jd={valley:()=>({t:new B(Ui()?-10:-12,1.5,Ui()?-1:0),r:Ui()?205:140,th:2.3,ph:Ui()?.98:1.02}),west:()=>({t:new B(Ui()?1e3:1150,0,(Ui(),820)),r:Ui()?5600:3400,th:.08,ph:Ui()?.55:.74})},qo=Jd.valley,Mg=()=>{let u=dt.filter(D=>!D.local),y=0,E=0;return u.forEach(D=>{y+=D.x,E+=D.z}),y/=Math.max(1,u.length),E/=Math.max(1,u.length),{t:new B(y*.55,0,E*.55),r:Ui()?4800:2900,th:Math.atan2(y,E)+Math.PI+.35,ph:Ui()?.62:.72}},jd=u=>Math.atan2(Math.sin(u),Math.cos(u));function $o(u,y){let E={t:Ie.t.clone(),r:Ie.r,th:Ie.th,ph:Ie.ph},D={t:u.t.clone(),r:u.r,th:Ie.th+jd(u.th-Ie.th),ph:u.ph};if(Ke.t.copy(D.t),Ke.r=D.r,Ke.th=D.th,Ke.ph=D.ph,p){Ie.t.copy(D.t),Ie.r=D.r,Ie.th=D.th,Ie.ph=D.ph,Nn=null,Sg();return}let W=E.t.distanceTo(D.t),Q=Math.abs(Math.log(D.r/E.r)),ne=Math.log(1+W/Math.max(E.r,D.r,1))*.9;Nn={from:E,to:D,u:0,dur:y||X(1.3+Q*.32+ne*.9,1.3,4.2),lift:ne}}function Sg(){let u=O("#flash");u.classList.remove("on"),u.offsetWidth,u.classList.add("on")}function Ar(u){let y=innerWidth>=900,E=new B(Math.sin(u.th),0,Math.cos(u.th)),D=new B(E.z,0,-E.x);return y?u.t.addScaledVector(D,u.r*.2):u.t.y-=u.r*.09,u}function wg(u){if(u.type==="hq"){let W=Ye;return Ar({t:new B(0,Se(0,0)+16*W,0),r:70*W+1.5,th:Ie.th+.6,ph:1.08})}if(u.type==="city"){if(u.shadow){let Q=Yi,ne=new B(u.lx,6,u.lz).multiplyScalar(Q).add(Kd(1));return Ar({t:ne,r:40*Q,th:Ie.th+.3,ph:.95})}let W=u.local?16:80;return Ar({t:new B(u.x,u.hm/1e3*Yo(W)+.6,u.z),r:W,th:Math.atan2(u.x,u.z)+.55,ph:.98})}if(u.cluster){let W=u.cluster,Q=W.base,ne=u.top||12,oe=Math.atan2(u.x||.1,u.z||.1);return Ar({t:new B(W.x+u.x*Q,xt(W.x,W.z)/1e3*Yo(40*Q)+ne*.45*Q,W.z+u.z*Q),r:(36+ne*1.1)*Q,th:oe+.62,ph:.86})}let y=Yi,E=u.top||12,D=Math.atan2(u.x,u.z);return Ar({t:new B(u.x,E*.45,u.z).multiplyScalar(y).add(Kd(1)),r:(36+E*1.1)*y,th:D+.62,ph:.86})}function Tg(u){let y=Math.hypot(u.x,u.z),E=Math.max(14,y*(Ui()?1.55:1.15)+6),D=Vu(u,.5,new B),W=Math.atan2(u.x,u.z);return Ar({t:new B(u.x*.5,D.y*.45,u.z*.5),r:E,th:W+1.35,ph:.82})}let Yo=u=>2.6+12.4*k(Math.log(140),Math.log(2600),Math.log(Math.max(u,1))),Kd=u=>new B(0,xt(0,0)/1e3*Yo(Ie.r)+Aa*u,0);function Zo(){let u=innerWidth,y=innerHeight;K.setSize(u,y,!1),Me.aspect=u/y,Me.fov=u<y?60:46,Me.updateProjectionMatrix(),Qe.uScale.value=y*K.getPixelRatio()*.5/Math.tan(Me.fov*Math.PI/360),H.uniforms.uPx.value=K.getPixelRatio(),Gn&&(Gn.setSize(u,y),Gn.setPixelRatio(K.getPixelRatio())),Ci&&(Ci.setSize(u,y,K.getPixelRatio()),window.__bw.paint=Ci.res)}let Gn=null,Jo=null,Ci=null,Ea=null,Vn=!G.has("nopaint")&&localStorage.getItem("bw-paint")!=="0";function ku(){if(Gn&&(Gn.dispose&&Gn.dispose(),Gn=null,Jo=null),Ci&&(Ci.dispose(),Ci=null),Ea&&(Ea.dispose(),Ea=null),V.uPaint.value=Vn?1:0,Du.visible=Vn,Ei.material.blending=Vn?1:Pn,Ei.material.transparent=!Vn,Ei.material.depthWrite=Vn,Ei.material.needsUpdate=!0,Qe.uGlowK.value=Vn?.38:1,se.uHoloK.value=Vn?.5:1,se.uPaintK.value=Vn?1:0,Vn){try{Be.bloom&&(Ea=new _r(new Ne(innerWidth*Be.bloom,innerHeight*Be.bloom),.2,.45,.86)),Ci=jm(K,{half:We,tierName:_e,bloomPass:Ea}),Ci.setSize(innerWidth,innerHeight,K.getPixelRatio()),window.__bw.paint=Ci.res}catch(u){console.warn("paint off",u),Ci=null}return}if(Be.bloom)try{Gn=new Au(K),Gn.addPass(new Eu(he,Me)),Jo=new _r(new Ne(innerWidth*Be.bloom,innerHeight*Be.bloom),.45,.45,.78),Gn.addPass(Jo),Gn.setPixelRatio(K.getPixelRatio()),Gn.setSize(innerWidth,innerHeight)}catch(u){console.warn("bloom off",u),Gn=null}}ku(),addEventListener("resize",Zo),Zo();let Es={built:1,prototype:1,idea:1},Qd=Pt.uniforms.uBoost.value,zu=new Array(9).fill(1);function ef(u){for(let y=0;y<8;y++)zu[y]=u==null?1:y===u?1.7:.22;zu[8]=1}let Kn=new Map,Ca=null,Ra=0,tf=0,js=null,Gu=0,nf=new So,sf=new Ne,Pa=new B,Ia=new B,Er=new B,Cr=(u,y)=>(Pa.copy(u).applyMatrix4(Me.matrixWorldInverse),Pa.z>-Me.near?null:(Pa.copy(u).project(Me),y[0]=(Pa.x+1)/2*innerWidth,y[1]=(1-Pa.y)/2*innerHeight,y)),rf=(u,y,E,D,W,Q)=>{let ne=W-E,oe=Q-D,le=ne*ne+oe*oe,re=le?((u-E)*ne+(y-D)*oe)/le:0;return re=X(re,0,1),Math.hypot(u-E-ne*re,y-D-oe*re)},Ag=22,Eg=12;function Cg(u,y){let E=[],D=[0,0],W=[0,0],Q=[0,0],ne=new B().setFromMatrixColumn(Me.matrixWorld,0);return Xo.forEach(oe=>{if(oe.type==="place"&&!Es[oe.lane])return;let le=en(oe,xn),re,ue,Te=le.p.y;if(oe.type==="hq"?(re=22*le.s,ue=34*le.s):oe.type==="city"?(re=(oe.R||.3)*9*le.s,ue=(oe.top+1)*le.s):(re=(oe.games?11:9)*le.s,ue=(le.top+2)*le.s,oe.games&&!oe.cluster&&(Te-=4*le.s)),Ia.set(le.p.x,Te,le.p.z),Er.set(le.p.x,Te+ue,le.p.z),!Cr(Ia,D)||!Cr(Er,W))return;Er.set(le.p.x,Te+ue*.5,le.p.z),Cr(Er,Q);let Ge=Q[0],Ue=Q[1];Er.set(le.p.x,Te+ue*.5,le.p.z).addScaledVector(ne,re*.5);let qe=Cr(Er,[0,0]),vt=qe?Math.hypot(qe[0]-Ge,qe[1]-Ue):0,ot=Math.max(0,rf(u,y,D[0],D[1],W[0],W[1])-vt*.6);ot<Ag&&E.push({it:oe,d:ot})}),E.sort((oe,le)=>oe.d-le.d)}let Rg=dt.map(u=>{let y=[];for(let E=0;E<=40;E++){let D=E/40;y.push([u.curve.getPoint(D),D])}return y});function Vu(u,y,E=new B){return u.curve.getPoint(y,E),E.y+=(xt(0,0)+(u.hm-xt(0,0))*y)/1e3*se.uExag.value,E}function Pg(u,y){let E=[],D=[0,0],W=[0,0],Q=xt(0,0);return dt.forEach((ne,oe)=>{if(!ne.route)return;let le=1e9,re=null;for(let[ue,Te]of Rg[oe]){Ia.copy(ue),Ia.y+=(Q+(ne.hm-Q)*Te)/1e3*se.uExag.value;let Ge=Cr(Ia,re===D?W:D);Ge&&re&&(le=Math.min(le,rf(u,y,re[0],re[1],Ge[0],Ge[1]))),re=Ge}le<Eg&&E.push({it:ne.route,d:le})}),E.sort((ne,oe)=>ne.d-oe.d)}function Hu(u,y){Me.updateMatrixWorld(),gg(),sf.set(u/innerWidth*2-1,-(y/innerHeight)*2+1),nf.setFromCamera(sf,Me);let E=null;for(let oe of nf.intersectObject(Zs,!1)){let le=Xo[oe.instanceId];if(le&&(le.type!=="place"||Es[le.lane])){E=le;break}}let D=Cg(u,y);E&&!D.some(oe=>oe.it===E)&&D.unshift({it:E,d:0});let W=Pg(u,y);if(W.length&&(!D.length||D[0].d>=10&&W[0].d<D[0].d))return{kind:"route",list:W.filter(le=>le.d<W[0].d+6).map(le=>le.it)};if(!D.length)return{kind:null,list:[]};let ne=D.filter(oe=>oe.d<D[0].d+5);if(ne.length>1&&E&&ne[0].d===0&&ne.filter(oe=>oe.d===0).length===1&&(ne=[ne[0]]),ne.length>1&&E){let oe=ne.findIndex(le=>le.it===E);oe>0&&ne.unshift(ne.splice(oe,1)[0])}return{kind:"marker",list:ne.map(oe=>oe.it)}}function af(u,y){return Hu(u,y).list[0]||null}function Cs(){Bu=performance.now(),Et&&Bg(),Nn&&(Nn=null,Ke.t.copy(Ie.t),Ke.r=Ie.r,Ke.th=Ie.th,Ke.ph=Ie.ph),si.isTour()&&si.stopTour()}let jo=.35,Wu=7e3;i.addEventListener("pointerdown",u=>{if(Ri>=0){Ri=Math.max(Ri,.985);return}if(Zi&&(i.setPointerCapture(u.pointerId),Kn.set(u.pointerId,{x:u.clientX,y:u.clientY,b:u.button,sh:u.shiftKey}),Cs(),Kn.size===1&&(Ca={x:u.clientX,y:u.clientY,t:performance.now()},Gu=0),Kn.size===2)){let[y,E]=[...Kn.values()];Ra=Math.hypot(y.x-E.x,y.y-E.y),tf=Ke.r,js={x:(y.x+E.x)/2,y:(y.y+E.y)/2}}});let Ko={x0:-820,x1:2980,z0:-760,z1:2300},of=(u,y)=>{let E=Ke.r*.0016*(60/Me.fov),D=new B(Math.sin(Ke.th),0,Math.cos(Ke.th)),W=new B(D.z,0,-D.x);Ke.t.addScaledVector(W,-u*E).addScaledVector(D,-y*E),Ke.t.x=X(Ke.t.x,Ko.x0,Ko.x1),Ke.t.z=X(Ke.t.z,Ko.z0,Ko.z1)};i.addEventListener("pointermove",u=>{let y=Kn.get(u.pointerId);if(!y){u.pointerType==="mouse"&&Zi&&Lg(u.clientX,u.clientY);return}let E=u.clientX-y.x,D=u.clientY-y.y;if(y.x=u.clientX,y.y=u.clientY,Gu+=Math.abs(E)+Math.abs(D),Bu=performance.now(),Kn.size===1)y.b===2||y.b===1||y.sh?of(E,D):(Ke.th-=E*.0058,Ke.ph=X(Ke.ph-D*.0042,.12,1.42));else if(Kn.size===2){let[W,Q]=[...Kn.values()],ne=Math.hypot(W.x-Q.x,W.y-Q.y);Ra&&(Ke.r=X(tf*Ra/ne,jo,Wu));let oe={x:(W.x+Q.x)/2,y:(W.y+Q.y)/2};js&&of(oe.x-js.x,oe.y-js.y),js=oe}});let Ig=u=>{let y=Kn.get(u.pointerId);Kn.delete(u.pointerId),Kn.size<2&&(Ra=0,js=null),Ca&&Kn.size===0&&Gu<10&&performance.now()-Ca.t<500&&(!y||y.b===0)&&cf(u.clientX,u.clientY),Kn.size===0&&(Ca=null)};i.addEventListener("pointerup",Ig),i.addEventListener("pointercancel",u=>{Kn.delete(u.pointerId),Ca=null,Ra=0,js=null}),i.addEventListener("contextmenu",u=>u.preventDefault()),i.addEventListener("wheel",u=>{u.preventDefault(),Zi&&(Cs(),Ke.r=X(Ke.r*(1+X(u.deltaY*.0015,-.3,.3)),jo,Wu))},{passive:!1});let lf=0;function cf(u,y){if(si.eat())return;let E=Hu(u,y),D=E.list[0],W=performance.now();E.list.length>1?si.pick(E.list,u,y,E.kind):D?si.open(D):W-lf<350?(si.close(),Qo.home()):si.current()&&si.close(),lf=W}let uf=0;function Lg(u,y){let E=performance.now();if(E-uf<60)return;uf=E;let D=af(u,y);fi=D,i.style.cursor=D?"pointer":"grab"}addEventListener("keydown",u=>{if(!Zi||u.target&&/INPUT|TEXTAREA/.test(u.target.tagName)&&u.target.type!=="range")return;let y=u.key;y==="ArrowLeft"?(Cs(),Ke.th+=.12):y==="ArrowRight"?(Cs(),Ke.th-=.12):y==="ArrowUp"?(Cs(),Ke.ph=Math.max(.12,Ke.ph-.06)):y==="ArrowDown"?(Cs(),Ke.ph=Math.min(1.42,Ke.ph+.06)):y==="+"||y==="="?(Cs(),Ke.r=Math.max(jo,Ke.r*.85)):y==="-"||y==="_"?(Cs(),Ke.r=Math.min(Wu,Ke.r*1.18)):(y==="h"||y==="Home")&&(si.close(),Qo.home())});let La={v:se.uMix.value},Qo={focus(u){let y=u.type==="route"?Tg(u.city):wg(u);Rs&&!p&&Zi?Fg(u,y):$o(y)},mark(u){let y=u&&u.type==="route";y&&(u=u.city),Ut=u,ds.visible=!!u,Pt.uniforms.uSelR.value=y&&u.rid!=null?u.rid:-1,y&&(Pt.uniforms.uSelT.value=p?11.5:Hn),ef(!y&&u&&u.type==="city"&&!u.shadow?u.grp:null)},filter(u){for(let y of["built","prototype","idea"])Es[y]=u==="all"||u===y?1:0},home(){$o(qo())},routes(){$o(Mg(),p?0:3.4),ef(null)},scale(u){$o((Jd[u]||qo)(),p?0:u==="west"?3.6:3.2),Zu=u,si.markScale(u),document.body.dataset.scale=u},twin(u){La.v=u,p&&(se.uMix.value=u)},flightMs:()=>Rs&&!p?4800:3e3,touring(u){Zd=u},chime(u){let y=n.getSound();if(y&&y.on&&u.type==="route"){y.route?y.route():y.chime(6);return}y&&y.on&&y.chime(u.type==="place"?{built:0,prototype:2,idea:4}[u.lane]:u.type==="hq"?5:3)}},si=t(Qo);O("#btnSound").onclick=()=>{let u=n.getSound();n.setSound(!(u&&u.on))},se.uMix.value=La.v=+O("#twin").value/100;let Rs=!p&&localStorage.getItem("bw-fly")!=="0",Et=null,Dg=u=>{let y=Math.sin(u.ph);return new B(u.t.x+u.r*y*Math.sin(u.th),u.t.y+u.r*Math.cos(u.ph),u.t.z+u.r*y*Math.cos(u.th))},el=(()=>{let u=new On,y=new oi({color:z("#3a4380"),side:Tn}),E=new Vt(new Bs(1,0).scale(.32,.26,1.15),new oi({color:z("#262c58")}));u.add(E);let D=new Vt(new Bs(.3,0),new oi({color:z("#10132a")}));D.position.set(0,.08,-1.15),u.add(D);let W=new Vt(new Fs(.08,.4,4).rotateX(-Math.PI/2),new oi({color:z("#c8a050")}));W.position.set(0,.05,-1.5),u.add(W);let Q=re=>{let ue=new Zt;return ue.setAttribute("position",new et([0,0,-.5,0,0,.55,re*2.6,.05,.35,re*2.6,.05,.35,re*3.3,.1,.9,0,0,.55,0,0,-.5,re*2.6,.05,.35,re*1.6,0,-.35],3)),ue},ne=new Vt(Q(-1),y),oe=new Vt(Q(1),y);u.add(ne,oe);let le=new Vt(new Zt().setAttribute("position",new et([0,0,.8,-.45,0,1.7,.45,0,1.7],3)),y);return u.add(le),u.children.forEach(re=>{re.frustumCulled=!1}),u.visible=!1,he.add(u),{g:u,wl:ne,wr:oe}})(),Ji=document.createElement("div");Ji.id="arrive",Ji.setAttribute("role","status"),Ji.innerHTML="<i></i><div><b></b><small></small></div>",document.body.appendChild(Ji);let Ks=document.createElement("div");Ks.id="crowhud",Ks.className="sc",Ks.setAttribute("aria-hidden","true"),Ks.innerHTML="<span>height <b>0 m</b></span><span>to go <b>0 km</b></span>",document.body.appendChild(Ks);let hf=0,Ng=u=>u.type==="place"?`${{built:"Built",prototype:"Prototype",idea:"Idea"}[u.lane]} \xB7 ${u.p.status||""}`:u.type==="hq"?"Dojo Studios \xB7 home base":u.type==="route"?`Flight path \xB7 ${(d[u.campaign]||{}).name||""}`:u.sub||"",Ug=u=>u.type==="place"?m[u.lane]:u.type==="hq"?"#e8b53a":u.color||u.city&&u.city.color||"#e8b53a";function df(u){let y=u.type==="hq"?"Veneta HQ":(u.type==="route",u.name);Ji.querySelector("b").textContent=y;let E=Ng(u);E.length>64&&(E=E.slice(0,62).replace(/[\s·]+$/,"")+"\u2026"),Ji.querySelector("small").textContent=E,Ji.style.setProperty("--k",Ug(u)),Ji.classList.add("show"),clearTimeout(hf),hf=setTimeout(()=>Ji.classList.remove("show"),3200),window.__bw.arrived=y}function Fg(u,y){Et||Pr();let E=Me.position.clone(),D=Ie.r;Ke.t.copy(y.t),Ke.r=y.r,Ke.th=Ie.th+jd(y.th-Ie.th),Ke.ph=y.ph,Nn=null;let W={t:y.t.clone(),r:y.r,th:Ke.th,ph:y.ph},Q=Dg(W),ne;if(u.type==="route"){let ue=u.city,Te=Math.hypot(ue.x,ue.z),Ge=Te*.03+.25,Ue=new B(0,Ge,0),qe=ht=>Vu(ue,ht,new B).add(Ue),vt=new B(ue.x,0,ue.z).normalize(),ot=qe(0).addScaledVector(vt,-Te*.16);ot.y+=Ge*2.5,ne=[E,ot,qe(.1),qe(.32),qe(.55),qe(.78),qe(.95),Q]}else{let ue=y.t,Te=Q.clone().sub(ue),Ge=new B(Te.x,0,Te.z),Ue=Ge.length()||1;Ge.multiplyScalar(1/Ue);let qe=ue.clone().addScaledVector(Ge,Ue*1.7+y.r*.5);qe.y=Math.max(Se(qe.x,qe.z)+y.r*.1,ue.y-y.r*.15);let vt=E.distanceTo(qe),ot=E.clone().lerp(qe,.55);ot.y=Math.max(ot.y,Se(ot.x,ot.z))+vt*.06;let ht=ue.clone().addScaledVector(Ge,Ue*.9);ht.y=Math.max(qe.y,ue.y)+y.r*.05,ne=[E,ot,qe,ht,Q]}let oe=new oa(ne,!1,"centripetal"),le=oe.getLength(),re=X(2.8+Math.log(1+le/Math.max(y.r,.5))*.5,3,5.2);Et={x:u,o:W,curve:oe,u:0,dur:re,r0:D,card:!1,look:Ie.t.clone(),from:{t:Ie.t.clone(),r:Ie.r,th:Ie.th,ph:Ie.ph},prevF:new B,bank:0,len:le},Ji.classList.remove("show"),document.body.classList.add("crowing")}let ff=u=>{let y=u*u*(3-2*u),E=1-Math.pow(1-u,3);return y*.45+E*.55};function Og(u){Et.u+=u/Et.dur;let y=Math.min(1,Et.u),E=ff(y);Ie.r=Math.exp(Math.log(Et.r0)+(Math.log(Et.o.r)-Math.log(Et.r0))*k(0,1,E)),y>=.8&&!Et.card&&(Et.card=!0,df(Et.x)),Et.u>=1&&Xu()}function pf(){if(!Et)return;let u=Math.min(1,Et.u),y=ff(u),E=Et.curve.getPointAt(y),D=Et.curve.getPointAt(Math.min(1,y+.04)),W=Math.max(.01,Ie.r*.02),Q=Se(E.x,E.z)+W;E.y<Q&&(E.y=Q);let ne=D.lerp(Et.o.t,k(.5,.97,u));Et.look.copy(ne),Me.position.copy(E),Me.up.set(0,1,0),Me.lookAt(ne);let oe=ne.clone().sub(E).setY(0).normalize(),le=Et.prevF.lengthSq()?Et.prevF.x*oe.z-Et.prevF.z*oe.x:0;Et.prevF.copy(oe),Et.bank+=(X(-le*40,-.35,.35)-Et.bank)*.08,Me.rotateZ(Et.bank*(1-k(.8,1,u)));let re=E.distanceTo(ne);Me.near=X(re*.002,.002,25),Me.far=Math.max(900,Ie.r*70),Me.updateProjectionMatrix();let ue=k(.02,.12,u)*(1-k(.78,.9,u)),Te=el;if(Te.g.visible=ue>.02,Te.g.visible){let qe=Math.max(Me.near*30,re*.045),vt=new B,ot=new B(0,1,0).applyQuaternion(Me.quaternion);Me.getWorldDirection(vt),Te.g.position.copy(E).addScaledVector(vt,qe).addScaledVector(ot,-qe*.2),Te.g.quaternion.copy(Me.quaternion),Te.g.rotateX(-.12),Te.g.scale.setScalar(qe*.16*ue);let ht=u<.5?Math.sin(Hn*9)*.55:Math.sin(Hn*3.2)*.12;Te.wl.rotation.z=-ht,Te.wr.rotation.z=ht}let Ge=Math.max(0,(E.y-Se(E.x,E.z))/Math.max(se.uExag.value,.1)*1e3),Ue=Et.len*(1-y);Ks.querySelector("span b").textContent=Ge>=1e4?(Ge/1e3).toFixed(0)+" km":Math.round(Ge)+" m",Ks.querySelector("span:last-child b").textContent=(Ue<10?Ue.toFixed(1):Math.round(Ue))+" km"}function Xu(){if(!Et)return;let u=Et.o;Et.card||df(Et.x),Ie.t.copy(u.t),Ie.r=u.r,Ie.th=u.th,Ie.ph=u.ph,Ke.t.copy(u.t),Ke.r=u.r,Ke.th=u.th,Ke.ph=u.ph,Et=null,el.g.visible=!1,document.body.classList.remove("crowing"),Me.up.set(0,1,0),Pr()}function Bg(){if(!Et)return;let u=Et.look,y=Me.position,E=y.clone().sub(u),D=Math.max(E.length(),jo);if(Et.u<.03){let W=Et.from;Ie.t.copy(W.t),Ie.r=W.r,Ie.th=W.th,Ie.ph=W.ph,Ke.t.copy(W.t),Ke.r=W.r,Ke.th=W.th,Ke.ph=W.ph,Et=null,el.g.visible=!1,document.body.classList.remove("crowing");return}Ie.t.copy(u),Ie.r=D,Ie.ph=X(Math.acos(X(E.y/D,-1,1)),.12,1.42),Ie.th=Math.atan2(E.x,E.z),Ke.t.copy(Ie.t),Ke.r=Ie.r,Ke.th=Ie.th,Ke.ph=Ie.ph,Et=null,el.g.visible=!1,document.body.classList.remove("crowing"),Me.up.set(0,1,0)}let Da=O("#btnFly"),qu=O("#btnPaint");function $u(){for(let[u,y,E,D]of[[Da,Rs,"Fly on","Fly off"],[qu,Vn,"Painted","Plain"]])u&&(u.classList.toggle("on",y),u.setAttribute("aria-pressed",y),u.querySelector("span").textContent=y?E:D)}Da&&(Da.onclick=()=>{mf(!Rs),$u()}),qu&&(qu.onclick=()=>{wf(!Vn),$u()}),p&&Da&&(Da.hidden=!0),$u();function mf(u){Rs=!!u&&!p;try{localStorage.setItem("bw-fly",Rs?"1":"0")}catch{}return!Rs&&Et&&Xu(),Rs}let gf=performance.now(),vf={getDelta(){let u=performance.now(),y=(u-gf)/1e3;return gf=u,y}},Hn=0,Na=!1,xf=0,Rr=[],Yu=16,yf=0,tl=0,_f=u=>u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;function Pr(){let u=Math.sin(Ie.ph);Me.position.set(Ie.t.x+Ie.r*u*Math.sin(Ie.th),Ie.t.y+Ie.r*Math.cos(Ie.ph),Ie.t.z+Ie.r*u*Math.cos(Ie.th));let y=Se(Me.position.x,Me.position.z)+Math.max(.03,Ie.r*.015);Me.position.y<y&&(Me.position.y=y),Me.lookAt(Ie.t),Me.near=X(Ie.r*.004,.01,25),Me.far=Math.max(900,Ie.r*70),Me.updateProjectionMatrix()}let Ri=-1,bf={from:null},Zu="",kg=0;function zg(u){let y=Math.pow(10,Math.floor(Math.log10(u))),E=u/y;return(E<1.5?1:E<3.5?2:E<7.5?5:10)*y}function nl(u){let y=Ie.r;se.uCamR.value=y,se.uExag.value=Yo(y);let E=Math.log10(Math.max(y,.5)*.09);se.uGridS.value=Math.pow(10,Math.floor(E)),se.uGridF.value=E-Math.floor(E),se.uContour.value=X(zg(y*1.1),10,1e3),se.uFogD.value=1/(y*(gt.west?4.2:3.2)+40);let D=_g.copy(V.hor.value).lerp(Tr.set("#9fb3c4"),.1),W=bg.copy($d).multiplyScalar(.7);se.uFogCol.value.copy(D).lerp(W,k(0,.45,se.uMix.value)),Qe.uFogColor.value.copy(se.uFogCol.value),Qe.uSky.value.copy(V.hor.value).lerp(V.glow.value,.12).lerp(Tr.set("#0b2733"),se.uMix.value*.6),Qe.uFogDensity.value=.55/(y*2.3+1),jn=X(y/(Vn?95:55),1,14),ui=X(y/70,1,18),hi=X(y/45,1,22),_t.value=X(y/45,.05,70),Jt.value=_t.value;let Q=Se(0,0);Bt.set(0,Q+Aa*jn,0),ii.root.position.copy(Bt),ii.root.scale.setScalar(Yi*jn),ii.ps.value=Yi*jn,Y.position.set(0,Q,0),Y.scale.setScalar(Ye*hi),ge.value=Ye*hi;let ne=Q+30*Ye*hi;Ze.position.set(0,ne,0),Ze.scale.set(.035*jn,Math.max(.01,Bt.y-ne),.06*jn);for(let re of R){let ue=re.base*ui;re.c.root.position.set(re.x,Se(re.x,re.z),re.z),re.c.root.scale.setScalar(ue),re.c.ps.value=ue}J.position.set(Ie.t.x,7.5+se.uExag.value*.8,Ie.t.z),J.scale.set(Math.max(400,y*6),1,Math.max(400,y*6)),J.material.uniforms.uA.value=(1-k(260,700,y))*k(4,25,y),J.visible=!!Be.clouds&&J.material.uniforms.uA.value>.01;{let re=hs?Math.pow(k(Math.log(150),Math.log(1500),Math.log(Math.max(y,1))),1.7):0;se.uIsl.value.set(Ln.x+(st.x-Ln.x)*re,Ln.y+(st.y-Ln.y)*re,Ln.z+(st.z-Ln.z)*re,Ln.w+(st.w-Ln.w)*re)}De.visible=!1,De.position.set(Ie.t.x,-.6*se.uExag.value,Ie.t.z),De.scale.set(Math.max(2e3,y*110),1,Math.max(2e3,y*110)),M.position.copy(Me.position),M.scale.setScalar(Me.far*.9),$.position.copy(Me.position),$.scale.setScalar(Me.far*.85);let oe=1;gt.west&&gt.west.mesh&&gt.west.mesh.material.uniforms.uCut.value.set(dn.x+zn,dn.y+zn,dn.z-2*zn,dn.w-2*zn);let le=y*.0025+.01;for(let re of je)re.m.uniforms.uLift.value=le,re.t==="valley"?re.m.uniforms.uVis.value=1-k(260,700,y):(re.m.uniforms.uVis.value=1,re.m.uniforms.uCut.value.copy(oe?dn:ke));if(Ut){let re=en(Ut,xn);ds.position.copy(re.p);let ue=Ut.type==="hq"?2.1:Ut.type==="city"?.12:Ut.games&&!Ut.cluster?1.05:.9;ds.scale.setScalar(re.s*ue*(Ut.type==="city"?8:1)),Ut.games&&!Ut.cluster&&(ds.position.y+=(Ee+.5)*re.s),gt.valley.mesh.material.uniforms.uSel.value.set(re.p.x,re.p.z,Math.max(.3,re.s*6),1),gt.west&&gt.west.mesh&&gt.west.mesh.material.uniforms.uSel.value.copy(gt.valley.mesh.material.uniforms.uSel.value),Ei.material.uniforms.uSel.value.set(Ut.cluster||Ut.type!=="place"?999:Ut.x,Ut.cluster||Ut.type!=="place"?999:Ut.z,1)}else gt.valley.mesh.material.uniforms.uSel.value.w=-1,gt.west&&gt.west.mesh&&(gt.west.mesh.material.uniforms.uSel.value.w=-1),Ei.material.uniforms.uSel.value.z=-1;if(kg++%20===0){let re=y<450?"valley":"west";re!==Zu&&(Zu=re,si.markScale(re),document.body.dataset.scale=re)}}function Ju(){if(Na)return;let u=Math.min(vf.getDelta(),.05);Hn+=u,se.uTime.value=p?12:Hn,xf++,Rr.push(u*1e3),Rr.length>120&&Rr.shift(),Yu=Yu*.95+u*1e3*.05,!C&&!G.has("tier")&&Hn>4&&Hn-yf>2&&(yf=Hn,Yu>30?tl++:tl=0,tl>=2&&(tl=0,_e==="high"?_e="med":_e==="med"?_e="low":K.getPixelRatio()>.75&&(Be={...Be,dpr:Math.max(.75,K.getPixelRatio()-.25)}),Be=de[_e]&&Be.dpr>=de[_e].dpr?de[_e]:Be,window.__bw.tier=_e,ut()));for(let y of["built","prototype","idea"]){let E=Pe[y];E.value+=(Es[y]-E.value)*Math.min(1,u*4.5),Math.abs(E.value-Es[y])<.004&&(E.value=Es[y]),ii.lanes[y].visible=E.value>.06,R.forEach(D=>D.c.lanes[y].visible=E.value>.06)}for(let y=0;y<9;y++)Qd[y]+=(zu[y]-Qd[y])*Math.min(1,u*3);if(se.uMix.value+=(La.v-se.uMix.value)*Math.min(1,u*5),ae.rotation.y=p?.4:Hn*.6,ce[0].rotation.z=Hn*.3,ce[1].rotation.z=-Hn*.22,ae.position.y=28.5+Math.sin(Hn*.8)*.25,ii.update(Hn,u),R.forEach(y=>y.c.update(Hn,u)),Ri>=0){Ri+=u/5.4;let y=_f(Math.min(1,Ri)),E=qo(),D=bf.from;Ie.t.lerpVectors(D.t,E.t,y),Ie.r=Math.exp(Math.log(D.r)+(Math.log(E.r)-Math.log(D.r))*y),Ie.th=D.th+(E.th-D.th)*y,Ie.ph=D.ph+(E.ph-D.ph)*y,Ri>=1&&(Ri=-1,Zi=!0,Ke.t.copy(Ie.t),Ke.r=Ie.r,Ke.th=Ie.th,Ke.ph=Ie.ph,Mf())}else if(Et)Og(u);else if(Nn){Nn.u+=u/Nn.dur;let y=_f(Math.min(1,Nn.u)),E=Nn.from,D=Nn.to;Ie.t.lerpVectors(E.t,D.t,y),Ie.r=Math.exp(Math.log(E.r)+(Math.log(D.r)-Math.log(E.r))*y+Math.sin(Math.PI*y)*Nn.lift),Ie.th=E.th+(D.th-E.th)*y,Ie.ph=E.ph+(D.ph-E.ph)*y-Math.sin(Math.PI*y)*.1,Nn.u>=1&&(Nn=null)}else{let y=performance.now()-Bu>7e3;!p&&(!Zi||y&&Kn.size===0)&&!Zd&&(Ke.th+=u*(Ut?.05:.025));let E=1-Math.exp(-u*3.2);Ie.t.lerp(Ke.t,E),Ie.r=Math.exp(Math.log(Ie.r)+(Math.log(Ke.r)-Math.log(Ie.r))*E),Ie.ph+=(Ke.ph-Ie.ph)*E,Ie.th+=(Ke.th-Ie.th)*E}if(Et||Pr(),nl(u),Et&&pf(),gn){let y=gn.geometry.attributes.position;nn.forEach((E,D)=>{E.u+=u*E.sp,E.u>1&&(E.u=.06),E.c.curve.getPoint(E.u,xn);let W=(xt(0,0)+(E.c.hm-xt(0,0))*E.u)/1e3*se.uExag.value;y.setXYZ(D,xn.x,xn.y+W,xn.z)}),y.needsUpdate=!0}{let y=Kt.geometry.attributes.position;dt.forEach((E,D)=>{let W=E.hm/1e3*se.uExag.value;y.setXYZ(D*2,E.x,W+.05*_t.value,E.z),y.setXYZ(D*2+1,E.x,W+E.top*.6*_t.value,E.z)}),y.needsUpdate=!0}ds.visible&&(Xd.rotation.y=Hn*.5,Nu.rotation.y=-Hn*.8),Hd(u),Sf(u),requestAnimationFrame(Ju)}function Mf(){document.body.classList.add("live")}let Ua={time:0,mix:0,night:0,amt:G.has("pdbg")?0:1,bloom:!0,bloomStrength:.5,pre:()=>{Pt.uniforms.uCore.value=1},post:()=>{Pt.uniforms.uCore.value=0}};function Sf(u){if(Ci){Ua.time=se.uTime.value,Ua.mix=se.uMix.value,Ua.night=se.uNight.value,Ua.bloomStrength=.16+se.uMix.value*.2+se.uNight.value*.1,Ci.render(he,Me,u,Ua);return}Me.layers.enableAll(),Gn?(Jo.strength=.32+se.uMix.value*.3+se.uNight.value*.12,Gn.render(u)):K.render(he,Me),Me.layers.set(0)}function wf(u){Vn=!!u;try{localStorage.setItem("bw-paint",u?"1":"0")}catch{}return ku(),Zo(),document.body.classList.toggle("painted",Vn),Vn}document.body.classList.toggle("painted",Vn);function Gg(){return Xe("west").then(u=>{hs=u,Ve(u,Be.wSeg,{edge:260,waveS:.09,urbS:7,shStep:2.6,shFloor:.62}),u.mesh.material.uniforms.uCut.value.copy(dn),Dt.uWH.value=u.tex,Dt.uWR.value.copy(u.rect),Dt.uHasW.value=1,st.set(u.rect.x+150,u.rect.y+150,u.rect.x+u.rect.z-150,u.rect.y+u.rect.w-150);let y=gt.valley.mesh.material.uniforms;y.uWHT.value=u.tex,y.uWRect.value.copy(u.rect),y.uBlendW.value=1,y.uFeather.value=zn;let E=gt.valley.mesh.material;E.transparent=!0,E.depthWrite=!0,E.polygonOffset=!0,E.polygonOffsetFactor=-1,E.polygonOffsetUnits=-4,E.needsUpdate=!0,gt.valley.mesh.renderOrder=-4,Sr=Ct(u,[["coast","#00e5ff",.22,.9],["border","#e8b53a",.3,.8],["states","#ff3df0",.16,.55],["lakes","#7ef4ff",.14,.6],["rivers","#38c8ff",.22,.6],["roads","#f0c050",.14,.4]]),tn(u,!1),dt.forEach(D=>{D.hm=xt(D.x,D.z)}),window.__bw.westReady=!0}).catch(u=>{console.warn("West terrain unavailable",u),window.__bw.westError=String(u)})}let Vg=document.fonts&&document.fonts.load?Promise.all([document.fonts.load('italic 500 40px "Cormorant Garamond"')]).catch(()=>{}):Promise.resolve();await Promise.race([Vg,new Promise(u=>setTimeout(u,1800))]),di(),tn(zt,!0);let Hg=900;Ie.r=Hg,Ie.ph=.55,Ie.th=-.8,Ie.t.set(40,0,60),Ke.t.copy(Ie.t),Ke.r=Ie.r,Ke.ph=Ie.ph,Ke.th=Ie.th,Pr(),nl(0),requestAnimationFrame(Ju);let Wg=Gg();if(n.startSplash(!0,()=>{if(C||p){let y=qo();Ie.t.copy(y.t),Ie.r=y.r,Ie.th=y.th,Ie.ph=y.ph,Ke.t.copy(y.t),Ke.r=y.r,Ke.th=y.th,Ke.ph=y.ph,Zi=!0,Mf()}else bf.from={t:Ie.t.clone(),r:Ie.r,th:Ie.th,ph:Ie.ph},Ri=0;let u=()=>{si.deep()};if(Zi)u();else{let y=setInterval(()=>{Zi&&(clearInterval(y),u())},100)}}),G.has("hide")){let u=G.get("hide").split(",");u.includes("district")&&(ii.root.visible=!1),u.includes("hq")&&(Y.visible=!1),u.includes("beam")&&(Ze.visible=!1),u.includes("routes")&&(It.visible=!1),u.includes("plat")&&(Ei.visible=!1),u.includes("dlanes")&&Object.values(ii.lanes).forEach(y=>y.visible=!1)}O("#sline").textContent=`${l.built} built \xB7 ${l.prototype} rising \xB7 ${l.idea} in the fog \xB7 ${o.length} routes out of Veneta`,K.domElement.addEventListener("webglcontextlost",u=>{u.preventDefault(),Na=!0,document.body.classList.add("lost")}),window.__bw.ready=!0;let Fa=()=>[c,...o,...r];Object.assign(window.__bw,{items:()=>Fa().map(u=>u.id),select:u=>{let y=Fa().find(E=>E.id===u);return y&&si.open(y),!!y},screen:u=>{let y=Fa().find(W=>W.id===u);if(!y)return null;let E=en(y,new B),D=E.p.clone();return D.y+=(y.type==="hq"?14:y.type==="city"?(y.top||1)*.5:(E.top||10)*.5)*E.s,y.games&&!y.cluster&&(D.y-=0),D.project(Me),[(D.x+1)/2*innerWidth,(1-D.y)/2*innerHeight,D.z]},settle:()=>{Et&&Xu(),Nn&&(Nn.u=1),Ri=Ri>=0?1:Ri,Ie.t.copy(Ke.t),Ie.r=Ke.r,Ie.th=Ke.th,Ie.ph=Ke.ph,se.uMix.value=La.v,Pr(),nl(0)},rise:(u,y)=>{Es[u]=y},pick:(u,y)=>{let E=af(u,y);return E?E.id:null},pickAll:(u,y)=>{let E=Hu(u,y);return{kind:E.kind,ids:E.list.map(D=>D.id)}},tapAt:(u,y)=>cf(u,y),routeScreen:(u,y=.5)=>{Me.updateMatrixWorld();let E=dt.find(W=>W.route&&W.route.id===u);if(!E)return null;let D=[0,0];return Cr(Vu(E,y),D)},cam:()=>({t:Ie.t.toArray(),r:Ie.r,th:Ie.th,ph:Ie.ph,goal:{t:Ke.t.toArray(),r:Ke.r},flying:!!Nn||!!Et,crow:Et?+Et.u.toFixed(3):null}),selR:()=>Pt.uniforms.uSelR.value,fly:u=>{let y=[...Fa(),...o.filter(E=>E.route).map(E=>E.route)].find(E=>E.id===u);return y?(si.open(y),!!Et):!1},crowAt:u=>{Et&&(Et.u=u)},setFly:u=>mf(u),setPaint:u=>wf(u),pause:()=>{Na=!0},resume:()=>{Na&&(Na=!1,vf.getDelta(),requestAnimationFrame(Ju))},renderOnce:()=>{Et||Pr(),nl(0),Et&&pf();for(let u=0;u<4;u++)Hd(.5);Sf(.016)},stats:()=>{let u=[...Rr].sort((y,E)=>y-E);return{frames:xf,avg:Rr.reduce((y,E)=>y+E,0)/Math.max(1,Rr.length),p50:u[u.length>>1],p95:u[Math.floor(u.length*.95)],dpr:K.getPixelRatio(),calls:K.info.render.calls,tris:K.info.render.triangles,tier:_e,bloom:!!Gn,r:Ie.r,exag:se.uExag.value,sunAlt:Uu,mix:se.uMix.value}},view:(u,y,E,D,W)=>{Ke.r=Ie.r=u,Ke.th=Ie.th=y,Ke.ph=Ie.ph=E,D!=null&&(Ke.t.set(D,Ke.t.y,W),Ie.t.copy(Ke.t))},scale:u=>Qo.scale(u),twin:u=>{La.v=u,se.uMix.value=u;let y=O("#twin");y.value=Math.round(u*100),y.dispatchEvent(new Event("input"))},west:()=>Wg,height:(u,y)=>xt(u,y),frameOf:u=>{let y=Fa().find(D=>D.id===u);if(!y)return null;let E=en(y);return{p:E.p.toArray(),s:E.s}}})}var cT=Ef(Qm());(function(i){"use strict";var e=function(g){return String(g??"").replace(/[&<>"']/g,function(w){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[w]})},t=[[76,101,111,110,97],[76,111,103,97,110],[77,97,108,99,111,108,109]].map(function(g){return String.fromCharCode.apply(null,g)}).join("|"),n=function(g,w){return new RegExp("\\b"+g+"("+t+")"+w+"\\b","g")},s=function(g){return String(g??"").replace(n("","'s"),"the kids'").replace(n("for ",""),"for the kids").replace(n("",""),"the kids").replace(/\bHark's\b/g,"our").replace(/\bHark\b/g,"us").replace(/\bJeremy's kids\b/g,"the kids")},r=function(g){return e(s(g))},a=function(g){return String(g).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,60)},o=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],l=function(g){var w=String(g||"").split("-");return w.length===3?o[+w[1]-1]+" "+ +w[2]+", "+w[0]:e(g)},c=[null,["Idea","#8796a8"],["Prototype","#5f8fb8"],["Built","#2bb3a3"],["Submitted","#5fe3f0"],["Live","#9fe6d6"],["Earning","#c9a45c"]],h='.cs-card.mmo-frame{border-color:color-mix(in srgb,var(--rar,#2bb3a3) 55%,transparent);box-shadow:0 0 0 1px rgba(0,0,0,.5) inset,0 0 26px -10px var(--rar,#2bb3a3)} .cs-card.mmo-frame:after{content:"";position:absolute;inset:5px;border:1px solid color-mix(in srgb,var(--rar,#2bb3a3) 25%,transparent);border-radius:10px;pointer-events:none} .mmo-hd{display:flex;gap:16px;align-items:center;margin:4px 0 6px}.mmo-hd>div:not(.mmo-por){min-width:0;flex:1} .mmo-por{position:relative;flex:none;width:74px;height:74px;border-radius:14px;display:grid;place-items:center;background:radial-gradient(circle at 50% 35%,color-mix(in srgb,var(--rar) 35%,#0b1626),#07101c 70%);border:2px solid var(--rar);box-shadow:0 0 0 3px #07101c,0 0 0 4px color-mix(in srgb,var(--rar) 45%,transparent),0 0 18px -4px var(--rar)} .mmo-por:before,.mmo-por:after{content:"";position:absolute;width:9px;height:9px;border:2px solid var(--rar);transform:rotate(45deg);background:#07101c}.mmo-por:before{top:-7px;left:calc(50% - 6px)}.mmo-por:after{bottom:-7px;left:calc(50% - 6px)} .mmo-por b{font:900 26px/1 system-ui,sans-serif;color:#f4efe2;text-shadow:0 0 10px var(--rar);letter-spacing:-.02em} .mmo-por i{position:absolute;top:5px;left:7px;font-style:normal;font-size:13px;line-height:1;color:var(--rar);opacity:.9} .mmo-por em{position:absolute;bottom:-10px;right:-9px;font:900 11px/1 ui-monospace,Menlo,monospace;font-style:normal;color:#07101c;background:var(--rar);border-radius:999px;padding:4px 7px;box-shadow:0 0 0 2px #07101c} .mmo-por.sm{width:50px;height:50px;border-radius:11px}.mmo-por.sm b{font-size:18px}.mmo-por.sm i{font-size:10px;top:3px;left:5px}.mmo-por.sm em{font-size:9.5px;padding:3px 5px;bottom:-8px;right:-8px}.mmo-por.sm:before,.mmo-por.sm:after{display:none} .mmo-rar{display:inline-block;font:800 10.5px/1.5 ui-monospace,Menlo,monospace;letter-spacing:.14em;text-transform:uppercase;color:var(--rar);border:1px solid color-mix(in srgb,var(--rar) 55%,transparent);border-radius:4px;padding:0 6px;margin:0 6px 4px 0;background:rgba(7,16,28,.6)} .mmo-go{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;min-height:58px;margin:10px 0 6px;padding:10px 14px;border-radius:12px;text-decoration:none!important;color:#06121c!important;background:linear-gradient(180deg,#7ff0ff,#2fc6d8);border:1px solid #bff8ff;box-shadow:0 0 0 2px #07101c,0 0 22px -6px #5fe3f0,inset 0 1px 0 rgba(255,255,255,.6);font:800 16px/1.2 system-ui,-apple-system,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent;text-align:left} .mmo-go:active{transform:translateY(1px)}.mmo-go .gi{flex:none;width:32px;height:32px;border-radius:8px;display:grid;place-items:center;background:#06121c;color:#7ff0ff;font-size:15px} .mmo-go .gt{flex:1;min-width:0}.mmo-go small{display:block;font:700 12px/1.3 ui-monospace,Menlo,monospace;opacity:.78;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.mmo-go .ga{font-size:20px} .mmo-go.none{background:rgba(135,150,168,.08);border:1px dashed rgba(135,150,168,.5);color:#aab6c3!important;box-shadow:none;cursor:default}.mmo-go.none .gi{background:rgba(135,150,168,.15);color:#8796a8} .mmo-more{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 4px}.mmo-more a{font:700 12.5px/1.2 system-ui,sans-serif;color:#a8f1f8;border:1px solid rgba(95,227,240,.35);border-radius:8px;padding:7px 10px;text-decoration:none;min-height:34px;display:inline-flex;align-items:center;box-sizing:border-box} .mmo-xp{margin:8px 0 2px}.mmo-xp-t{display:flex;justify-content:space-between;flex-wrap:wrap;gap:2px 8px;font:800 11px/1.4 ui-monospace,Menlo,monospace;letter-spacing:.08em;text-transform:uppercase;color:#c9d3de}.mmo-xp-t b{color:var(--rar)} .mmo-xp-bar{position:relative;height:12px;border-radius:3px;background:#050b14;border:1px solid rgba(135,150,168,.35);overflow:hidden;margin-top:3px} .mmo-xp-bar i{position:absolute;top:0;bottom:0;left:0;background:linear-gradient(90deg,color-mix(in srgb,var(--rar) 55%,#06121c),var(--rar));box-shadow:0 0 10px var(--rar)} .mmo-xp-bar:after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 calc(10% - 1px),rgba(5,11,20,.85) calc(10% - 1px) 10%)} .mmo-slots{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px} .mmo-slot{border-radius:10px;border:1px solid color-mix(in srgb,var(--gr) 50%,transparent);background:rgba(7,16,28,.6);position:relative} .mmo-slot summary{list-style:none;cursor:pointer;display:grid;grid-template-columns:38px 1fr;gap:2px 9px;align-items:center;padding:8px 9px;min-height:56px}.mmo-slot summary::-webkit-details-marker{display:none} .mmo-slot .si{grid-row:span 2;width:38px;height:38px;box-sizing:border-box;border-radius:8px;display:grid;place-items:center;font:900 18px/1 system-ui,sans-serif;border:2px solid var(--gr);color:var(--gr);background:#050b14} .mmo-slot.eq{background:linear-gradient(180deg,color-mix(in srgb,var(--gr) 16%,#0b1626),#07101c);box-shadow:0 0 14px -6px var(--gr)} .mmo-slot.eq .si{background:var(--gr);color:#06121c} .mmo-slot.empty{border-style:dashed}.mmo-slot.empty .si{border-style:dashed} .mmo-slot .sn{font:700 13px/1.25 system-ui,sans-serif;color:#eef2f6;overflow-wrap:anywhere}.mmo-slot.empty .sn{color:#c9d3de} .mmo-slot .sr{font:800 9.5px/1.3 ui-monospace,Menlo,monospace;letter-spacing:.12em;text-transform:uppercase;color:var(--gr)} .mmo-slot .sp{grid-column:1/-1;font:700 11px/1.3 ui-monospace,Menlo,monospace;color:#9fe6d6;margin-top:3px} .mmo-slot[open]{grid-column:1/-1}.mmo-slot .tip{padding:0 10px 10px 56px;color:#d5dde5;font-size:13px}.mmo-slot .tip b{display:block;font:800 10px/1.6 ui-monospace,Menlo,monospace;letter-spacing:.14em;text-transform:uppercase;color:var(--gr)} .mmo-slot .tip a{display:inline-flex;margin-top:6px;min-height:36px;align-items:center;padding:4px 10px;border-radius:8px;border:1px solid rgba(95,227,240,.45);color:#a8f1f8;text-decoration:none;font-weight:700} .mmo-leg{display:flex;flex-wrap:wrap;gap:4px 10px;margin:0 0 8px;font:700 11px/1.4 ui-monospace,Menlo,monospace;color:#aab6c3}.mmo-leg span:before{content:"";display:inline-block;width:9px;height:9px;border-radius:2px;background:var(--gr);margin-right:5px;vertical-align:-1px} .mmo-strip{display:grid;grid-template-columns:50px 1fr;gap:4px 14px;align-items:center;margin:10px 0 2px}.mmo-strip>div{min-width:0}.mmo-strip .mmo-go{grid-column:1/-1;margin:8px 0 0;min-height:52px} .mmo-strip .nx{font:700 12px/1.35 system-ui,sans-serif;color:#c9d3de;margin-top:4px}.mmo-strip .nx b{color:var(--gr)} ',f='.cs{--n0:#07101c;--n1:#0b1626;--n2:#102036;--sl:#2a3a4f;--sl2:#8796a8;--tl:#2bb3a3;--cy:#5fe3f0;--br:#c9a45c;--bo:#ece4d2;color:var(--bo);font:15px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;text-align:left}.cs *{box-sizing:border-box}.cs a{color:var(--cy)}.cs a:focus-visible,.cs button:focus-visible,.cs input:focus-visible{outline:2px solid var(--br);outline-offset:2px}.cs-card{position:relative;background:linear-gradient(180deg,var(--n2),var(--n1));border:1px solid rgba(95,227,240,.22);border-radius:14px;padding:16px 16px 14px;margin:0 0 12px;overflow:hidden}.cs-card:before{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(135deg,rgba(201,164,92,.10),transparent 40%),repeating-linear-gradient(0deg,rgba(255,255,255,.015) 0 2px,transparent 2px 4px)}.cs-kick{font:800 11px/1.3 ui-monospace,Menlo,monospace;letter-spacing:.18em;text-transform:uppercase;color:var(--tl);margin:0 0 4px}.cs h2.cs-name{font:800 clamp(24px,6vw,38px)/1.08 system-ui,-apple-system,sans-serif;margin:0 0 4px;color:#f4efe2;letter-spacing:-.01em;overflow-wrap:anywhere}.cs-cls{font-weight:800;color:var(--br);font-size:clamp(15px,3.6vw,19px);margin:0 0 6px}.cs-line{color:#c9d3de;margin:0 0 10px}.cs-lv{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:6px 0 4px}.cs-badge{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--k,#2bb3a3);color:var(--k,#2bb3a3);background:rgba(7,16,28,.6);border-radius:999px;padding:3px 11px;font:800 12.5px/1.4 ui-monospace,Menlo,monospace;letter-spacing:.06em;text-transform:uppercase}.cs-pips{display:flex;gap:3px}.cs-pips i{width:18px;height:8px;border-radius:2px;background:rgba(135,150,168,.25)}.cs-pips i.on{background:var(--k,#2bb3a3);box-shadow:0 0 8px var(--k,#2bb3a3)}.cs-chip{display:inline-block;border:1px solid rgba(135,150,168,.45);color:#c9d3de;border-radius:999px;padding:2px 10px;font-size:12.5px;margin:2px 4px 2px 0;background:rgba(7,16,28,.5)}.cs-chip.br{border-color:rgba(201,164,92,.6);color:#e8d6a8}.cs-chip.tl{border-color:rgba(43,179,163,.6);color:#9fe6d6}.cs-chip.cy{border-color:rgba(95,227,240,.55);color:#a8f1f8}.cs-tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:8px;margin:12px 0 4px}.cs-tile{border:1px solid rgba(95,227,240,.2);border-radius:12px;padding:9px 10px;background:rgba(7,16,28,.55);min-width:0}.cs-tile b{display:block;font:800 22px/1.15 system-ui,sans-serif;color:var(--br);overflow-wrap:anywhere}.cs-tile b.sm{font-size:14.5px;line-height:1.3;color:#f4efe2}.cs-tile span{display:block;font:700 10.5px/1.3 ui-monospace,Menlo,monospace;letter-spacing:.1em;text-transform:uppercase;color:var(--sl2);margin-top:3px}.cs-h{display:flex;align-items:center;gap:10px;font:800 11.5px/1.3 ui-monospace,Menlo,monospace;letter-spacing:.2em;text-transform:uppercase;color:var(--tl);margin:16px 0 8px}.cs-h:after{content:"";flex:1;height:1px;background:linear-gradient(90deg,rgba(43,179,163,.5),transparent)}.cs-kv{display:grid;grid-template-columns:minmax(92px,30%) 1fr;gap:4px 12px;margin:0}.cs-kv dt{color:var(--sl2);font-size:13px;font-weight:700}.cs-kv dd{margin:0;color:#e3e9ef;overflow-wrap:anywhere}.cs-unk{color:var(--sl2);font-style:italic}.cs-skills{list-style:none;margin:0;padding:0;display:grid;gap:5px}.cs-skills li{display:flex;gap:8px;align-items:flex-start;padding:6px 9px;border-radius:9px;background:rgba(7,16,28,.5);border:1px solid rgba(43,179,163,.22)}.cs-skills li i{flex:none;font-style:normal;font:800 10.5px/1.9 ui-monospace,Menlo,monospace;letter-spacing:.08em;text-transform:uppercase;color:#9fe6d6;min-width:62px}.cs-skills li.tr{border-style:dashed;border-color:rgba(135,150,168,.4)}.cs-skills li.tr i{color:var(--sl2)}.cs-q{list-style:none;margin:0;padding:0 0 0 14px;border-left:2px solid rgba(201,164,92,.45)}.cs-q li{position:relative;margin:0 0 7px;padding-left:4px}.cs-q li:before{content:"";position:absolute;left:-20px;top:7px;width:10px;height:10px;border-radius:50%;background:var(--n1);border:2px solid var(--br)}.cs-q time{display:block;font:700 11.5px/1.3 ui-monospace,Menlo,monospace;color:var(--br)}.cs-links{display:flex;flex-wrap:wrap;gap:8px}.cs-links a,.cs-btn{display:inline-flex;align-items:center;min-height:40px;padding:6px 13px;border-radius:10px;border:1px solid rgba(95,227,240,.45);background:rgba(95,227,240,.07);color:#a8f1f8;font:700 13.5px/1.2 system-ui,sans-serif;text-decoration:none;cursor:pointer}.cs-btn.br{border-color:rgba(201,164,92,.65);background:rgba(201,164,92,.12);color:#f0dfb2}.cs-btn.sm{min-height:34px;padding:4px 10px;font-size:12.5px}.cs-next{border-left:3px solid var(--br);background:rgba(201,164,92,.07);border-radius:0 10px 10px 0;padding:9px 12px;margin:0 0 6px}.cs-next.bl{border-left-color:var(--sl2);background:rgba(135,150,168,.08)}.cs-next b{display:block;font:800 11px/1.4 ui-monospace,Menlo,monospace;letter-spacing:.14em;text-transform:uppercase;color:var(--br)}.cs-next.bl b{color:var(--sl2)}.cs-grid2{display:grid;grid-template-columns:1fr;gap:0 18px}@media(min-width:760px){.cs-grid2{grid-template-columns:1fr 1fr}}.cs-status{margin:8px 0 0;padding:7px 10px;border-left:3px solid var(--tl);background:rgba(43,179,163,.07);border-radius:0 9px 9px 0;color:#d5dde5;font-size:13.5px;overflow-wrap:anywhere}.cs-status b{display:block;font:800 10.5px/1.5 ui-monospace,Menlo,monospace;letter-spacing:.14em;text-transform:uppercase;color:var(--tl)}.cs-note{color:var(--sl2);font-size:12.5px;margin:10px 0 0}.cs-trees{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px}.cs-tree{border:1px solid rgba(43,179,163,.3);border-radius:12px;padding:10px 12px;background:rgba(7,16,28,.5)}.cs-tree h4{margin:0;font-size:16px;color:#f4efe2}.cs-tree .r{float:right;font:800 12px/1.6 ui-monospace,Menlo,monospace;color:var(--br)}.cs-tree p{margin:2px 0 6px;color:var(--sl2);font-size:12.5px}.cs-tree ul{margin:0;padding:0 0 0 16px;font-size:13.5px}.cs-tree li{margin:2px 0}.cs-bar{display:flex;height:12px;border-radius:6px;overflow:hidden;background:rgba(135,150,168,.18);margin:6px 0}.cs-bar i{display:block;height:100%}.cs-legend{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:12.5px;color:#c9d3de}.cs-legend span:before{content:"";display:inline-block;width:9px;height:9px;border-radius:2px;background:var(--k);margin-right:5px}.cs-roster{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px}.cs-mini{display:block;width:100%;text-align:left;border:1px solid rgba(95,227,240,.2);border-left:3px solid var(--k,#2bb3a3);border-radius:10px;padding:8px 10px;background:rgba(7,16,28,.55);color:var(--bo);cursor:pointer;font:inherit;min-height:44px}.cs-mini:hover{border-color:rgba(95,227,240,.5)}.cs-mini b{display:block;font-size:14px;line-height:1.25;overflow-wrap:anywhere}.cs-mini small{display:block;color:var(--sl2);font-size:12px;line-height:1.3;margin-top:2px}.cs-mini em{float:right;font-style:normal;font:800 11px/1.6 ui-monospace,Menlo,monospace;color:var(--k,#2bb3a3);margin-left:6px}.cs-rh{font:800 12px/1.3 ui-monospace,Menlo,monospace;letter-spacing:.14em;text-transform:uppercase;color:var(--sl2);margin:12px 0 6px}.cs-presets{display:flex;flex-wrap:wrap;gap:6px}.cs-slots{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px;margin:8px 0}.cs-slot{position:relative;border:1px solid rgba(201,164,92,.45);border-radius:12px;padding:8px 40px 8px 10px;background:rgba(201,164,92,.06);min-height:58px}.cs-slot b{display:block;font-size:14px;overflow-wrap:anywhere}.cs-slot small{color:var(--sl2);font-size:12px}.cs-slot button.x{position:absolute;right:4px;top:4px;width:36px;height:36px;border-radius:9px;border:1px solid rgba(135,150,168,.4);background:rgba(7,16,28,.6);color:#c9d3de;cursor:pointer;font-size:15px}.cs-slot.empty{border-style:dashed;border-color:rgba(135,150,168,.4);background:transparent;color:var(--sl2);display:flex;align-items:center;font-size:13px}.cs-pick input{width:100%;min-height:44px;border-radius:10px;border:1px solid rgba(95,227,240,.35);background:var(--n0);color:var(--bo);padding:8px 12px;font:inherit}.cs-picklist{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:6px;margin-top:8px;max-height:340px;overflow:auto;padding:2px}.cs-mini[aria-pressed=true]{border-color:var(--br);background:rgba(201,164,92,.12)}.cs-syn{list-style:none;margin:0;padding:0;display:grid;gap:6px}.cs-syn li{border:1px solid rgba(95,227,240,.3);border-radius:10px;padding:7px 10px;background:rgba(95,227,240,.05)}.cs-syn li b{color:#a8f1f8}.cs-pitch{font-size:16px;line-height:1.5;color:#f4efe2;border-left:3px solid var(--tl);padding:6px 0 6px 12px;margin:0}.cs-share{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:8px}.cs-share code{font-size:12px;color:var(--sl2);overflow-wrap:anywhere;flex:1 1 220px}.cs-topnav{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}'+h;function d(){if(!(typeof document>"u"||document.getElementById("cs-css"))){var g=document.createElement("style");g.id="cs-css",g.textContent=f,document.head.appendChild(g)}}function v(g){d();var w=(g.board||[]).filter(function(_){return _&&_.name}),m=g.detail||{},x=g.data||{},T=x.o||{},I=x.crews||{},A=m.history||{board:{},rel:{}},F=m.who||{groups:[],rows:[]},P=m.store||{},p=m.blockers||{},C=(m.campaign||{}).fronts||[],G=g.bm||"",O=g.bw||"https://battle-world.dojostudios.workers.dev/",z=function(_){return String(_||"").toLowerCase().replace(/&amp;/g,"&").replace(/[^a-z0-9]+/g," ").trim()},X=function(_){return z(String(_||"").split(/[:(]/)[0])};function k(_,U){if(!_)return null;if(_[U])return _[U];var N=z(U),q=X(U);for(var fe in _)if(z(fe)===N)return _[fe];for(fe in _)if(X(fe)===q&&q.length>3)return _[fe];return null}function K(_){var U=z(_);for(var N in A.rel||{})if(z(N)===U||X(N)===X(_)&&X(_).length>3)return A.rel[N];return null}function Z(_){var U=String(_.status||""),N=String(_.stage||""),q=K(_.name),fe=q&&q.length?q[q.length-1][1]:"";return/^Paying$/i.test(_.money||"")?6:N==="Idea"||_.lane==="idea"?1:/\bunlisted\b/i.test(U)&&!/App Review|Waiting for Review|TestFlight/i.test(U)||/\bpreview\b/i.test(U)&&N!=="Launched"?N==="Prototype"?2:3:N==="Launched"||/^Live\b|On sale|Public on|selling|Running|Live client|Live on the|Live ·|Live on web|LLC active/i.test(U)?5:/App Review|Waiting for Review|TestFlight|Submitted|submitted|In review|held for Apple|Held for Apple|Scheduled|Resubmitted/i.test(U+" "+fe)?4:N==="Built"?3:2}var me=[[/workers\.dev|Cloudflare|Worker\b/i,"Cloudflare Workers"],[/github\.io/i,"GitHub Pages"],[/gumroad/i,"Gumroad"],[/youtube/i,"YouTube"],[/spawn\.co|\bSpawn\b/i,"Spawn"],[/itch\.io/i,"itch.io"],[/teepublic/i,"TeePublic"],[/\bSquare\b/,"Square"],[/Smartlead/i,"Smartlead"],[/Resend/i,"Resend"],[/ElevenLabs/i,"ElevenLabs"],[/PostGrid/i,"PostGrid"],[/Twilio/i,"Twilio"],[/WebGL/i,"WebGL"],[/three\.js/i,"three.js"],[/Durable Object/i,"Durable Objects"],[/S Pen/i,"Samsung S Pen"],[/Apple Wallet|Google Wallet/i,"Apple + Google Wallet"],[/\bPWA\b/i,"PWA (offline web app)"],[/gamepad/i,"Gamepad support"],[/TestFlight|App Store|App Review/i,"App Store Connect"],[/Google Play|\bPlay\b (closed|internal|production|vc\d)/i,"Google Play Console"],[/tel:/i,"Phone line"]];function ie(_,U){var N=[_.what,_.status,(_.links||[]).map(function(fe){return fe[1]}).join(" ")].join(" "),q=[];return me.forEach(function(fe){fe[0].test(N)&&q.indexOf(fe[1])<0&&q.push(fe[1])}),k(P,_.name)&&q.indexOf("App Store Connect")<0&&q.push("App Store Connect"),(U.gear||[]).forEach(function(fe){var te=q.some(function(Ee){return z(fe).indexOf(z(Ee))===0||z(Ee).indexOf(z(fe))===0});te||q.push(fe)}),q}function be(_){var U=String(_.what||"")+" \xB7 "+String(_.status||""),N=U.match(/[^.;·(]*\$\d[^.;·)]*/g);return N?N.map(function(q){return q.trim()}).filter(function(q,fe,te){return q&&te.indexOf(q)===fe}).slice(0,3).join(" \xB7 "):""}function de(_){var U=String(_.what||"").replace(/\$\d+(?:[.,]\d+)?/g,"PRICE"),N=U.split(/(?:\.\s+|;\s+|:\s+|,\s+(?![^()]*\)))/).map(function(q){return q.trim().replace(/^(and|with|plus)\s+/i,"")}).filter(function(q){return q.length>6&&q.length<120&&!/PRICE/.test(q)&&!/^(Not |No next|Remix of|v\d)/.test(q)});return N.slice(0,8)}function _e(_,U){if(U.party)return U.party.map(function(fe){return I[fe]||fe});var N=_.type,q=_.name;return/book|audiobook|library/i.test(q)?[I.books]:N==="Game"?[I.game]:N==="App"?[I.apps]:N==="Media"?[I.studio]:N==="Service"||N==="Client work"||N==="Business"?[I.ops]:N==="Idea"?[I.ideas]:[I.cos]}function We(_){var U=z(_.name),N=(F.groups||[]).filter(function(fe){return(fe[3]||[]).some(function(te){return z(te)===U})}),q={sent:0,sched:0,replied:0,bounced:0,other:0,groups:N.map(function(fe){return fe[1]}),ids:N.map(function(fe){return fe[0]})};return(F.rows||[]).forEach(function(fe){if(!(q.ids.indexOf(fe[0])<0)){var te=fe[9];te==="scheduled"?q.sched++:te==="bounced"?q.bounced++:te==="replied"||te==="won"?(q.replied++,q.sent++):te==="not confirmed"?q.other++:q.sent++}}),q}function Be(_){var U=z(_.name);return C.filter(function(N){return(N.board||[]).some(function(q){return z(q)===U})})[0]}var rt=w.map(function(_,U){var N=k(T,_.name)||{},q=Z(_),fe=k(P,_.name),te=We(_),Ee=Be(_),pe=[];(N.stats||[]).forEach(function(zt){pe.push(zt)});var Oe=function(zt){return pe.some(function(hn){return z(hn[0]).indexOf(z(zt))>=0})};fe&&fe.apple&&!Oe("Apple ID")&&pe.push(["Apple ID",fe.apple]),fe&&fe.bundle&&!Oe("Bundle")&&pe.push(["Bundle",fe.bundle]),te.ids.length&&!Oe("sent")&&(pe.push(["Emails sent (send records)",String(te.sent)]),te.sched&&pe.push(["Emails scheduled (not sent yet)",String(te.sched)]),te.replied&&pe.push(["Replies",String(te.replied)]),te.bounced&&pe.push(["Bounced",String(te.bounced)])),Ee&&pe.push(["January campaign",Ee.name]);var Ce=K(_.name);Ce&&Ce.length&&pe.push(["Store status",Ce[Ce.length-1][1]]);var ze=[];(N.quest||[]).forEach(function(zt){ze.push([zt[0],zt[1]])}),(A.board&&k(A.board,_.name)||[]).forEach(function(zt){ze.push([zt[0],"Status: "+zt[1]])}),(Ce||[]).forEach(function(zt){ze.push([zt[0],"Store: "+zt[1]])}),_.updated&&!ze.some(function(zt){return zt[0]===_.updated})&&ze.push([_.updated,"Status: "+_.status]);var yt={};ze=ze.filter(function(zt){var hn=zt[0]+"|"+z(zt[1]);return yt[hn]?!1:(yt[hn]=1,!0)}).sort(function(zt,hn){return String(hn[0]).localeCompare(String(zt[0]))});var Ot=N.live||null,cn=N.train||[];if(!Ot){var In=de(_);q>=3?Ot=In:(Ot=[],cn=In.concat(cn))}var an=(N.tags||[]).slice();return an.length||(_.type==="Game"&&an.push("arcade"),_.type==="App"&&an.push("store-app"),/kids?\b|Kids'/i.test(_.what+" "+_.who)&&an.push("kids"),/Synthetic Era/.test(_.name)&&an.push("synthetic-era")),fe&&an.indexOf("store-app")<0&&an.push("store-app"),{b:_,i:U,id:a(_.name),name:_.name,ov:N,lv:q,stats:pe,quest:ze,live:Ot||[],train:cn,tags:an,gear:ie(_,N),party:_e(_,N),price:N.price||be(_),who:te,front:Ee,store:fe,blocker:N.blocker||k(p,_.name)||""}});rt.forEach(function(_){_.go=k(x.live,_.name)||null,_.upg=k(x.upg,_.name)||[]});var he={};rt.forEach(function(_){he[_.id]||(he[_.id]=_)});var Me=[null,["Poor","#8796a8"],["Common","#d9e1ea"],["Uncommon","#4fd18b"],["Rare","#4f9dff"],["Epic","#a774ff"],["Legendary","#e3c77a"]],se={legendary:["Legendary","#e3c77a","Revenue"],epic:["Epic","#a774ff","Reach"],rare:["Rare","#4f9dff","Proof"],uncommon:["Uncommon","#4fd18b","Polish"]},Qe=["legendary","epic","rare","uncommon"],Pe={Game:"\u2694",App:"\u25C8",Business:"\u2691",Service:"\u2726","Client work":"\u265C",Media:"\u266A",Idea:"\u2727"},tt=function(_){return Me[_.lv]||Me[2]},gt=function(_){var U=String(_).split(/[:(·]/)[0].replace(/[^A-Za-z0-9 ]/g," ").trim().split(/\s+/).filter(Boolean);return((U[0]||"?")[0]+(U[1]?U[1][0]:(U[0]||"")[1]||"")).toUpperCase()};function Xe(_,U){var N=tt(_);return'<div class="mmo-por'+(U?" sm":"")+'" style="--rar:'+N[1]+'" aria-hidden="true"><i>'+(Pe[_.b.type]||"\u2726")+"</i><b>"+e(gt(_.name))+"</b><em>"+_.lv+"</em></div>"}function bt(_){var U=0;return _.upg.forEach(function(N){N.eq&&U++}),[U,_.upg.length]}function xt(_,U){var N=tt(_),q=bt(_),fe=q[1]?Math.round(100*q[0]/q[1]):0;return'<div class="mmo-xp" style="--rar:'+N[1]+'"><div class="mmo-xp-t"><b>'+(U?"Gear XP":"Lv "+_.lv+" \xB7 "+(c[_.lv]||c[2])[0])+"</b><span>Gear "+q[0]+"/"+q[1]+' equipped</span></div><div class="mmo-xp-bar" role="img" aria-label="'+q[0]+" of "+q[1]+' upgrades equipped"><i style="width:'+fe+'%"></i></div></div>'}function Se(_){var U=/^https?:\/\/([^\/]+)(\/[^?#]*)?/.exec(_);return U?U[1].replace(/^www\./,"")+(U[2]&&U[2]!=="/"?U[2].replace(/\/$/,""):""):String(_).replace(/^tel:\+?1?(\d{3})(\d{3})(\d{4})$/,"($1) $2-$3")}function Le(_,U){var N=_.go;if(N&&N.u){var q=/^https?:/.test(N.u),fe='<a class="mmo-go" href="'+e(N.u)+'"'+(q?' target="_blank" rel="noopener"':"")+' data-live="1"><span class="gi" aria-hidden="true">'+(q?"\u25B6":"\u260E")+'</span><span class="gt">'+(q?"Open live":"Call")+" \xB7 "+r(N.l)+"<small>"+e(Se(N.u))+'</small></span><span class="ga" aria-hidden="true">'+(q?"\u2197":"\u203A")+"</span></a>";return U&&N.more&&N.more.length&&(fe+='<div class="mmo-more">'+N.more.map(function(te){var Ee=/^https?:/.test(te[1]);return'<a href="'+e(te[1])+'"'+(Ee?' target="_blank" rel="noopener"':"")+">"+r(te[0])+(Ee?" \u2197":"")+"</a>"}).join("")+"</div>"),fe}return'<div class="mmo-go none" role="note"><span class="gi" aria-hidden="true">\u2298</span><span class="gt">No live link yet<small>'+r(N&&N.none||"No public page yet")+"</small></span></div>"}function ke(_){return _.upg.slice().sort(function(U,N){return N.eq-U.eq||Qe.indexOf(U.r)-Qe.indexOf(N.r)})}function Je(_){return _.upg.filter(function(U){return!U.eq}).sort(function(U,N){return Qe.indexOf(U.r)-Qe.indexOf(N.r)})[0]}function Ve(_){if(!_.upg.length)return"";var U=bt(_),N='<div class="cs-card"><div class="cs-h">Gear slots \xB7 upgrades \xB7 '+U[0]+"/"+U[1]+' equipped</div><div class="mmo-leg">'+Qe.map(function(q){return'<span style="--gr:'+se[q][1]+'">'+se[q][0]+" = "+se[q][2]+"</span>"}).join("")+"</div>";return N+='<div class="mmo-slots">'+ke(_).map(function(q){var fe=se[q.r]||se.uncommon;return'<details class="mmo-slot '+(q.eq?"eq":"empty")+'" style="--gr:'+fe[1]+'" title="'+e(q.eq?"Equipped: "+(q.src||"done"):"How to obtain: "+(q.how||"not set"))+'"><summary><span class="si" aria-hidden="true">'+(q.eq?"\u2713":"+")+'</span><span class="sn">'+r(q.n)+'</span><span class="sr">'+fe[0]+" \xB7 "+(q.eq?"Equipped":"Empty")+"</span>"+(q.prog?'<span class="sp">\u25F7 '+r(q.prog)+"</span>":"")+'</summary><div class="tip">'+(q.eq?"<b>Equipped</b>"+r(q.src||"Done"):"<b>How to obtain</b>"+r(q.how||"Not set"))+(q.u?'<br><a href="'+e(q.u)+'" target="_blank" rel="noopener">Open \u2197</a>':"")+"</div></details>"}).join("")+"</div>",N+='<p class="cs-note">Equipped = done and on record. Empty = the next upgrade to go get. Tap a slot for how to obtain it.</p></div>',N}function ut(_){var U=Je(_),N=U?se[U.r]||se.uncommon:null;return'<div class="mmo-strip">'+Xe(_,!0)+'<div><span class="mmo-rar" style="--rar:'+tt(_)[1]+'">'+tt(_)[0]+"</span>"+xt(_)+(U?'<div class="nx" style="--gr:'+N[1]+'">Next gear: <b>'+r(U.n)+"</b> \xB7 "+N[0]+"</div>":"")+"</div>"+Le(_)+"</div>"}var je=function(_){return he[_]||he[a(_)]||null},Ct=function(_){for(var U=c[_]||c[2],N="",q=1;q<=6;q++)N+='<i class="'+(q<=_?"on":"")+'"></i>';return'<div class="cs-lv" style="--k:'+U[1]+'"><span class="cs-badge">Lv '+_+" \xB7 "+U[0]+'</span><span class="cs-pips" role="img" aria-label="Level '+_+' of 6">'+N+"</span></div>"},At='<span class="cs-unk">unknown</span>',V=g.go||function(){},M=function(_,U,N){return'<button type="button" class="cs-btn '+(N||"")+'" data-cs="'+e(_)+'">'+U+"</button>"},S=function(_){var U=/^https?:/.test(_[1]);return'<a href="'+e(_[1])+'"'+(U?' target="_blank" rel="noopener"':"")+">"+r(_[0])+(U?" \u2197":"")+"</a>"},H=function(_){var U=_.b;return g.inBW?G+"#sheet="+_.id:U.board===!1?"#v-"+_.id:"#pc-"+_.id};function $(_){var U=_.b,N='<div class="cs-card mmo-frame" style="--rar:'+tt(_)[1]+'">';N+='<div class="cs-kick">Character sheet \xB7 '+r(U.type||"Venture")+(U.board===!1?" \xB7 Ventures directory":" \xB7 Project Board")+"</div>",N+='<div class="mmo-hd">'+Xe(_)+'<div><span class="mmo-rar" style="--rar:'+tt(_)[1]+'">'+tt(_)[0]+'</span><h2 class="cs-name">'+r(U.name)+"</h2>",N+='<div class="cs-cls">'+r(_.ov.cls||(U.type||"Venture")+" \xB7 "+(U.stage||""))+"</div></div></div>",N+=Le(_,!0)+'<p class="cs-line">'+r(U.line||U.what)+"</p>"+Ct(_.lv)+xt(_,!0),N+='<div><span class="cs-chip">'+r(U.stage||"")+'</span><span class="cs-chip '+(U.money==="Paying"?"br":"")+'">'+r(U.money||"money unknown")+'</span></div><p class="cs-status"><b>Status</b>'+r(U.status)+"</p>";var q=[["Lv "+_.lv,c[_.lv][0]],[l(U.updated),"Last update"]];_.who.ids.length&&q.push([String(_.who.sent),"Emails sent"]),_.who.sched&&q.push([String(_.who.sched),"Scheduled"]),_.store&&_.store.apple&&q.push([_.store.apple,"Apple ID"]),q.push([String(_.live.length),"Live abilities"]),N+='<div class="cs-tiles">'+q.map(function(Ee){return'<div class="cs-tile"><b'+(String(Ee[0]).length>9?' class="sm"':"")+">"+e(Ee[0])+"</b><span>"+e(Ee[1])+"</span></div>"}).join("")+"</div></div>",N+=Ve(_),N+='<div class="cs-card"><div class="cs-grid2"><div><div class="cs-h">Core attributes</div><dl class="cs-kv">',N+="<dt>Does</dt><dd>"+r(U.what)+"</dd>",N+="<dt>Stack</dt><dd>"+((_.ov.stack||[]).length?r(_.ov.stack.join(" \xB7 ")):At)+"</dd>",N+="<dt>Price</dt><dd>"+(_.price?r(_.price):At)+"</dd>",N+="<dt>Audience</dt><dd>"+(U.who?r(U.who):At)+"</dd></dl></div>",N+='<div><div class="cs-h">Stats</div>'+(_.stats.length?'<dl class="cs-kv">'+_.stats.map(function(Ee){return"<dt>"+r(Ee[0])+"</dt><dd>"+r(Ee[1])+"</dd>"}).join("")+"</dl>":'<p class="cs-unk">No counted numbers on record yet.</p>')+"</div></div></div>",N+='<div class="cs-card"><div class="cs-h">Skills &amp; abilities</div><ul class="cs-skills">',N+=_.live.map(function(Ee){return"<li><i>Live</i><span>"+r(Ee)+"</span></li>"}).join(""),N+=_.train.map(function(Ee){return'<li class="tr"><i>Training</i><span>'+r(Ee)+"</span></li>"}).join(""),!_.live.length&&!_.train.length&&(N+='<li class="tr"><i>\u2014</i><span class="cs-unk">unknown</span></li>'),N+='</ul><div class="cs-grid2"><div><div class="cs-h">Tools it runs on</div>'+(_.gear.length?_.gear.map(function(Ee){return'<span class="cs-chip cy">'+r(Ee)+"</span>"}).join(""):At)+"</div>",N+='<div><div class="cs-h">Party</div>'+_.party.map(function(Ee){return'<span class="cs-chip br">'+r(Ee)+"</span>"}).join("")+'<p class="cs-note">Crews from the bot roster that cover this kind of work.</p></div></div></div>',N+='<div class="cs-card"><div class="cs-h">Quest log</div>'+(_.quest.length?'<ol class="cs-q">'+_.quest.slice(0,14).map(function(Ee){return'<li><time datetime="'+e(Ee[0])+'">'+l(Ee[0])+"</time>"+r(String(Ee[1]).length>240?String(Ee[1]).slice(0,236)+"\u2026":Ee[1])+"</li>"}).join("")+"</ol>":At),N+='<div class="cs-h">Next quest</div><div class="cs-next"><b>Next</b>'+r(U.next||"No next step set.")+"</div>",_.blocker&&(N+='<div class="cs-next bl"><b>Blocker</b>'+r(_.blocker)+"</div>");var fe=(U.links||[]).concat(_.ov.links||[]).filter(function(Ee,pe,Oe){return Oe.findIndex(function(Ce){return Ce[1]===Ee[1]})===pe});N+='<div class="cs-h">Proof links</div><div class="cs-links">'+fe.map(S).join(""),N+='<a href="'+e(H(_))+'">'+(g.inBW?"Open on the Battle Map \u2197":U.board===!1?"Ventures card":"Board card")+"</a>",U.board!==!1&&!g.inBW&&(N+='<a href="'+e(O+"#pc-"+_.id)+'" target="_blank" rel="noopener">In Battle World \u2197</a>'),N+="</div>"+(fe.length?"":'<p class="cs-note">No public link yet.</p>')+"</div>";var te=(x.presets||[]).filter(function(Ee){return Ee.v.some(function(pe){return z(pe)===z(U.name)})});return N+='<div class="cs-card"><div class="cs-h">Loadouts</div><div class="cs-presets">'+te.map(function(Ee){return M("loadout:preset:"+Ee.id,r(Ee.name)+" \u203A")}).join("")+M("loadout:"+_.id,"Start a loadout with this \u203A","br")+"</div></div>",N}function J(_){return rt.filter(_).length}function De(){var _={sent:0,sched:0,replied:0,bounced:0};(F.rows||[]).forEach(function(pe){var Oe=pe[9];Oe==="scheduled"?_.sched++:Oe==="bounced"?_.bounced++:Oe==="replied"||Oe==="won"?(_.replied++,_.sent++):Oe!=="not confirmed"&&_.sent++});var U=0;for(var N in A.rel||{}){var q=A.rel[N],fe=q[q.length-1][1];/App Review|Waiting for Review|TestFlight|held for Apple|Held for Apple|Resubmitted|attached/i.test(fe)&&U++}var te=w.filter(function(pe){return pe.name==="Dojo Arcade"})[0],Ee=te&&/(\d+) games/.exec(te.what||"");return{who:_,relSub:U,apple:Object.keys(P).filter(function(pe){return P[pe].apple}).length,arcade:Ee?+Ee[1]:null,games:J(function(pe){return pe.b.type==="Game"}),apps:J(function(pe){return pe.b.type==="App"}),clients:J(function(pe){return pe.b.type==="Client work"&&pe.b.money==="Paying"}),live:J(function(pe){return pe.lv>=5}),earning:J(function(pe){return pe.lv===6})}}function ee(_){return rt.filter(function(U){return _.type?U.b.type===_.type:_.front?!!U.front:(_.match||[]).some(function(N){return U.tags.indexOf(N)>=0})}).sort(function(U,N){return N.lv-U.lv||String(N.b.updated).localeCompare(String(U.b.updated))})}function Ae(){var _=x.player||{},U=De(),N='<div class="cs-card">';N+='<div class="cs-kick">Player sheet \xB7 '+r(_.guild||"Dojo Studios")+" \xB7 "+r(_.home||"")+"</div>",N+='<h2 class="cs-name">'+r(_.name||"Jeremy Alvarado")+'</h2><div class="cs-cls">'+r(_.cls||"")+"</div>";var q=0,fe=0;rt.forEach(function(Oe){var Ce=bt(Oe);q+=Ce[0],fe+=Ce[1]}),N+='<div class="mmo-xp" style="--rar:#e3c77a"><div class="mmo-xp-t"><b>Guild gear \xB7 all ventures</b><span>'+q+"/"+fe+' upgrades equipped</span></div><div class="mmo-xp-bar"><i style="width:'+(fe?Math.round(100*q/fe):0)+'%"></i></div></div>',N+='<p class="cs-line">Every business, app, game, client job and book below is a character he built. This sheet rolls them up: a living resume that updates itself from the Battle Map.</p>';var te=[[rt.length,"Ventures"],[U.games,"Games"],[U.apps,"Apps"],[U.apple,"App Store records"],[U.relSub,"Store builds in review or TestFlight"],[U.arcade==null?"unknown":U.arcade,"Games on the Dojo Arcade"],[U.clients,"Paying clients"],[U.who.sent,"Emails sent"],[U.who.sched,"Emails scheduled"],[U.who.replied,"Logged replies"],[U.live,"Live or earning"],[(_.books||[]).length,"Books on sale"],["114","Active AI bots"],["6","Years USMC"]];N+='<div class="cs-tiles">'+te.map(function(Oe){return'<div class="cs-tile"><b>'+e(Oe[0])+"</b><span>"+e(Oe[1])+"</span></div>"}).join("")+"</div>";var Ee=[0,0,0,0,0,0,0];rt.forEach(function(Oe){Ee[Oe.lv]++}),N+='<div class="cs-h">Venture levels</div><div class="cs-bar" role="img" aria-label="Ventures by level">'+Ee.map(function(Oe,Ce){return Ce&&Oe?'<i style="width:'+(100*Oe/rt.length).toFixed(2)+"%;background:"+c[Ce][1]+'"></i>':""}).join("")+"</div>",N+='<div class="cs-legend">'+Ee.map(function(Oe,Ce){return Ce?'<span style="--k:'+c[Ce][1]+'">Lv '+Ce+" "+c[Ce][0]+" \xB7 "+Oe+"</span>":""}).join("")+"</div>",N+='<div class="cs-links" style="margin-top:12px">'+M("loadout:preset:main-street","Open the Loadout builder \u203A","br")+M("roster","Full roster \u203A")+"</div></div>",N+='<div class="cs-card"><div class="cs-h">Skill trees</div><div class="cs-trees">'+(_.trees||[]).map(function(Oe){var Ce=ee(Oe),ze=Ce.slice(0,6);return'<div class="cs-tree"><span class="r">'+Ce.length+" proofs</span><h4>"+r(Oe.name)+"</h4><p>"+r(Oe.sub)+"</p><ul>"+(Oe.extra||[]).map(function(yt){return"<li>"+r(yt)+"</li>"}).join("")+ze.map(function(yt){return'<li><a href="#" data-cs="sheet:'+yt.id+'">'+r(yt.name)+'</a> <small style="color:#8796a8">Lv '+yt.lv+"</small></li>"}).join("")+(Ce.length>ze.length?'<li><a href="#" data-cs="roster">+'+(Ce.length-ze.length)+" more</a></li>":"")+"</ul></div>"}).join("")+'</div><p class="cs-note">A proof is a venture on the Battle Map that uses the skill. Counts update with the board.</p></div>',N+='<div class="cs-card"><div class="cs-grid2"><div><div class="cs-h">Service record</div><ul class="cs-skills">'+(_.service||[]).concat(_.edu||[]).map(function(Oe){return"<li><i>Record</i><span><b>"+r(Oe[0])+"</b><br>"+r(Oe[1])+"</span></li>"}).join("")+"</ul>",N+='<div class="cs-h">Books</div><ul class="cs-skills">'+(_.books||[]).map(function(Oe){return"<li><i>Live</i><span>"+r(Oe)+"</span></li>"}).join("")+"</ul></div>";var pe={};return rt.forEach(function(Oe){Oe.party.forEach(function(Ce){pe[Ce]=(pe[Ce]||0)+1})}),N+='<div><div class="cs-h">Party \xB7 AI crews</div><p class="cs-note" style="margin:0 0 6px">'+r(_.bots||"")+"</p>"+Object.keys(pe).sort(function(Oe,Ce){return pe[Ce]-pe[Oe]}).map(function(Oe){return'<span class="cs-chip br">'+r(Oe)+" \xB7 "+pe[Oe]+"</span>"}).join(""),N+='<div class="cs-h">Proof</div><div class="cs-links">'+(_.links||[]).map(S).join("")+"</div></div></div></div>",g.inline||(N+='<div class="cs-card"><div class="cs-h">Roster</div>'+j(!0)+"</div>"),N}var L=["Business","Service","Client work","App","Game","Media","Idea"];function b(_,U){var N=c[_.lv];return'<button type="button" class="cs-mini" style="--k:'+N[1]+'" '+(U||'data-cs="sheet:'+_.id+'"')+"><em>Lv "+_.lv+"</em><b>"+r(_.name)+"</b><small>"+r(_.ov.cls||_.b.type+" \xB7 "+N[0])+"</small></button>"}function j(){var _={};return rt.forEach(function(U){var N=L.indexOf(U.b.type)>=0?U.b.type:"Other";(_[N]=_[N]||[]).push(U)}),L.concat(["Other"]).filter(function(U){return _[U]}).map(function(U){return'<div class="cs-rh">'+e(U)+" \xB7 "+_[U].length+'</div><div class="cs-roster">'+_[U].sort(function(N,q){return q.lv-N.lv||N.name.localeCompare(q.name)}).map(function(N){return b(N)}).join("")+"</div>"}).join("")}var ye=8,ve=0,Fe="cs-q";function He(_){if(_=String(_||""),/^preset:/.test(_)){var U=(x.presets||[]).filter(function(N){return N.id===_.slice(7)})[0];if(U)return U.v.map(function(N){var q=rt.filter(function(fe){return z(fe.name)===z(N)})[0];return q&&q.id}).filter(Boolean)}return _.split(",").map(function(N){return N.trim()}).filter(function(N,q,fe){return N&&je(N)&&fe.indexOf(N)===q}).slice(0,ye)}function xe(_){return"$"+(Math.round(_*100)/100).toLocaleString("en-US",{minimumFractionDigits:_%1?2:0})}function we(_,U,N){var q=_.map(je).filter(Boolean),fe={},te="";q.forEach(function(st){st.tags.forEach(function(Dt){fe[Dt]=1})});var Ee=(x.presets||[]).filter(function(st){var Dt=st.v.map(z).sort().join("|"),$i=q.map(function(Ys){return z(Ys.name)}).sort().join("|");return Dt===$i})[0];te+='<div class="cs-card"><div class="cs-kick">Loadout builder \xB7 mix and match</div><h2 class="cs-name">'+r(Ee?Ee.name:q.length?"Custom loadout":"Build a loadout")+"</h2>",te+='<p class="cs-line">Combine up to '+ye+" ventures into one offer, like an MMORPG build: stats add up, synergies light up, and the pitch writes itself. Start from a preset or pick your own.</p>",te+='<div class="cs-presets" role="group" aria-label="Presets">'+(x.presets||[]).map(function(st){return'<button type="button" class="cs-btn sm'+(Ee&&Ee.id===st.id?" br":"")+'" data-cs="loadout:preset:'+st.id+'">'+r(st.name)+"</button>"}).join("")+"</div>",te+='<div class="cs-slots">'+q.map(function(st){return'<div class="cs-slot"><b>'+r(st.name)+"</b><small>Lv "+st.lv+" \xB7 "+r(st.ov.cls||st.b.type)+'</small><button type="button" class="x" aria-label="Remove '+r(st.name)+'" data-cs-rm="'+st.id+'">\u2715</button></div>'}).join("");for(var pe=q.length;pe<Math.max(3,Math.min(ye,q.length+1));pe++)te+='<div class="cs-slot empty">Empty slot \xB7 pick below</div>';if(te+="</div></div>",q.length){var Oe=q.reduce(function(st,Dt){return st+Dt.lv},0)/q.length,Ce=q.reduce(function(st,Dt){return st+Dt.live.length},0),ze=q.reduce(function(st,Dt){return st+Dt.train.length},0),yt={};q.forEach(function(st){st.who.ids.forEach(function(Dt){yt[Dt]=1})});var Ot=0,cn=0;(F.rows||[]).forEach(function(st){yt[st[0]]&&(st[9]==="scheduled"?cn++:st[9]!=="bounced"&&st[9]!=="not confirmed"&&Ot++)});var In=0,an=0,zt=[],hn=[],$s=0;q.forEach(function(st){var Dt=st.ov;Dt.setup&&(In+=Dt.setup),Dt.monthly&&(an+=Dt.monthly),Dt.yearly&&($s+=Dt.yearly),Dt.once&&zt.push(xe(+Dt.once||Dt.once[0])+" "+s(Dt.onceLabel||st.name.split(":")[0])),!Dt.setup&&!Dt.monthly&&!Dt.once&&!Dt.yearly&&hn.push(s(st.name))}),$s&&zt.unshift(xe($s)+"/yr"),te+='<div class="cs-card"><div class="cs-h">Combined stats</div><div class="cs-tiles">'+[["Lv "+Oe.toFixed(1),"Party level (avg)"],[q.filter(function(st){return st.lv>=5}).length+" / "+q.length,"Live or earning"],[Ce,"Live abilities"],[ze,"In training"],[Ot,"Emails sent"],[cn,"Scheduled"],[Object.keys(fe).length,"Synergy tags"]].map(function(st){return'<div class="cs-tile"><b>'+e(st[0])+"</b><span>"+e(st[1])+"</span></div>"}).join("")+"</div>",te+='<dl class="cs-kv"><dt>List prices</dt><dd>'+(In||an?(In?xe(In)+" setup":"")+(In&&an?" + ":"")+(an?xe(an)+"/mo":""):"")+(zt.length?(In||an?" \xB7 ":"")+r(zt.join(", ")):"")+(!In&&!an&&!zt.length?'<span class="cs-unk">no approved prices in this combo</span>':"")+"</dd>",hn.length&&(te+="<dt>No set price</dt><dd>"+r(hn.join(", "))+"</dd>"),te+="<dt>Audience</dt><dd>"+r(q.map(function(st){return st.b.who}).filter(Boolean).filter(function(st,Dt,$i){return $i.indexOf(st)===Dt}).join(" \xB7 ")||"unknown")+"</dd></dl>",te+=`<p class="cs-note">List prices are the sum of each venture's approved price. No bundle discount is set.</p>`;var dn={},zn={};q.forEach(function(st){st.party.forEach(function(Dt){dn[Dt]=1}),st.gear.forEach(function(Dt){zn[Dt]=1})}),te+='<div class="cs-grid2"><div><div class="cs-h">Party</div>'+Object.keys(dn).map(function(st){return'<span class="cs-chip br">'+r(st)+"</span>"}).join("")+'</div><div><div class="cs-h">Tools it runs on</div>'+Object.keys(zn).map(function(st){return'<span class="cs-chip cy">'+r(st)+"</span>"}).join("")+"</div></div></div>";var hs=(x.syn||[]).filter(function(st){return st.need.every(function(Dt){return fe[Dt]})});te+='<div class="cs-card"><div class="cs-h">Synergies \xB7 '+hs.length+"</div>"+(hs.length?'<ul class="cs-syn">'+hs.map(function(st){return"<li><b>"+r(st.name)+"</b> \xB7 "+r(st.text)+"</li>"}).join("")+"</ul>":'<p class="cs-unk">No synergy yet. Try adding a website, Bella or a book.</p>');var Sr=Ee?Ee.pitch:"For "+(q[0].b.who||"your customers")+": "+q.map(function(st){return(st.b.line||st.b.name).replace(/\.$/,"")}).join("; ")+". All from Dojo Studios.";te+='<div class="cs-h">The offer this loadout makes</div><p class="cs-pitch">'+r(Sr)+"</p>";var Ln=(g.shareBase||"")+"#loadout="+q.map(function(st){return st.id}).join(",");te+='<div class="cs-share"><button type="button" class="cs-btn br" data-cs-copy="'+e(Ln)+'">Copy share link</button><code>'+e(Ln)+"</code></div>",te+='<div class="cs-h">Open a sheet</div><div class="cs-roster">'+q.map(function(st){return b(st)}).join("")+"</div></div>"}return te+='<div class="cs-card cs-pick"><div class="cs-h">Add ventures</div><label for="'+Fe+'" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Find a venture to add</label><input id="'+Fe+'" data-csq="1" type="search" placeholder="Find a venture (name, class, audience)\u2026" value="'+e(U||"")+'" autocomplete="off">',te+='<div class="cs-presets" style="margin-top:8px" role="group" aria-label="Filter by type">'+["All"].concat(L).map(function(st){return'<button type="button" class="cs-btn sm'+((N||"All")===st?" br":"")+'" data-cs-typ="'+st+'">'+st+"</button>"}).join("")+"</div>",te+='<div class="cs-picklist" data-cspl="1">'+$e(_,U,N)+"</div></div>",te}function $e(_,U,N){var q=String(U||"").toLowerCase().split(/\s+/).filter(Boolean),fe=rt.filter(function(te){if(N&&N!=="All"&&te.b.type!==N)return!1;var Ee=(te.name+" "+(te.ov.cls||"")+" "+(te.b.who||"")+" "+te.tags.join(" ")).toLowerCase();return q.every(function(pe){return Ee.indexOf(pe)>=0})}).sort(function(te,Ee){return Ee.lv-te.lv||te.name.localeCompare(Ee.name)});return fe.length?fe.map(function(te){var Ee=_.indexOf(te.id)>=0;return b(te,'data-cs-add="'+te.id+'" aria-pressed="'+Ee+'"')}).join(""):'<p class="cs-unk">No match.</p>'}function at(_,U){var N=U,q="",fe="All";Fe="cs-q"+(i.__csn=(i.__csn||0)+1);function te(Oe){if(Oe==="player")return"Player sheet \xB7 Jeremy";if(Oe==="roster")return"Roster";if(/^loadout/.test(Oe))return"Loadout builder";var Ce=je(Oe.slice(6));return Ce?"Sheet \xB7 "+s(Ce.name):"Character sheet"}function Ee(Oe){N=Oe||"player";var Ce='<div class="cs">';if(Ce+='<div class="cs-topnav">'+M("player","Player sheet",N==="player"?"br sm":"sm")+M("loadout:"+(/^loadout:/.test(N)?N.slice(8):"preset:main-street"),"Loadout builder",/^loadout/.test(N)?"br sm":"sm")+M("roster","Roster",N==="roster"?"br sm":"sm")+"</div>",N==="player")Ce+=Ae();else if(N==="roster")Ce+='<div class="cs-card"><div class="cs-kick">All ventures</div><h2 class="cs-name">Roster \xB7 '+rt.length+"</h2>"+j()+"</div>";else if(/^loadout:?/.test(N))Ce+=we(He(N.replace(/^loadout:?/,"")),q,fe);else if(/^sheet:/.test(N)){var ze=je(N.slice(6));Ce+=ze?$(ze):'<div class="cs-card"><p class="cs-unk">That venture is not on the board anymore.</p></div>'+j()}Ce+="</div>",_.innerHTML=Ce,V(N,te(N))}function pe(){return He(N.replace(/^loadout:?/,""))}return _.addEventListener("click",function(Oe){var Ce=Oe.target.closest("[data-cs],[data-cs-add],[data-cs-rm],[data-cs-copy],[data-cs-typ]");if(!(!Ce||!_.contains(Ce))){if(Ce.hasAttribute("data-cs")){Oe.preventDefault(),Ee(Ce.getAttribute("data-cs")),_.scrollTop=0;var ze=_.closest("[data-cs-scroll]");ze&&(ze.scrollTop=0);return}if(Ce.hasAttribute("data-cs-typ")){fe=Ce.getAttribute("data-cs-typ"),Ee(N);return}if(Ce.hasAttribute("data-cs-copy")){var yt=Ce.getAttribute("data-cs-copy");try{navigator.clipboard.writeText(yt).then(function(){Ce.textContent="Copied \u2713"},function(){Ce.textContent="Copy failed: select the link"})}catch{Ce.textContent="Select the link to copy"}return}var Ot=pe();if(Ce.hasAttribute("data-cs-rm")){Ot=Ot.filter(function(hn){return hn!==Ce.getAttribute("data-cs-rm")}),Ee("loadout:"+Ot.join(","));return}if(Ce.hasAttribute("data-cs-add")){var cn=Ce.getAttribute("data-cs-add");Ot.indexOf(cn)>=0?Ot=Ot.filter(function(hn){return hn!==cn}):Ot.length<ye&&Ot.push(cn);var In=(_.closest("[data-cs-scroll]")||_).scrollTop;Ee("loadout:"+Ot.join(","));var an=_.closest("[data-cs-scroll]")||_;an.scrollTop=In;var zt=_.querySelector("[data-csq]");zt&&q&&(zt.value=q)}}}),_.addEventListener("input",function(Oe){if(Oe.target&&Oe.target.hasAttribute&&Oe.target.hasAttribute("data-csq")){q=Oe.target.value;var Ce=_.querySelector("[data-cspl]");Ce&&(Ce.innerHTML=$e(pe(),q,fe))}}),Ee(U),Ee}return{mount:at,sheets:rt,find:je,slug:a,level:Z,player:Ae,sheetHTML:function(_){var U=je(_);return U?$(U):""},rosterHTML:j,rollup:De,strip:function(_){var U=je(_);return U?ut(U):""},liveBtn:function(_,U){var N=je(_);return N?Le(N,U):""},gearHTML:function(_){var U=je(_);return U?Ve(U):""},xpBar:function(_){var U=je(_);return U?xt(U):""},portrait:function(_,U){var N=je(_);return N?Xe(N,U):""},rarity:function(_){var U=je(_);return U?tt(U):null},nextUpg:function(_){var U=je(_);return U?Je(U):null}}}i.BMSheets=v})(typeof window<"u"?window:globalThis);var hT=Ef(tg()),qt=i=>document.querySelector(i),Iu=new URLSearchParams(location.search),ag=Iu.has("shot"),og=matchMedia("(prefers-reduced-motion: reduce)").matches||Iu.has("reduce"),ni="https://dojo-invoices.dojostudios.workers.dev/battle-map/",Bo=null,As=window.BW_DATA||{},Vo=Array.isArray(window.BOARD)?window.BOARD:[],ng=window.BM_DETAIL&&window.BMDrill?window.BMDrill({data:window.BM_DETAIL,board:Vo,cardLink:i=>["Open on the Battle Map",ni+(i.board===!1?"#v-":"#pc-")+Sa(i.name)]}):null,mt=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),s1=(i,e,t)=>Math.max(e,Math.min(t,i)),Sa=i=>String(i).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,60),ko=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],Od=i=>{let e=String(i||"").split("-");return e.length===3?`${ko[+e[1]-1]} ${+e[2]}, ${e[0]}`:mt(i)},br={live:"#4dffb8",wait:"#e8b53a",build:"#b48cff",unclear:"#9aa3ae"},kd={live:"#2ee6ff",wait:"#f0b93e",build:"#b48cff",unclear:"#8fa2b3"},Mr={built:"Built",prototype:"Prototype",idea:"Idea"},Ts={built:"#4dffb8",prototype:"#00e5ff",idea:"#9aa3ae"},r1={biz:"Shadow District \xB7 Business",games:"Shadow District \xB7 Games & Media"},Ru=null,a1=()=>{if(Ru===null)try{Ru=window.BMSheets&&window.BM_SHEETS?window.BMSheets({board:Vo,detail:window.BM_DETAIL||{},data:window.BM_SHEETS,bm:ni,inBW:!0}):!1}catch{Ru=!1}return Ru},ig=i=>{let e=a1();return e?e.strip(Sa(i)):""};try{window.DojoA2HS&&window.DojoA2HS.init({name:"Battle World",sw:"sw.js",scope:"/"})}catch{}var o1="America/Los_Angeles";function Lu(i){let e=2166136261;for(let t of String(i))e^=t.codePointAt(0),e=Math.imul(e,16777619);return e>>>0}function l1(i){let e=i|0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Ta=(()=>{let i=new Intl.DateTimeFormat("en-CA",{timeZone:o1,year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date);return new Date(i+"T12:00:00Z")})(),c1=i=>{let e=Date.parse(String(i)+"T12:00:00Z");return isFinite(e)?Math.max(0,Math.round((Ta-e)/864e5)):30},zd={lat:44.0471499,lon:-123.3513355},lg=Df(zd.lat,zd.lon),Ho=i=>{let e=Wn[i];if(!e)return null;let[t,n]=lg(e.lat,e.lon);return{x:t,z:n}},u1=Cf.map(([i,e])=>[new RegExp(i,"i"),e]),Rn=Vo.filter(i=>i&&i.name&&i.board!==!1).map((i,e)=>{let t=u1.find(([s])=>s.test(i.name)),n=t&&Wn[t[1]]?t[1]:null;return{type:"place",p:i,i:e,id:Sa(i.name),name:i.name,lane:Mr[i.lane]?i.lane:"prototype",district:i.kind==="game"?"games":"biz",seed:Lu(i.name),site:n}}),ci={built:0,prototype:0,idea:0};Rn.forEach(i=>ci[i.lane]++);var Ai=(i,e)=>String(e.p.updated||"").localeCompare(String(i.p.updated||""))||i.i-e.i,h1=[...new Set(Rn.filter(i=>i.site).map(i=>i.site))],cg=h1.map(i=>({id:i,place:Wn[i],...Ho(i),items:Rn.filter(e=>e.site===i).sort(Ai)})),ba=66,d1={biz:{c:0,span:1.45,built:[19,33],prototype:[38,50],idea:[55,61],sp:8.6},games:{c:Math.PI,span:1.25,built:[21,29],prototype:[34,52],idea:[56,61],sp:10.5}};function ug(i){for(let e of["biz","games"])for(let t of["built","prototype","idea"]){let n=i.filter(h=>h.district===e&&h.lane===t).sort(Ai);if(!n.length)continue;let s=d1[e],[r,a]=s[t],o=1,l=h=>Math.max(1,Math.floor(h*s.span*2/s.sp)+1);for(;o<8;){let h=0;for(let f=0;f<o;f++)h+=l(o===1?(r+a)/2:r+(a-r)*f/(o-1));if(h>=n.length)break;o++}let c=[];for(let h=0;h<o;h++){let f=o===1?(r+a)/2:r+(a-r)*h/(o-1),d=l(f);for(let v=0;v<d;v++){let g=d===1?0:(v/(d-1)-.5)*2*s.span*Math.min(1,(d-1)*s.sp/(f*s.span*2));c.push({r:f,a:s.c+g+(h%2?s.sp/f/2:0)*(d>1?1:0),w:Math.abs(g)+h*.05})}}c.sort((h,f)=>h.w-f.w),n.forEach((h,f)=>{let d=c[f%c.length];h.x=Math.cos(d.a)*d.r,h.z=Math.sin(d.a)*d.r})}}var hg=As.weeks||{},f1=As.waves||{},kn=[];for(let i of As.nodes||[]){let e=Rf[i.id],t=e&&Ho(e);if(!t)continue;let n=hg[i.g]||{},s=f1[i.g]||{};kn.push({type:"city",id:"city-"+i.id,name:Wn[e].name,pid:e,g:i.g,color:i.color,...t,major:i.major,campaign:"waves",sub:[n.name,n.date].filter(Boolean).join(" \xB7 "),wave:s,seed:Lu(i.id)})}var p1=i=>Rn.find(e=>i.test(e.name)),Bd=p1(/^applyline$/i),Gd=null;if(Bd){let i=String(Bd.p.status||""),e=/starts\s+(?:[A-Z][a-z]{2}\s+)?([A-Z][a-z]{2})\s+(\d{1,2})/.exec(i);if(e&&ko.includes(e[1])){let t=Ta.getUTCFullYear(),n=new Date(Date.UTC(t,ko.indexOf(e[1]),+e[2],12));n<Ta-864e5*60&&(n=new Date(Date.UTC(t+1,ko.indexOf(e[1]),+e[2],12))),Gd=n}for(let t of Pf){if(t==="veneta")continue;let n=Ho(t);n&&kn.push({type:"city",id:"city-al-"+t,name:Wn[t].name,pid:t,g:"applyline",color:"#7ef4ff",...n,major:t==="eugene",campaign:"applyline",sub:"Applyline pilot town",start:Gd,place:Bd,seed:Lu("al"+t),local:!0})}}var wa=As.newCampaign||"";if(/wedding/i.test(wa)){let i=/(\d+)\s+local,\s*(\d+)\s+remote/i.exec(wa),e=Ho(il);e&&kn.push({type:"city",id:"city-wedding-local",name:"Wedding planners \xB7 local",pid:il,g:"wedding",color:"#ffb3d9",x:e.x+.4,z:e.z-2.2,major:!0,campaign:"wedding",sub:i?`${i[1]} local leads \xB7 ${Wn[il].name} area`:"Local planners",seed:91,local:!0}),i&&kn.push({type:"city",id:"city-wedding-remote",name:"Remote planners",g:"wedding",color:"#ffb3d9",x:0,z:0,shadow:!0,major:!0,campaign:"wedding",sub:`${i[2]} remote \xB7 no single place`,seed:92})}var m1={"city-lane-county":"city-al-eugene","city-texas":"city-texas"},Ma={waves:{name:"December client-finder waves",color:"#00e5ff"},applyline:{name:"Applyline \xB7 Lane County pilots",color:"#7ef4ff"},wedding:{name:"Wedding planners",color:"#ffb3d9"}},zo={type:"hq",id:"hq",name:"HQ \xB7 Veneta, Oregon",x:0,z:0},Go=kn.filter(i=>!i.shadow).map(i=>i.route={type:"route",id:"route-"+i.id,city:i,name:"HQ \u2192 "+i.name,campaign:i.campaign,color:i.color});for(let i of kn){let e=Math.hypot(i.x,i.z),t=Math.atan2(i.z,i.x),n=i.shadow?0:70+26*Math.log(1+e/20)/Math.log(1+2800/20);i.fx=Math.cos(t)*n,i.fz=Math.sin(t)*n,i.shadow&&(i.fx=-40,i.fz=-48)}var g1={D:As,BOARD:Vo,places:Rn,sites:cg,cities:kn,routes:Go,counts:ci,HQ:zo,HQLL:zd,proj:lg,placeXZ:Ho,PLACES:Wn,CAMPAIGNS:Ma,TONE:br,WIN:kd,LANE:Mr,LANEC:Ts,layoutAll:ug,PLAZA:ba,hash:Lu,rng:l1,daysAgo:c1,today:Ta,byDate:Ai,reduced:og,SHOT:ag,params:Iu,wedText:wa,applyStart:Gd},Pu=qt("#gl");window.__bw={ready:!1,mode:"2d",errors:[],version:2};var Vd=!1;if(!Iu.has("nogl"))try{Vd=!!document.createElement("canvas").getContext("webgl2")}catch{Vd=!1}Vd?(window.__bw.mode="gl",Km(Pu,g1,dg,{startSplash:fg,setSound:i=>pg(i),getSound:()=>Bo}).catch(i=>{console.warn("3D failed, using the flat map",i),window.__bw.mode="2d",Pu.style.display="none",rg()})):rg();function dg(i){let e=qt("#sheet"),t=qt("#find"),n=()=>[zo,...kn.filter(S=>S.major||S.campaign!=="waves"),...kn.filter(S=>!S.major&&S.campaign==="waves"),...Rn],s=cg.length;qt("#stats").innerHTML=`<b>${ci.built}</b> built \xB7 <b>${ci.prototype}</b> rising \xB7 <b>${ci.idea}</b> in the fog \xB7 <b>${kn.length}</b> routes`;let r=/^(\d{4})-(\d{2})-(\d{2})\s*(.*)$/.exec(As.updated||""),a=As.updated?"Board "+(r?`${ko[+r[2]-1]} ${+r[3]}${r[4]?", "+r[4]:""}`:As.updated):"";qt("#updated").textContent=a+(As.src==="snapshot"?" \xB7 offline copy":"");let o="all",l=qt("#chips");l.innerHTML=[["all","All",Rn.length,"#e8b53a"],["built","Built",ci.built,Ts.built],["prototype","Prototype",ci.prototype,Ts.prototype],["idea","Ideas",ci.idea,Ts.idea]].map(([S,H,$,J])=>`<button class="chip${S==="all"?" on":""}" data-lane="${S}" aria-pressed="${S==="all"}" style="--k:${J}"><i></i>${H}<b>${$}</b></button>`).join(""),l.addEventListener("click",S=>{let H=S.target.closest(".chip");if(!H)return;let $=H.dataset.lane;if(be==="lane"&&de===$){Pe();return}c($),se($)}),l.querySelectorAll(".chip").forEach(S=>{S.setAttribute("aria-haspopup","listbox")});function c(S){o=S,l.querySelectorAll(".chip").forEach(H=>{let $=H.dataset.lane===S;H.classList.toggle("on",$),H.setAttribute("aria-pressed",$)}),i.filter(S),K(),f&&f.type==="place"&&S!=="all"&&f.lane!==S&&p()}let h=S=>S.type!=="place"||o==="all"||S.lane===o,f=null;function d(S){let H=/^https?:/.test(S[1]);return`<a href="${mt(S[1])}"${H?' target="_blank" rel="noopener"':""}>${mt(S[0])}${H?" \u2197":""}</a>`}let v=S=>S.site?`<div class="where"><i style="--k:#7ef4ff"></i>Stands in the real world \xB7 ${mt(Wn[S.site].name)}${Wn[S.site].region?" \xB7 "+mt(Wn[S.site].region):""} <span>(city level)</span></div>`:'<div class="where"><i style="--k:#b48cff"></i>No real-world place yet \xB7 floats in the Shadow District above HQ</div>';function g(S){return S.type==="hq"?`<div class="kick" style="--k:#e8b53a">Headquarters \xB7 Dojo Studios</div><h2>Veneta, Oregon</h2>
      <p>Home base, on the real terrain of the southern Willamette Valley: Fern Ridge Reservoir to the north-east, the Coast Range to the west, Eugene and Springfield down Highway 126.</p>
      <p>${ci.built} built, ${ci.prototype} being built, ${ci.idea} ideas in the fog. ${s} real-world sites, ${kn.length} campaign routes out; everything without a real place floats in the Shadow District overhead.</p>
      <div class="meta">${a?mt(a):""}</div><div class="links"><a href="${ni}">Battle Map</a><a href="${ni}#board">Project Board</a><a href="${ni}#map">Campaign map</a></div>`:S.type==="route"?w(S):S.type==="city"?m(S)+(S.route?`<div class="ends one"><button type="button" data-go="${mt(S.route.id)}" style="--k:${S.color}"><i></i><span><small>Route</small><b>${mt(S.route.name)}</b></span><em>\u203A</em></button></div>`:""):x(S)}function w(S){let H=S.city,$=Ma[H.campaign]||{},J=H.pid&&Wn[H.pid],De=Math.round(Math.hypot(H.x,H.z)*.621371),ee=`<div class="ends"><button type="button" data-go="hq" style="--k:#e8b53a"><i></i><span><small>From</small><b>HQ \xB7 Veneta, Oregon</b></span><em>\u203A</em></button>
      <button type="button" data-go="${mt(H.id)}" style="--k:${H.color}"><i></i><span><small>To</small><b>${mt(H.name)}${J&&J.region?" \xB7 "+mt(J.region):""}</b></span><em>\u203A</em></button></div>`,Ae="",L="",b="",j="";if(H.campaign==="applyline"&&H.place){let ye=H.place.p,ve=H.start?Math.round((H.start-Ta)/864e5):null,Fe=ve==null?"":ve>1?`Armed \xB7 starts in ${ve} days`:ve===1?"Armed \xB7 starts tomorrow":ve===0?"Starts today":"Live";Ae=`Applyline pilot: ${mt(H.name)} is one of the Lane County towns in the job-board pilot run from HQ.`,L=`<span class="chipx" style="--t:${br[ye.tone]||br.unclear}">${mt(ye.status)}</span>${Fe?`<span class="chipx" style="--t:${H.color}">${Fe}</span>`:""}`,b=ye.what?`<p>${mt(ye.what)}</p>`:"",b+=ye.updated?`<div class="meta">Updated ${Od(ye.updated)}</div>`:"",j=(ye.links||[]).map(d).join("")+`<a href="${ni}#pc-${Sa(ye.name)}">On the Battle Map</a>`}else if(H.campaign==="wedding")Ae="Wedding planner outreach out of HQ.",L=H.sub?`<span class="chipx" style="--t:${H.color}">${mt(H.sub)}</span>`:"",b=wa?`<p>${mt(wa)}</p>`:"",j=`<a href="${ni}#score">On the Battle Map</a>`;else{let ye=H.wave||{},ve=hg[H.g]||{};Ae=`Client-finder outreach wave from HQ to ${mt(H.name)}${ye.region?`, part of the ${mt(ye.region)} push`:""}.`,L=[ve.name&&`${mt(ve.name)}${ve.date?" \xB7 "+mt(ve.date):""}`,ye.dates&&mt(ye.dates)].filter(Boolean).map(Fe=>`<span class="chipx" style="--t:${H.color}">${Fe}</span>`).join(" "),b=ye.trades?`<p><b>Trades:</b> ${mt(ye.trades)}</p>`:"",j=`<a href="${ni}#map">Campaign map</a><a href="${ni}#weeks">Week by week</a>`}return`<div class="kick" style="--k:${H.color}">Route \xB7 ${mt($.name||"Campaign")}</div><h2>${mt(S.name)}</h2>${ee}
      <p>${Ae}</p><div class="rchips">${L}</div>${b}<div class="meta">About ${De.toLocaleString("en-US")} mi from HQ as the crow flies</div>
      <div class="links">${j}</div>`}function m(S){{let H=Ma[S.campaign]||{},$=S.pid&&Wn[S.pid],J=$?`<div class="where"><i style="--k:${S.color}"></i>${mt($.name)}${$.note?" \xB7 "+mt($.note):$.region?" \xB7 "+mt($.region):""} <span>(city level)</span></div>`:"";if(S.campaign==="applyline"){let ee=S.place.p,Ae=S.start?Math.round((S.start-Ta)/864e5):null,L=Ae==null?"":Ae>1?`Route armed \xB7 starts in ${Ae} days`:Ae===1?"Route armed \xB7 starts tomorrow":Ae===0?"Starts today":"Route live";return`<div class="kick" style="--k:${S.color}">Campaign route \xB7 ${mt(H.name)}</div><h2>${mt(S.name)}</h2>${J}${ig(ee.name)}
          <span class="chipx" style="--t:${br[ee.tone]||br.unclear}">${mt(ee.status)}</span>${L?`<div class="meta">${L}</div>`:""}
          <p>${mt(ee.what)}</p><div class="meta">Updated ${Od(ee.updated)}</div>
          <div class="links">${(ee.links||[]).map(d).join("")}<a href="${ni}#pc-${Sa(ee.name)}">On the Battle Map</a></div>
      ${window.BM_SHEETS?`<div class="bwcs-entry"><button type="button" class="bwcs-open" data-cs-open="sheet:${mt(S.id)}">Character sheet \u203A</button><button type="button" class="bwcs-open alt" data-cs-open="loadout:${mt(S.id)}">Loadout with this \u203A</button></div>`:""}`}if(S.campaign==="wedding")return`<div class="kick" style="--k:${S.color}">Campaign route \xB7 ${mt(H.name)}</div><h2>${mt(S.name)}</h2>${S.shadow?'<div class="where"><i style="--k:#b48cff"></i>No single place \xB7 lives in the Shadow District</div>':J}
          <p>${mt(wa)}</p><div class="links"><a href="${ni}#score">On the Battle Map</a></div>`;let De=S.wave||{};return`<div class="kick" style="--k:${S.color}">Campaign route \xB7 ${mt(H.name)}</div><h2>${mt(S.name)}</h2>${J}
        ${S.sub?`<span class="chipx" style="--t:${S.color}">${mt(S.sub)}</span>`:""}
        ${De.region?`<p><b>${mt(De.region)}</b>${De.dates?` \xB7 ${mt(De.dates)}`:""}</p>`:""}${De.trades?`<p>${mt(De.trades)}</p>`:""}
        <div class="links"><a href="${ni}#map">Campaign map</a><a href="${ni}#weeks">Week by week</a></div>`}}function x(S){let H=S.p,$=S.site?`Real-world site \xB7 ${mt(Wn[S.site].name)} \xB7 ${Mr[S.lane]}`:`${mt(r1[S.district])} \xB7 ${Mr[S.lane]}`;return`<div class="kick" style="--k:${Ts[S.lane]}">${$}</div><h2>${mt(S.name)}</h2>${ig(H.name)}
      <span class="chipx" style="--t:${br[H.tone]||br.unclear}">${mt(H.status)}</span>${v(S)}
      <p>${mt(H.what)}</p><div class="meta">Updated ${Od(H.updated)}</div>
      <div class="links">${(H.links||[]).map(d).join("")}<a href="${ni}#pc-${Sa(H.name)}">On the Battle Map</a></div>
      ${window.BM_SHEETS?`<div class="bwcs-entry"><button type="button" class="bwcs-open" data-cs-open="sheet:${mt(S.id)}">Character sheet \u203A</button><button type="button" class="bwcs-open alt" data-cs-open="loadout:${mt(S.id)}">Loadout with this \u203A</button></div>`:""}`}function T(S){return ng?S.type==="hq"?"camp":S.type==="place"?"card:"+S.p.name:S.type==="city"&&S.campaign==="applyline"&&S.place?"card:"+S.place.p.name:"":""}function I(S){let H=T(S);if(!H)return"";let $=S.type==="hq"?"January campaign: fronts \u2192 weeks \u2192 days \u2192 sends":"Break it down: status history, next step, blocker, ids";return`<details class="bwd" data-path="${mt(H)}"><summary>${mt($)} <b aria-hidden="true">\u203A</b></summary><div class="bwd-in"></div></details>`}function A(){let S=qt("#sbody .bwd");S&&S.addEventListener("toggle",()=>{S.open&&!S.dataset.m&&(S.dataset.m="1",ng.mount(S.querySelector(".bwd-in"),S.dataset.path,()=>{}))})}function F(S){return S.type==="hq"&&window.BM_SHEETS?'<div class="bwcs-entry"><button type="button" class="bwcs-open" data-cs-open="player">Player sheet \xB7 Jeremy \u203A</button><button type="button" class="bwcs-open alt" data-cs-open="loadout:preset:main-street">Loadout builder \u203A</button></div>':""}function P(S,H={}){f=S,qt("#sbody").innerHTML=g(S)+F(S)+I(S),A(),e.classList.add("open"),e.setAttribute("aria-hidden","false"),document.body.classList.add("sheet-open"),H.noFly||i.focus(S,H),i.mark(S),H.keepHash||history.replaceState(null,"","#"+(S.type==="place"?"pc-"+S.id:S.id)),e.scrollTop=0,H.fromUser!==!1&&i.chime&&i.chime(S)}function p(){f=null,e.classList.remove("open"),e.setAttribute("aria-hidden","true"),document.body.classList.remove("sheet-open"),i.mark(null),history.replaceState(null,"",location.pathname+location.search)}function C(S){let H=f&&f.type==="route"?Go:n().filter(h);if(!H.length)return;let $=f?H.indexOf(f):-1;P(H[($+S+H.length)%H.length])}qt("#sclose").onclick=()=>p(),qt("#sbody").addEventListener("click",S=>{let H=S.target.closest("[data-go]");if(!H)return;S.preventDefault();let $=[...n(),...Go].find(J=>J.id===H.dataset.go);$&&P($)}),qt("#sprev").onclick=()=>C(-1),qt("#snext").onclick=()=>C(1);let G=qt("#q"),O=S=>(S.type==="route"&&(S=S.city),(S.name+" "+(S.p?S.p.what+" "+S.p.status+" "+(S.p.type||""):"")+" "+(S.sub||"")+" "+(S.wave&&S.wave.region||"")+" "+(S.site?Wn[S.site].name:"")+" "+((Ma[S.campaign]||{}).name||"")).toLowerCase()),z=S=>S.type==="place"?Ts[S.lane]:S.type==="hq"?"#e8b53a":S.color,X=S=>S.type==="place"?`${S.site?Wn[S.site].name+" \xB7 ":""}${Mr[S.lane]} \xB7 ${S.p.status}`:S.type==="hq"?"Home base \xB7 Veneta, Oregon":S.type==="route"?`Route \xB7 ${(Ma[S.campaign]||{}).name||""}${S.city.sub?" \xB7 "+S.city.sub:""}`:S.sub||(Ma[S.campaign]||{}).name||"",k=S=>S.type==="place"?[S.p.type||Mr[S.lane],S.p.status].filter(Boolean).join(" \xB7 "):X(S);function K(){let S=G.value.trim().toLowerCase(),H=ee=>!S||O(ee).includes(S),$=ee=>`<button class="row" data-id="${mt(ee.id)}" style="--k:${z(ee)}"><i></i><span><b>${mt(ee.name)}</b><small>${mt(X(ee))}</small></span></button>`,J=[["Headquarters & campaign routes",[zo,...kn]],["Real-world sites",Rn.filter(ee=>ee.site).sort(Ai)],["Shadow District \xB7 Built",Rn.filter(ee=>!ee.site&&ee.district==="biz"&&ee.lane==="built").sort(Ai)],["Shadow District \xB7 Prototype",Rn.filter(ee=>!ee.site&&ee.district==="biz"&&ee.lane==="prototype").sort(Ai)],["Shadow District \xB7 Ideas",Rn.filter(ee=>!ee.site&&ee.district==="biz"&&ee.lane==="idea").sort(Ai)],["Games & media \xB7 Built",Rn.filter(ee=>!ee.site&&ee.district==="games"&&ee.lane==="built").sort(Ai)],["Games & media \xB7 Prototype",Rn.filter(ee=>!ee.site&&ee.district==="games"&&ee.lane==="prototype").sort(Ai)],["Games & media \xB7 Ideas",Rn.filter(ee=>!ee.site&&ee.district==="games"&&ee.lane==="idea").sort(Ai)]],De="";for(let[ee,Ae]of J){let L=Ae.filter(b=>h(b)&&H(b));L.length&&(De+=`<h3>${mt(ee)} <em>${L.length}</em></h3>`+L.map($).join(""))}qt("#rows").innerHTML=De||'<p class="none">No match.</p>'}G.addEventListener("input",K),qt("#rows").addEventListener("click",S=>{let H=S.target.closest(".row");if(!H)return;let $=n().find(J=>J.id===H.dataset.id);$&&(gt(),P($))});let Z=document.createElement("section");Z.id="dd",Z.className="dd",Z.setAttribute("aria-hidden","true"),Z.setAttribute("role","dialog"),Z.setAttribute("aria-label","Project list"),Z.innerHTML='<div class="ddh"><i class="ddk"></i><b class="ddt"></b><em class="ddn"></em><button type="button" class="ddx" aria-label="Close list">\u2715</button></div><div class="ddsw"><input class="ddq" type="search" placeholder="Search this list" autocomplete="off" enterkeyhint="search" aria-label="Search this list"></div><div class="ddl" role="list"></div>',document.body.appendChild(Z);let me=Z.querySelector(".ddq"),ie=Z.querySelector(".ddl"),be=null,de=null,_e=[],We=0,Be={all:["All projects","#e8b53a"],built:["Built",Ts.built],prototype:["Prototype",Ts.prototype],idea:["Ideas",Ts.idea]};function rt(){let S=me.value.trim().toLowerCase(),H=_e.filter($=>!S||O($).includes(S));Z.querySelector(".ddn").textContent=S?`${H.length} of ${_e.length}`:String(_e.length),ie.innerHTML=H.length?H.map($=>`<button type="button" class="ddr" role="listitem" data-id="${mt($.id)}" style="--k:${z($)}"><i></i><span><b>${mt($.name)}</b><small>${mt(k($))}</small></span><em aria-hidden="true">\u203A</em></button>`).join(""):'<p class="ddnone">No match.</p>'}function he(){Z.classList.add("open"),Z.setAttribute("aria-hidden","false"),window.__bw.dd=be}function Me(){let S=l.getBoundingClientRect(),H=Math.min(innerWidth-16,460);Z.style.top="auto",Z.style.bottom=Math.round(innerHeight-S.top+4)+"px",Z.style.left=Math.round(innerWidth>=900?Math.max(8,S.left+10):(innerWidth-H)/2)+"px",Z.style.width=H+"px",Z.style.maxHeight=Math.round(Math.max(200,Math.min(innerHeight*.55,S.top-70)))+"px",Z.dataset.from="bottom"}function se(S){gt(),bt(),be="lane",de=S;let[H,$]=Be[S];_e=Rn.filter(J=>S==="all"||J.lane===S).sort(Ai),Z.querySelector(".ddt").textContent=H,Z.style.setProperty("--k",$),Z.classList.remove("pick"),me.value="",rt(),Me(),ie.scrollTop=0,he()}function Qe(S,H,$,J){be="pick",de=null,_e=S,Z.querySelector(".ddt").textContent=J==="route"?"Routes here":"Places here",Z.style.setProperty("--k",J==="route"?"#7ef4ff":"#e8b53a"),Z.classList.add("pick"),Z.classList.toggle("nosearch",S.length<7),me.value="",rt();let De=Math.min(innerWidth-24,320);Z.style.width=De+"px",Z.style.left=Math.round(s1(H-De/2,12,innerWidth-De-12))+"px",$>innerHeight*.5?(Z.style.top="auto",Z.style.bottom=Math.round(innerHeight-$+14)+"px",Z.style.maxHeight=Math.round(Math.min(innerHeight*.46,$-80))+"px",Z.dataset.from="bottom"):(Z.style.bottom="auto",Z.style.top=Math.round($+14)+"px",Z.style.maxHeight=Math.round(Math.min(innerHeight*.46,innerHeight-$-120))+"px",Z.dataset.from="top"),ie.scrollTop=0,he(),i.chime&&i.chime({type:"hq"})}function Pe(){be&&(be=null,de=null,Z.classList.remove("open"),Z.setAttribute("aria-hidden","true"),window.__bw.dd=null,document.activeElement===me&&me.blur())}me.addEventListener("input",rt),Z.querySelector(".ddx").onclick=()=>Pe(),ie.addEventListener("click",S=>{let H=S.target.closest(".ddr");if(!H)return;let $=_e.find(J=>J.id===H.dataset.id);Pe(),$&&P($)}),document.addEventListener("pointerdown",S=>{!be||Z.contains(S.target)||be==="lane"&&l.contains(S.target)||(Pe(),(S.target===Pu||S.target.closest&&S.target.closest("#flat"))&&(We=performance.now()+700))},!0),addEventListener("resize",()=>{be==="lane"&&Me()});function tt(){Pe(),bt(),K(),t.classList.add("open"),t.setAttribute("aria-hidden","false"),setTimeout(()=>{matchMedia("(pointer:fine)").matches&&G.focus()},60)}function gt(){t.classList.remove("open"),t.setAttribute("aria-hidden","true")}qt("#btnFind").onclick=tt,qt("#fclose").onclick=gt;let Xe=qt("#credits");function bt(){Xe.classList.remove("open"),Xe.setAttribute("aria-hidden","true")}qt("#btnCredits").onclick=()=>{gt(),Xe.classList.add("open"),Xe.setAttribute("aria-hidden","false")},qt("#cclose").onclick=bt,qt("#btnHome").onclick=()=>{p(),i.home()},qt("#btnRoutes").onclick=()=>{p(),i.routes()};let xt=[...document.querySelectorAll(".seg button[data-scale]")];function Se(S){xt.forEach(H=>{let $=H.dataset.scale===S;H.classList.toggle("on",$),H.setAttribute("aria-pressed",$)})}xt.forEach(S=>S.onclick=()=>{p(),i.scale(S.dataset.scale)});let Le=qt("#twin"),ke=S=>{qt("#twinv").textContent=S<15?"Real":S>85?"Shadow":"Twin",Le.style.setProperty("--p",S+"%")};Le.addEventListener("input",()=>{i.twin(+Le.value/100),ke(+Le.value)}),ke(+Le.value);let Je=qt("#btnTour"),Ve=qt("#toast"),ut=null;function je(){let S=Rn.filter(h),H=(ee,Ae)=>S.filter(ee).sort(Ai).slice(0,Ae),$=["valley",zo],J=kn.find(ee=>ee.campaign==="applyline");J&&o==="all"&&$.push(J),$.push(...H(ee=>ee.lane==="built"&&!ee.site&&ee.district==="biz",3),...H(ee=>ee.lane==="prototype"&&!ee.site,3),...H(ee=>ee.district==="games",2),...H(ee=>ee.lane==="idea",1)),$.push("routes");let De=S.filter(ee=>ee.site==="losangeles").sort(Ai)[0];return De&&$.push(De),$.push("west","home"),$}function Ct(){ut&&(clearTimeout(ut.t),ut=null,Je.classList.remove("on"),Je.textContent="Tour \u25B6",Ve.classList.remove("show"),i.touring(!1))}function At(){if(!ut)return;let S=ut.steps[ut.i++];if(S===void 0){Ct();return}Ve.textContent=`Tour ${Math.min(ut.i,ut.steps.length)} / ${ut.steps.length} \xB7 tap anywhere to stop`,Ve.classList.add("show");let H=4600;S==="routes"?(p(),i.routes(),H=5600):S==="home"?(p(),i.home(),H=3e3):S==="valley"||S==="west"?(p(),i.scale(S),H=5e3):P(S,{tour:!0,fromUser:!1}),ut.t=setTimeout(At,H+(og?0:i.flightMs()))}function V(){Pe(),gt(),bt(),ut={steps:je(),i:0},Je.classList.add("on"),Je.textContent="Stop \u25A0",i.touring(!0),At()}Je.onclick=()=>ut?Ct():V(),addEventListener("keydown",S=>{if(S.target&&/INPUT|TEXTAREA/.test(S.target.tagName)&&S.target.type!=="range"){S.key==="Escape"&&(be?Pe():gt());return}if(S.key==="Escape"&&be){Pe();return}S.key==="Escape"?t.classList.contains("open")?gt():Xe.classList.contains("open")?bt():ut?Ct():p():S.key==="/"?(S.preventDefault(),tt()):S.key==="]"||S.key==="n"?C(1):S.key==="["||S.key==="p"?C(-1):S.key==="v"?(p(),i.scale("valley")):S.key==="w"&&(p(),i.scale("west"))});function M(){let S=decodeURIComponent(location.hash.slice(1));if(!S)return!1;if(/^(sheet|loadout)=/.test(S)&&sg.ok)return sg.fromHash(S),!0;if(S==="routes")return i.routes(),!0;if(S==="tour")return V(),!0;if(S==="find")return tt(),!0;if(S==="west"||S==="valley")return i.scale(S),!0;if(S==="shadow"||S==="real")return Le.value=S==="shadow"?100:0,Le.dispatchEvent(new Event("input")),!0;let H=S.replace(/^pc-/,"").replace(/^p=/,"");H=m1[H]||H;let $=[...n(),...Go].find(J=>J.id===H);return $?(P($,{keepHash:!0,fromUser:!1}),!0):!1}return{open:P,close:p,stopTour:Ct,deep:M,isTour:()=>!!ut,current:()=>f,setLane:c,visible:h,markScale:Se,allItems:n,pick:Qe,closeList:Pe,eat:()=>performance.now()<We,listOpen:()=>be}}var sg=(()=>{let i=!!(window.BMSheets&&window.BM_SHEETS);if(!i)return{ok:!1,fromHash(){}};let e=document.createElement("style");e.textContent=`.bwcs{position:fixed;inset:0;z-index:200}.bwcs[hidden]{display:none}.bwcs-back{position:absolute;inset:0;background:rgba(3,8,15,.72);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)}
.bwcs-box{position:absolute;inset:0;display:flex;flex-direction:column;background:#07101c;padding-bottom:env(safe-area-inset-bottom)}
@media(min-width:900px){.bwcs-box{inset:3vh auto 3vh 50%;transform:translateX(-50%);width:min(1040px,94vw);border:1px solid rgba(95,227,240,.3);border-radius:16px;box-shadow:0 30px 80px -20px #000}}
.bwcs-top{display:flex;align-items:center;gap:8px;padding:10px 12px 8px 16px;border-bottom:1px solid rgba(95,227,240,.18)}
.bwcs-top b{flex:1;min-width:0;font:800 11px/1.3 ui-monospace,Menlo,monospace;letter-spacing:.16em;text-transform:uppercase;color:#c9a45c;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.bwcs-top button{min-width:44px;min-height:40px;border-radius:10px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.04);color:#ece4d2;font:700 15px/1 system-ui,sans-serif;cursor:pointer}
.bwcs-body{flex:1;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:12px 12px 28px;outline:none}
.bwcs-entry{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 4px}
.bwcs-open{display:inline-flex;align-items:center;min-height:40px;padding:6px 14px;border-radius:999px;border:1px solid rgba(201,164,92,.7);background:rgba(201,164,92,.12);color:#f0dfb2;font:700 13.5px/1.2 system-ui,-apple-system,sans-serif;cursor:pointer}
.bwcs-open.alt{border-color:rgba(95,227,240,.55);background:rgba(95,227,240,.08);color:#a8f1f8}.bwcs-open:focus-visible,.bwcs-top button:focus-visible{outline:2px solid #5fe3f0;outline-offset:2px}`,document.head.appendChild(e);let t=document.createElement("div");t.className="bwcs",t.hidden=!0,t.innerHTML='<div class="bwcs-back" data-x="1"></div><div class="bwcs-box" role="dialog" aria-modal="true" aria-labelledby="bwcs-t"><div class="bwcs-top"><b id="bwcs-t">Character sheet</b><button type="button" aria-label="Close" data-x="1">\u2715</button></div><div class="bwcs-body" tabindex="-1" data-cs-scroll="1"><div></div></div></div>',document.body.appendChild(t);let n=t.querySelector(".bwcs-body"),s=n.firstChild,r=null,a="",o=null,l=location.origin+location.pathname,c=window.BMSheets({board:Vo,detail:window.BM_DETAIL||{},data:window.BM_SHEETS,bm:ni,bw:l,inBW:!0,shareBase:l,go:(g,w)=>{if(t.querySelector("#bwcs-t").textContent=w,!t.hidden){let m=g==="player"?"#sheet=jeremy":g==="roster"?"#sheet=roster":/^sheet:/.test(g)?"#sheet="+g.slice(6):"#loadout="+g.replace(/^loadout:?/,"");history.replaceState(null,"",m)}}});function h(g,w){o=w||document.activeElement,t.hidden&&(a=/^#(sheet|loadout)=/.test(location.hash)?"":location.hash),t.hidden=!1,r?r(g):r=c.mount(s,g),n.scrollTop=0,setTimeout(()=>n.focus({preventScroll:!0}),30)}function f(){if(!t.hidden&&(t.hidden=!0,history.replaceState(null,"",location.pathname+location.search+a),o&&o.focus))try{o.focus({preventScroll:!0})}catch{}}t.addEventListener("click",g=>{g.target.getAttribute&&g.target.getAttribute("data-x")&&f()}),document.addEventListener("keydown",g=>{t.hidden||(g.stopPropagation(),g.key==="Escape"&&(g.preventDefault(),f()))},!0),document.addEventListener("click",g=>{let w=g.target.closest&&g.target.closest("[data-cs-open]");!w||t.contains(w)||(g.preventDefault(),h(w.getAttribute("data-cs-open"),w))});function d(g){let w=/^#?(sheet|loadout)=(.*)$/.exec(g||"");if(!w)return;let m=decodeURIComponent(w[2]);w[1]==="loadout"?h("loadout:"+m):h(m==="jeremy"||m==="player"?"player":m==="roster"?"roster":"sheet:"+m)}window.addEventListener("hashchange",()=>{/^#(sheet|loadout)=/.test(location.hash)&&d(location.hash)});let v=document.querySelector(".dockrow");return v&&v.insertAdjacentHTML("beforeend",'<button class="pill sc" data-cs-open="player" id="btnSheets">Sheets</button>'),{ok:i,open:h,close:f,fromHash:d}})();function rg(){document.body.classList.add("flat"),Pu.style.display="none",ug(Rn);let i=qt("#flat");i.hidden=!1;let e=a=>{let o=a.fx??a.x,l=a.fz??a.z,c=Math.hypot(o,l),h=c<1?0:(72+Math.min(26,(c-72)*.9))/c;return c<72?[o,l]:[o*h,l*h]},t=`<svg viewBox="-104 -104 208 208" role="group" aria-label="Battle World, flat map"><defs><pattern id="fg" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M8 0H0V8" fill="none" stroke="rgba(0,229,255,.08)" stroke-width=".3"/></pattern>
    <radialGradient id="fp"><stop offset="0" stop-color="rgba(0,229,255,.10)"/><stop offset="1" stop-color="rgba(0,229,255,.02)"/></radialGradient></defs>
    <rect x="-104" y="-104" width="208" height="208" fill="url(#fg)"/><circle r="${ba}" fill="url(#fp)" stroke="rgba(232,181,58,.55)" stroke-width=".5"/>
    <path d="M0 -${ba} A${ba} ${ba} 0 0 0 0 ${ba}Z" fill="rgba(120,80,200,.08)"/>
    <text class="fd" x="40" y="-60">BUSINESS</text><text class="fd" x="-40" y="-60" text-anchor="end">GAMES &amp; MEDIA</text>`;for(let a of kn){let[o,l]=e(a),c=o*.5+l*.18,h=l*.5-o*.18,f=`M0 0Q${c.toFixed(1)} ${h.toFixed(1)} ${o.toFixed(1)} ${l.toFixed(1)}`;t+=`<path class="froute" data-g="${a.g}" data-rid="${a.route?a.route.id:""}" d="${f}" stroke="${a.color}"/>`,a.route&&(t+=`<path class="frhit" data-rid="${a.route.id}" d="${f}" role="button" tabindex="-1" aria-label="${mt(a.route.name)}"/>`)}for(let a of kn){let[o,l]=e(a);t+=`<g class="fit" data-id="${a.id}" tabindex="0" role="button" aria-label="${mt(a.name)}"><circle cx="${o.toFixed(1)}" cy="${l.toFixed(1)}" r="5" fill="transparent"/><circle cx="${o.toFixed(1)}" cy="${l.toFixed(1)}" r="1.8" fill="${a.color}" class="fglow"/>${a.major?`<text x="${(o+3).toFixed(1)}" y="${(l+1.2).toFixed(1)}" class="fl">${mt(a.name)}</text>`:""}</g>`}for(let a of Rn){let o=a.lane==="built"?kd[a.p.tone]||kd.live:a.lane==="prototype"?"#e8b53a":"#9aa3ae",l=a.lane==="built"?`<rect x="${(a.x-2.2).toFixed(1)}" y="${(a.z-2.2).toFixed(1)}" width="4.4" height="4.4" rx=".6" fill="${o}" class="fglow"/>`:a.lane==="prototype"?`<rect x="${(a.x-2.2).toFixed(1)}" y="${(a.z-2.2).toFixed(1)}" width="4.4" height="4.4" fill="none" stroke="${o}" stroke-width=".6" stroke-dasharray="1 .8"/><circle cx="${a.x.toFixed(1)}" cy="${a.z.toFixed(1)}" r=".9" fill="${o}"/>`:`<circle cx="${a.x.toFixed(1)}" cy="${a.z.toFixed(1)}" r="2.6" fill="rgba(154,163,174,.15)" stroke="${o}" stroke-width=".4" stroke-dasharray=".8 .8"/>`;t+=`<g class="fit fp" data-id="${a.id}" data-lane="${a.lane}" tabindex="0" role="button" aria-label="${mt(a.name)}, ${Mr[a.lane]}"><circle cx="${a.x.toFixed(1)}" cy="${a.z.toFixed(1)}" r="5" fill="transparent"/>${l}</g>`}t+=`<g class="fit" data-id="hq" tabindex="0" role="button" aria-label="HQ, Veneta"><circle r="7" fill="transparent"/><circle r="6" fill="rgba(232,181,58,.18)"/><polygon class="fglow" fill="#e8b53a" points="${[...Array(10)].map((a,o)=>{let l=o%2?1.9:4.6,c=-Math.PI/2+o*Math.PI/5;return(Math.cos(c)*l).toFixed(2)+","+(Math.sin(c)*l).toFixed(2)}).join(" ")}"/></g></svg>`,i.innerHTML=`<p class="fnote">This device couldn't start the 3D world, so here is the flat map. Routes point along their real bearings from Veneta. Tap any place.</p>`+t;let s=dg({focus(){},mark(a){i.querySelectorAll(".fit").forEach(o=>o.classList.toggle("sel",!!a&&o.dataset.id===a.id)),i.querySelectorAll(".froute").forEach(o=>o.classList.toggle("sel",!!a&&o.dataset.rid===a.id))},filter(a){i.querySelectorAll(".fp").forEach(o=>o.style.display=a==="all"||o.dataset.lane===a?"":"none")},home(){},routes(){},scale(){},twin(){},flightMs:()=>0,touring(){}});document.body.classList.add("noscale");let r=[zo,...kn,...Rn];i.addEventListener("click",a=>{if(s.eat())return;let o=a.target.closest(".frhit");if(o){let h=Go.find(f=>f.id===o.dataset.rid);h&&s.open(h);return}let l=a.target.closest(".fit");if(!l)return;let c=r.find(h=>h.id===l.dataset.id);c&&s.open(c)}),i.addEventListener("keydown",a=>{if(a.key!=="Enter"&&a.key!==" ")return;let o=a.target.closest(".fit");if(!o)return;a.preventDefault();let l=r.find(c=>c.id===o.dataset.id);l&&s.open(l)}),qt("#btnSound").style.display="none",fg(!1,()=>{s.deep()}),window.__bw.ready=!0}function fg(i,e){let t=qt("#splash");qt("#sline").innerHTML=`${ci.built} built \xB7 ${ci.prototype} rising \xB7 ${ci.idea} in the fog \xB7 ${kn.length} routes out of Veneta`;let n=s=>{t.classList.add("gone"),document.body.classList.add("entered"),s&&i&&pg(!0),e()};qt("#enterSound").onclick=()=>n(!0),qt("#enterQuiet").onclick=()=>n(!1),i||(qt("#enterSound").style.display="none"),(ag||location.hash)&&n(!1)}function pg(i){i&&!Bo&&(Bo=Nf()),Bo&&Bo.set(i);let e=qt("#btnSound");e.classList.toggle("on",i),e.setAttribute("aria-pressed",i),qt("#sndl").textContent=i?"Sound on":"Sound off"}})();
