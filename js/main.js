(function(){
var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
$("#yr").textContent=new Date().getFullYear();
/* marquee */
var words=["Executive Assistant","Social Media Manager","Website Builder","Real Estate VA","Graphic Designer","Content Creator","Appointment Setter","Sales Representative","E-commerce Support"];
$("#mq").innerHTML=words.concat(words).map(function(w){return "<span>"+w+"</span>"}).join("");
/* reveal + counters */
var fmt=function(n){return n.toLocaleString("en-US")};
function count(el){var t=+el.dataset.n,s=el.dataset.s||"",st=null,D=1600;
 function f(ts){if(!st)st=ts;var p=Math.min((ts-st)/D,1),e=1-Math.pow(1-p,3);el.textContent=fmt(Math.round(t*e))+s;if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");e.target.querySelectorAll("[data-n]").forEach(count);io.unobserve(e.target)}})},{threshold:.15});
$$(".rv").forEach(function(el,i){el.style.transitionDelay=(i%4)*90+"ms";io.observe(el)});
/* cursor glow */
var g=$("#glow");window.addEventListener("pointermove",function(e){g.style.left=e.clientX+"px";g.style.top=e.clientY+"px"});
/* category strips */
var gs=$$("#src .g"),META={web:["Websites & landing pages","Layouts built to explain, persuade and convert."],video:["Video & reels","Thumbnails and short-form edits with hooks, captions and pacing."],design:["Graphic design","Social posts, ads, posters, flyers and logos."],books:["Book covers","Full wraps with spine, back copy and print-ready layout."],proof:["Results & proof","Analytics, certificates and client feedback."]};
var cats=$("#cats"),tabs=$("#tabs"),strips=[];
Object.keys(META).forEach(function(c,ci){var its=gs.filter(function(g){return g.dataset.c==c});
 var s=document.createElement("section");s.className="cat";s.id="c-"+c;
 s.innerHTML='<div class="wrap top"><div><h3>'+META[c][0]+'</h3><p>'+META[c][1]+'</p></div><div class="row"><button class="all">Show all '+its.length+'</button><button class="ar pv" aria-label="Previous">←</button><button class="ar nx" aria-label="Next">→</button></div></div><div class="strip"><div class="trk"></div></div><div class="bar"><i></i></div>';
 var trk=s.querySelector(".trk"),dir=ci%2?-1:1;its.forEach(function(g,k){g.style.setProperty("--dir",dir);g.style.setProperty("--dl",(k*.08)+"s");trk.appendChild(g)});
 cats.appendChild(s);
 var st=s.querySelector(".strip"),bar=s.querySelector(".bar i");
 st.addEventListener("scroll",function(){var m=st.scrollWidth-st.clientWidth;bar.style.width=(m>0?Math.max(8,st.scrollLeft/m*100):100)+"%"});bar.style.width="12%";
 s.querySelector(".nx").onclick=function(){st.scrollBy({left:st.clientWidth*.7,behavior:"smooth"})};
 s.querySelector(".pv").onclick=function(){st.scrollBy({left:-st.clientWidth*.7,behavior:"smooth"})};
 var al=s.querySelector(".all");al.onclick=function(){var o=s.classList.toggle("open");al.textContent=o?"Show less":"Show all "+its.length;st.scrollLeft=0};
 var x0=null,sl0=0,moved=0;
 st.addEventListener("pointerdown",function(e){if(s.classList.contains("open"))return;x0=e.clientX;sl0=st.scrollLeft;moved=0});
 window.addEventListener("pointermove",function(e){if(x0===null)return;var d=e.clientX-x0;moved=Math.max(moved,Math.abs(d));if(moved>6)st.classList.add("dr");st.scrollLeft=sl0-d});
 window.addEventListener("pointerup",function(){if(x0===null)return;x0=null;setTimeout(function(){st.classList.remove("dr")},0)});
 st.addEventListener("click",function(e){if(moved>6){e.stopPropagation();e.preventDefault();moved=0}},true);
 strips.push({s:s,trk:trk,dir:dir,st:st,its:its});
 var t=document.createElement("a");t.href="#c-"+c;t.textContent=META[c][0].split(" &")[0];t.dataset.c=c;tabs.appendChild(t);
 new IntersectionObserver(function(es,o){if(es[0].isIntersecting){s.classList.add("in");o.disconnect()}},{threshold:.12}).observe(s);
 new IntersectionObserver(function(es){if(es[0].isIntersecting){[].forEach.call(tabs.children,function(a){a.classList.toggle("on",a===t)})}},{rootMargin:"-45% 0px -50% 0px"}).observe(s)});
/* scroll-linked slide: rows drift sideways while you scroll */
function par(){var vh=innerHeight;strips.forEach(function(o){if(o.s.classList.contains("open"))return;var r=o.s.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;var p=(r.top+r.height/2-vh/2)/vh;o.trk.style.transform="translateX("+Math.round(p*70*o.dir)+"px)"})}
addEventListener("scroll",par,{passive:true});par();
/* lightbox (within a collection) */
var lb=$("#lb"),li=0;function vis(c){return gs.filter(function(g){return g.dataset.c==c})}
var cur=null;function show(g){cur=g.dataset.c;var v=vis(cur);li=v.indexOf(g);lb.querySelector("img").src=g.querySelector("img").src;lb.querySelector(".cap").textContent=g.dataset.t+" · "+g.dataset.k;lb.hidden=false}
function step(d){var v=vis(cur);show(v[(li+d+v.length)%v.length])}
cats.addEventListener("click",function(e){var g=e.target.closest(".g");if(g)show(g)});
lb.querySelector(".x").onclick=function(){lb.hidden=true};lb.querySelector(".p").onclick=function(){step(-1)};lb.querySelector(".nx").onclick=function(){step(1)};
lb.addEventListener("click",function(e){if(e.target===lb)lb.hidden=true});
document.addEventListener("keydown",function(e){if(lb.hidden)return;if(e.key=="Escape")lb.hidden=true;if(e.key=="ArrowRight")step(1);if(e.key=="ArrowLeft")step(-1)});
/* editing timeline */
(function(){function fill(id,list,sp,rev){var h=list.map(function(g){return '<div class="tk"><img alt="" src="'+g.querySelector("img").src+'"></div>'}).join("");
 var l=$(id);l.innerHTML='<div class="mv'+(rev?" rev":"")+'" style="--sp:'+sp+'s">'+h+h+'</div>'}
 fill("#lm",gs.filter(function(g){return g.dataset.c=="video"}),70,false);
 fill("#ld",gs.filter(function(g){return g.dataset.c=="design"||g.dataset.c=="books"}),90,true);
 var ph=$("#ph"),s=Date.now();setInterval(function(){var d=Date.now()-s+147000+6*33,f=Math.floor(d%1000/1000*30),se=Math.floor(d/1000)%60,m=Math.floor(d/60000)%60,z=function(n){return(n<10?"0":"")+n};ph.textContent="00:"+z(m)+":"+z(se)+":"+z(f)},33)})();
/* timecode */
var t0=Date.now(),tc=$("#tc");setInterval(function(){var d=Date.now()-t0,f=Math.floor(d%1000/1000*30),s=Math.floor(d/1000)%60,m=Math.floor(d/60000)%60,H=Math.floor(d/3600000),z=function(n){return(n<10?"0":"")+n};tc.textContent=z(H)+":"+z(m)+":"+z(s)+":"+z(f)},33);
/* testimonials */
var qs=$$(".q"),qi=0;setInterval(function(){qs[qi].classList.remove("on");qi=(qi+1)%qs.length;qs[qi].classList.add("on")},4800);
/* contact form -> mailto */
$("#f").addEventListener("submit",function(e){e.preventDefault();
 var s=encodeURIComponent("Inquiry: "+$("#fs").value),b=encodeURIComponent("Hi Sarah, I’m "+$("#fn").value+".\n\n"+$("#fm").value);
 location.href="mailto:sarahmaecalinganva@gmail.com?subject="+s+"&body="+b});
})();
