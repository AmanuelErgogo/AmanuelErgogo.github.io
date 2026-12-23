(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  if (!$("mix-plot")) return;
  const colors={green:"#006747",orange:"#bb572b",gray:"#98a6a0",ink:"#36443e",grid:"#e5e9e5"};
  const normal=(x,m,s)=>Math.exp(-0.5*((x-m)/s)**2)/(s*Math.sqrt(2*Math.PI));
  function graph(canvas,density,mean=null,reference=false){
    const ratio=Math.min(window.devicePixelRatio||1,2), width=Math.max(260,canvas.clientWidth), height=245;
    canvas.width=width*ratio;canvas.height=height*ratio;
    const ctx=canvas.getContext("2d");ctx.scale(ratio,ratio);
    const margin={l:40,r:15,t:12,b:35},xmin=-4,xmax=4, ymax=1.2;
    const px=x=>margin.l+(x-xmin)/(xmax-xmin)*(width-margin.l-margin.r);
    const py=y=>height-margin.b-y/ymax*(height-margin.t-margin.b);
    ctx.fillStyle="#fff";ctx.fillRect(0,0,width,height);
    ctx.font="11px system-ui,sans-serif";ctx.fillStyle=colors.ink;ctx.textAlign="right";
    for(const y of [0,.3,.6,.9,1.2]){ctx.strokeStyle=colors.grid;ctx.beginPath();ctx.moveTo(px(xmin),py(y));ctx.lineTo(px(xmax),py(y));ctx.stroke();ctx.fillText(y.toFixed(1),margin.l-6,py(y)+4);}
    ctx.textAlign="center";for(let x=-4;x<=4;x+=2){ctx.fillText(String(x),px(x),height-margin.b+15);}
    ctx.fillText("Action coordinate", (width+margin.l-margin.r)/2,height-4);
    ctx.save();ctx.translate(11,height/2);ctx.rotate(-Math.PI/2);ctx.fillText("Density",0,0);ctx.restore();
    if(reference){ctx.beginPath();ctx.strokeStyle=colors.gray;ctx.setLineDash([5,4]);ctx.lineWidth=1.7;for(let i=0;i<=300;i++){const x=xmin+(xmax-xmin)*i/300;const y=normal(x,0,1);if(i===0)ctx.moveTo(px(x),py(y));else ctx.lineTo(px(x),py(y));}ctx.stroke();ctx.setLineDash([]);}
    ctx.beginPath();ctx.moveTo(px(xmin),py(0));for(let i=0;i<=350;i++){const x=xmin+(xmax-xmin)*i/350;ctx.lineTo(px(x),py(density(x)));}ctx.lineTo(px(xmax),py(0));ctx.closePath();ctx.fillStyle="rgba(0,103,71,.10)";ctx.fill();
    ctx.beginPath();ctx.strokeStyle=colors.green;ctx.lineWidth=2.5;for(let i=0;i<=350;i++){const x=xmin+(xmax-xmin)*i/350;if(i===0)ctx.moveTo(px(x),py(density(x)));else ctx.lineTo(px(x),py(density(x)));}ctx.stroke();
    if(mean!==null){ctx.beginPath();ctx.strokeStyle=colors.orange;ctx.lineWidth=2;ctx.setLineDash([6,4]);ctx.moveTo(px(mean),py(0));ctx.lineTo(px(mean),py(ymax));ctx.stroke();ctx.setLineDash([]);ctx.fillStyle=colors.orange;ctx.beginPath();ctx.arc(px(mean),py(density(mean)),4,0,2*Math.PI);ctx.fill();}
  }
  function mixture(){
    const p=Number($("mix-weight").value)/100,mean=4*p-2,d=x=>(1-p)*normal(x,-2,.35)+p*normal(x,2,.35);
    $("mix-val").textContent=Math.round(p*100)+"%";graph($("mix-plot"),d,mean);
    $("mix-result").textContent="Conditional mean = "+mean.toFixed(2)+" · density at the mean = "+d(mean).toFixed(4);
  }
  function noise(){
    const a=Number($("noise-level").value)/100,m=2*Math.sqrt(a),s=Math.sqrt(a*.35**2+1-a);
    $("noise-val").textContent=a.toFixed(2);graph($("noise-plot"),x=>.5*normal(x,-m,s)+.5*normal(x,m,s),null,true);
  }
  function horizon(){
    const H=Number($("pred-h").value);$("exec-k").max=H;
    const K=Math.min(H,Number($("exec-k").value));$("exec-k").value=K;
    $("pred-val").textContent=H+" actions";$("exec-val").textContent=K+" actions";
    const N=H+K, board=$("timeline");board.replaceChildren();
    const grid=document.createElement("div");grid.className="rl-time-grid";grid.style.gridTemplateColumns="78px repeat("+N+", minmax(16px, 1fr))";
    const cell=(txt,cl)=>{const el=document.createElement("div");el.className=cl;el.textContent=txt;grid.append(el);return el};
    cell("Time","rl-time-label");for(let i=0;i<N;i++)cell(i%3===0?String(i):"","rl-time-cell axis");
    for(let j=0;j<2;j++){const start=j*K;cell(j===0?"Plan at t":"Replan at t+"+K,"rl-time-label");for(let i=0;i<N;i++){const active=i>=start&&i<start+H,exec=i>=start&&i<start+K;const el=cell(active?"·":"","rl-time-cell "+(exec?"executed":active?"proposed":"empty"));el.title=active?(exec?"Executed":"Proposed")+" action at t+"+i:"";}}
    board.append(grid);$("horizon-result").textContent="At 30 Hz: prediction "+(1000*H/30).toFixed(0)+" ms · commitment "+(1000*K/30).toFixed(0)+" ms before replanning.";
  }
  function reward(){
    const t=Number($("temperature").value),p=1/(1+(.6/.4)*Math.exp(-.8/t)),target=$("reward-bars");
    $("temp-val").textContent=t.toFixed(2);target.replaceChildren();
    for(const [label,val,isRef] of [["Prior · A",.4,true],["Improved · A",p,false],["Prior · B",.6,true],["Improved · B",1-p,false]]){
      const row=document.createElement("div");row.className="rl-bar-row";const name=document.createElement("span");name.textContent=label;
      const track=document.createElement("div");track.className="rl-bar-track";const fill=document.createElement("div");fill.className="rl-bar-fill"+(isRef?" reference":"");fill.style.width=(val*100)+"%";track.append(fill);
      const value=document.createElement("strong");value.textContent=(val*100).toFixed(1)+"%";row.append(name,track,value);target.append(row);
    }
    const kl=p*Math.log(p/.4)+(1-p)*Math.log((1-p)/.6);
    $("reward-result").textContent="Expected utility = "+(.2+.8*p).toFixed(3)+" · KL to prior = "+kl.toFixed(3)+" nats.";
  }
  $("mix-weight").addEventListener("input",mixture);$("noise-level").addEventListener("input",noise);
  $("pred-h").addEventListener("input",horizon);$("exec-k").addEventListener("input",horizon);$("temperature").addEventListener("input",reward);
  mixture();noise();horizon();reward();
  let frame;const resize=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{mixture();noise()})};window.addEventListener("resize",resize);
  const links=[...document.querySelectorAll(".rl-toc nav a")],sections=links.map(a=>document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if("IntersectionObserver" in window){const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){for(const a of links){if(a.getAttribute("href")==="#"+e.target.id)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current")}}},{rootMargin:"-5% 0px -65% 0px"});sections.forEach(s=>observer.observe(s));}
})();