(function(){
  document.querySelectorAll("article pre").forEach(function(pre){
    if(pre.querySelector(".copy"))return;
    var code=pre.innerText;
    var b=document.createElement("button");
    b.type="button";b.className="copy";b.textContent="Copy";
    b.addEventListener("click",function(){
      navigator.clipboard.writeText(code).then(function(){
        b.textContent="Copied";setTimeout(function(){b.textContent="Copy";},1200);
      });
    });
    pre.appendChild(b);
  });
  var mb=document.getElementById("menuBtn"),ov=document.getElementById("overlay");
  if(mb)mb.addEventListener("click",function(){document.body.classList.toggle("open");});
  if(ov)ov.addEventListener("click",function(){document.body.classList.remove("open");});
  var here=decodeURIComponent((location.pathname.split("/").pop()||"index.html"));
  document.querySelectorAll(".navlist a").forEach(function(a){
    var h=a.getAttribute("href")||"";
    if(h.slice(h.lastIndexOf("/")+1)===here)a.classList.add("active");
  });
  var box=document.getElementById("results");
  if(!box)return;
  var data=JSON.parse(document.getElementById("search-data").textContent);
  var q=(new URLSearchParams(location.search)).get("q")||"";
  var inp=document.querySelector(".topsearch input");
  if(inp){inp.value=q;if(!q)inp.focus();}
  var terms=q.toLowerCase().split(/\s+/).filter(Boolean);
  var info=document.getElementById("searchinfo");
  function esc(s){return s.replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[c];});}
  function rxEsc(s){return s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");}
  if(!terms.length){info.textContent="Type a term in the search box above — try servo, brltty, IRremote or tone().";return;}
  var hits=[];
  data.forEach(function(d){
    var tl=d.t.toLowerCase(),xl=d.x.toLowerCase(),score=0,ok=true;
    terms.forEach(function(t){
      var inT=tl.indexOf(t)>=0,n=xl.split(t).length-1;
      if(inT)score+=8;
      score+=Math.min(n,20);
      if(!inT&&n===0)ok=false;
    });
    if(ok)hits.push({d:d,s:score});
  });
  hits.sort(function(a,b){return b.s-a.s;});
  info.textContent=hits.length
    ?hits.length+" page"+(hits.length===1?"":"s")+" matching \u201C"+q+"\u201D"
    :"No results for \u201C"+q+"\u201D — try a shorter term.";
  box.innerHTML=hits.slice(0,25).map(function(h){
    var x=h.d.x,first=-1;
    terms.forEach(function(t){var p=x.toLowerCase().indexOf(t);if(p>=0&&(first<0||p<first))first=p;});
    var a=Math.max(0,first-60),b=Math.min(x.length,first+140);
    var snip=(a>0?"\u2026":"")+x.slice(a,b)+(b<x.length?"\u2026":"");
    var sn=esc(snip);
    terms.forEach(function(t){sn=sn.replace(new RegExp(rxEsc(esc(t)),"gi"),function(m){return"<mark>"+m+"</mark>";});});
    return '<a class="res" href="'+h.d.u+'"><span class="rt">'+esc(h.d.t)+'</span><span class="rs">'+sn+"</span></a>";
  }).join("");
})();
