/* Headshot Color Finder. The photo is read in the browser and never uploaded. */
(function(){
function track(name, params){
  try{ (window.dataLayer = window.dataLayer || []).push(Object.assign({event: name}, params || {})); }catch(_){ /* analytics is optional */ }
}
function init(locale){
  var DICT=(locale==="pl"&&window.__jbdColorsPl)||null;
  function t(x){return (DICT&&DICT[x])||x;}
  if(!document.getElementById("cv") || document.getElementById("cv").dataset.ready){return;}
  document.getElementById("cv").dataset.ready="1";
  /* ---------- Color data ---------- */
  /* Slot order per palette: 0 light neutral, 1 dark neutral, 2 blue, 3 soft warm, 4 green, 5 accent, 6 bright, 7 second bright */
  var SEASONS = [
   {id:"light-spring",name:"Light Spring",p:[.45,.85,.5],blurb:"Light, warm and fresh. Clear, sunny colors lift you. Heavy, dark ones wear you.",
    colors:[["Ivory","#FFF6E3"],["Soft Navy","#3E5C8A"],["Periwinkle Blue","#7FA5E3"],["Peach","#FFC09C"],["Leaf Green","#8CCB7A"],["Light Aqua","#6FD0C4"],["Warm Coral","#FF7F6B"],["Butter Yellow","#F6DC7A"]],
    avoid:[["Black","#111111"],["Burgundy","#5E1224"],["Charcoal","#3A3A3F"]],metal:"Light gold or rose gold. Frames in honey, light tortoise or clear.",bg:["warm white","#F6F1E7"]},
   {id:"true-spring",name:"True Spring",p:[1,.6,.7],blurb:"Warm, clear and lively. Golden, saturated color looks like it belongs on you.",
    colors:[["Cream","#FFF1D6"],["Golden Brown","#7A4E2A"],["Clear Teal Blue","#1E9FC4"],["Apricot","#FFAE6E"],["Grass Green","#4FB84A"],["Turquoise","#1CC5B7"],["Poppy Red","#F04E2E"],["Sunflower","#FFC62B"]],
    avoid:[["Black","#111111"],["Cool Grey","#8E949C"],["Dusty Mauve","#A88A98"]],metal:"Yellow gold. Frames in warm tortoise or caramel.",bg:["soft cream","#F3EAD8"]},
   {id:"bright-spring",name:"Bright Spring",p:[.4,.55,1],blurb:"Bright, clear and a little warm. You can carry color that would overpower most people.",
    colors:[["Soft White","#FFFAF0"],["Bright Navy","#1F2F7A"],["True Blue","#1F6FEB"],["Coral Pink","#FF5E7E"],["Bright Green","#1FBF6B"],["Violet","#7A3FE0"],["Tomato Red","#F23A2E"],["Lemon","#FFE23B"]],
    avoid:[["Dusty Beige","#C9B8A0"],["Muted Olive","#7D7B55"],["Dusty Rose","#C49A9F"]],metal:"Shiny gold or silver, both work. Frames in black or a clear bright color.",bg:["clean light grey","#E9ECEF"]},
   {id:"light-summer",name:"Light Summer",p:[-.45,.85,.4],blurb:"Light, cool and gentle. Soft pastels with a blue base keep you luminous.",
    colors:[["Soft White","#F7F5F2"],["Slate Blue","#5B6B86"],["Sky Blue","#8DB7E8"],["Rose Pink","#F2A5BE"],["Seafoam","#9AD6C0"],["Lavender","#B7A6E6"],["Watermelon","#F0647F"],["Light Lemon","#F5EDA0"]],
    avoid:[["Black","#111111"],["Orange","#F27A1A"],["Mustard","#C99A1E"]],metal:"Silver, white gold or rose gold. Frames in soft grey, blush or clear.",bg:["cool pale grey","#E8ECF1"]},
   {id:"true-summer",name:"True Summer",p:[-1,.6,.35],blurb:"Cool, soft and elegant. Blue-based mid tones do more for you than anything loud.",
    colors:[["Soft White","#F4F4F6"],["Slate Navy","#3B4A6B"],["Denim Blue","#5C83C4"],["Dusty Rose","#D98AA3"],["Sea Green","#4FA892"],["Soft Plum","#9A6BB8"],["Raspberry","#C93A66"],["Periwinkle","#7C88D9"]],
    avoid:[["Orange","#F27A1A"],["Mustard","#C99A1E"],["Black","#111111"]],metal:"Silver or white gold. Frames in grey, navy or cool tortoise.",bg:["soft blue grey","#DDE3EA"]},
   {id:"soft-summer",name:"Soft Summer",p:[-.3,.5,.1],blurb:"Muted, cool and blended. Dusty, greyed colors make you look expensive.",
    colors:[["Soft Stone","#EEE9E4"],["Charcoal Blue","#47506A"],["Dusty Blue","#7E99B8"],["Mauve Rose","#C7919F"],["Sage","#8FA693"],["Heather","#9B8DB0"],["Raspberry Wine","#A8455F"],["Dusty Teal","#5B8E8E"]],
    avoid:[["Neon Yellow","#E9F21A"],["Orange","#F27A1A"],["Stark Black","#0B0B0B"]],metal:"Brushed silver or rose gold. Frames in matte grey or soft taupe.",bg:["mid warm grey","#CFCBC6"]},
   {id:"soft-autumn",name:"Soft Autumn",p:[.3,.5,.1],blurb:"Muted, warm and earthy. Soft, sun-faded color is your version of polish.",
    colors:[["Oatmeal","#EFE3CF"],["Coffee Brown","#6B4E3A"],["Stonewash Teal","#5E8C96"],["Salmon","#E39A7C"],["Moss","#8A9460"],["Muted Plum","#8A5A75"],["Terracotta","#C8653F"],["Soft Gold","#D2A84A"]],
    avoid:[["Black","#111111"],["Fuchsia","#D6168B"],["Stark White","#FFFFFF"]],metal:"Brushed gold or bronze. Frames in soft tortoise or olive.",bg:["warm stone","#D9D0C1"]},
   {id:"true-autumn",name:"True Autumn",p:[1,.4,.45],blurb:"Warm, rich and golden. Spice and forest tones look like they were mixed for you.",
    colors:[["Warm Cream","#F7E8C8"],["Dark Chocolate","#4B2E1E"],["Marine Teal","#1F7A7A"],["Soft Pumpkin","#E88B4A"],["Olive","#6F7A2E"],["Jade","#2E9C83"],["Rust","#B5401F"],["Mustard","#D9A21B"]],
    avoid:[["Icy Pink","#F7D6E6"],["Cool Grey","#8E949C"],["Black","#111111"]],metal:"Yellow gold, brass or copper. Frames in dark tortoise.",bg:["warm taupe","#CDBFA9"]},
   {id:"deep-autumn",name:"Deep Autumn",p:[.45,.12,.5],blurb:"Deep, warm and strong. Rich, dark color with some heat in it gives you presence.",
    colors:[["Cream","#F4E6CE"],["Espresso","#3A241A"],["Deep Teal","#0F5E63"],["Warm Salmon","#D9744F"],["Forest Green","#2F5D3A"],["Aubergine","#4E2648"],["Brick Red","#B32A1E"],["Deep Gold","#C9951A"]],
    avoid:[["Pastel Pink","#F9D3DE"],["Icy Blue","#D7E8F7"],["Light Grey","#C9CCD1"]],metal:"Gold or bronze. Frames in dark tortoise or black-brown.",bg:["deep warm grey","#5A544E"]},
   {id:"deep-winter",name:"Deep Winter",p:[-.45,.1,.6],blurb:"Deep, cool and striking. Dark, saturated color and clean contrast are your home base.",
    colors:[["Pure White","#FFFFFF"],["Black","#111111"],["Royal Navy","#1B2F8F"],["Deep Rose","#B8436E"],["Pine Green","#0E5E4A"],["Deep Purple","#4A1F7A"],["True Red","#C8102E"],["Fuchsia","#C2188F"]],
    avoid:[["Beige","#D8C7A9"],["Peach","#FFC09C"],["Mustard","#C99A1E"]],metal:"Silver or white gold. Frames in black or deep burgundy.",bg:["charcoal","#3F4347"]},
   {id:"true-winter",name:"True Winter",p:[-1,.3,.8],blurb:"Cool, clear and high contrast. Pure color, black and white. No dust, no beige.",
    colors:[["Pure White","#FFFFFF"],["Black","#0B0B0F"],["Cobalt Blue","#1F3FD1"],["Rose Pink","#E0528F"],["Emerald","#009B77"],["Royal Purple","#5B2DBA"],["True Red","#D0122D"],["Magenta","#D6168B"]],
    avoid:[["Beige","#D8C7A9"],["Orange","#F27A1A"],["Olive","#6F7A2E"]],metal:"Silver, platinum or white gold. Frames in black.",bg:["cool mid grey","#8C9198"]},
   {id:"bright-winter",name:"Bright Winter",p:[-.4,.4,1],blurb:"Bright, cool and electric. The most vivid color in the room looks normal on you.",
    colors:[["Pure White","#FFFFFF"],["Black Navy","#101433"],["Electric Blue","#1554F0"],["Hot Pink","#FF3D8B"],["Bright Emerald","#00B37A"],["Violet","#7B2CF5"],["Cherry Red","#E0123A"],["Lemon","#FFEB3B"]],
    avoid:[["Dusty Beige","#C9B8A0"],["Muted Olive","#7D7B55"],["Rust","#B5401F"]],metal:"Shiny silver. Frames in black, clear or one bold color.",bg:["clean light grey","#E6E9ED"]}
  ];
  var GOALS = {
    trust:{label:"Trust",slots:[2,1],why:"Blues and deep neutrals tend to read as steady and credible. This is the strong, safe choice for sales, finance, consulting and a job search."},
    authority:{label:"Authority",slots:[1,0],why:"A dark neutral near your face with a clean light layer creates contrast, and contrast reads as decisive. Think structured jacket over a simple top."},
    approachable:{label:"Approachable",slots:[3,4],why:"Softer tones lower the visual volume so your expression does the talking. Good for coaches, recruiters, founders and anyone people need to feel safe emailing."},
    creative:{label:"Creative",slots:[5,7],why:"An unexpected color signals a point of view. Wear one statement color and let nothing else compete with it."},
    energy:{label:"Energy",slots:[6,7],why:"Saturated color stops the scroll. Keep the background quiet so your color is the only loud thing in the frame."}
  };

  /* ---------- Color math ---------- */
  function rgb2lab(r,g,b){
    function lin(u){u/=255;return u<=0.04045?u/12.92:Math.pow((u+0.055)/1.055,2.4);}
    var R=lin(r),G=lin(g),B=lin(b);
    var X=(R*0.4124+G*0.3576+B*0.1805)/0.95047, Y=R*0.2126+G*0.7152+B*0.0722, Z=(R*0.0193+G*0.1192+B*0.9505)/1.08883;
    function f(t){return t>0.008856?Math.cbrt(t):7.787*t+16/116;}
    var fx=f(X),fy=f(Y),fz=f(Z);
    return {L:116*fy-16,a:500*(fx-fy),b:200*(fy-fz)};
  }
  function clamp(v,lo,hi){return Math.max(lo,Math.min(hi,v));}
  function hex(c){return "#"+[c.r,c.g,c.b].map(function(v){return ("0"+Math.round(v).toString(16)).slice(-2);}).join("").toUpperCase();}

  function analyze(skin,hair,eye){
    var s=rgb2lab(skin.r,skin.g,skin.b),h=rgb2lab(hair.r,hair.g,hair.b),e=rgb2lab(eye.r,eye.g,eye.b);
    var Ch=Math.hypot(h.a,h.b),Ce=Math.hypot(e.a,e.b);
    var hs=Math.atan2(s.b,s.a)*180/Math.PI;
    // Undertone: skin hue (pink to yellow), hair pigment warmth, eye hue
    var ws=clamp((hs-55)/15,-1,1);
    var wh=clamp((Ch-12)/14,-1,1);
    var he=Math.atan2(e.b,e.a);
    var we=Ce<6?(e.L<25?0:-0.3):Math.cos(he-70*Math.PI/180)*Math.min(1,Ce/15);
    var w=0.5*ws+0.3*wh+0.2*we;
    // Depth: 0 deep, 1 light
    var d=clamp((0.5*h.L+0.3*s.L+0.2*e.L-20)/55,0,1);
    // Clarity: contrast between skin and hair, plus eye and hair pigment strength
    var contrast=clamp(Math.abs(s.L-h.L)/60,0,1);
    var c=clamp(0.55*contrast+0.3*clamp(Ce/30,0,1)+0.15*clamp(Ch/35,0,1),0,1);
    var ranked=SEASONS.map(function(se){
      var dw=(w-se.p[0])*0.6,dd=(d-se.p[1])*1.1,dc=(c-se.p[2])*0.9;
      return {season:se,dist:Math.sqrt(dw*dw+dd*dd+dc*dc)};
    }).sort(function(a,b){return a.dist-b.dist;});
    return {w:w,d:d,c:c,contrast:contrast,skinL:s.L,best:ranked[0].season,second:ranked[1].season,margin:ranked[1].dist-ranked[0].dist};
  }

  /* ---------- UI ---------- */
  var $=function(id){return document.getElementById(id);};
  var cv=$("cv"),ctx=cv.getContext("2d",{willReadFrequently:true});
  var img=null,taps=[],samples=[],selected=null;
  var STEPS=[
    {key:"skin",label:"Skin",prompt:"Tap your cheek or forehead, on bare skin away from shadows.",rad:0.014},
    {key:"hair",label:"Hair",prompt:"Now tap your hair, mid-length, where the light is even.",rad:0.014},
    {key:"eye",label:"Eyes",prompt:"Last one: tap the colored part of your eye. Close is fine.",rad:0.006}
  ];

  function loadFile(file){
    if(!file||!/^image\//.test(file.type)){return;}
    var url=URL.createObjectURL(file),im=new Image();
    im.onload=function(){
      var max=1100,sc=Math.min(1,max/Math.max(im.naturalWidth,im.naturalHeight));
      cv.width=Math.round(im.naturalWidth*sc);cv.height=Math.round(im.naturalHeight*sc);
      img=im;taps=[];samples=[];selected=null;
      draw();$("drop").hidden=true;$("tapStage").hidden=false;$("result").hidden=true;$("empty").hidden=false;
      updatePrompt();renderSamples();$("warn").textContent="";
      track("color_tool_photo_added");
    };
    im.onerror=function(){$("warn").textContent=t("That file did not open as an image. Try a JPG or PNG.");};
    im.src=url;
  }
  function draw(){
    if(!img){return;}
    ctx.drawImage(img,0,0,cv.width,cv.height);
  }
  function drawMarkers(){
    taps.forEach(function(t){
      var r=Math.max(9,cv.width*0.014);
      ctx.beginPath();ctx.arc(t.x,t.y,r,0,Math.PI*2);ctx.lineWidth=Math.max(3,cv.width*0.004);ctx.strokeStyle="#FFFFFF";ctx.stroke();
      ctx.beginPath();ctx.arc(t.x,t.y,r+ctx.lineWidth,0,Math.PI*2);ctx.strokeStyle="#2D2D2D";ctx.stroke();
    });
  }
  function sampleAt(x,y,radFrac){
    var r=Math.max(3,Math.round(Math.min(cv.width,cv.height)*radFrac));
    var x0=clamp(Math.round(x-r),0,cv.width-1),y0=clamp(Math.round(y-r),0,cv.height-1);
    var w=Math.min(cv.width-x0,2*r+1),h=Math.min(cv.height-y0,2*r+1);
    var data=ctx.getImageData(x0,y0,w,h).data,px=[];
    for(var j=0;j<h;j++){for(var i=0;i<w;i++){
      var dx=x0+i-x,dy=y0+j-y;if(dx*dx+dy*dy>r*r){continue;}
      var k=(j*w+i)*4;px.push([data[k],data[k+1],data[k+2],0.2126*data[k]+0.7152*data[k+1]+0.0722*data[k+2]]);
    }}
    // Trimmed mean on brightness: drops glare, lashes and stray strands
    px.sort(function(a,b){return a[3]-b[3];});
    var lo=Math.floor(px.length*0.2),hi=Math.max(lo+1,Math.ceil(px.length*0.8)),n=0,R=0,G=0,B=0;
    for(var q=lo;q<hi;q++){R+=px[q][0];G+=px[q][1];B+=px[q][2];n++;}
    return {r:R/n,g:G/n,b:B/n};
  }
  function updatePrompt(){
    var p=$("prompt");
    if(taps.length<3){p.className="prompt";p.textContent=(taps.length+1)+" "+t("of 3")+" · "+t(STEPS[taps.length].prompt);}
    else{p.className="prompt done";p.textContent=t("Done. Your colors are ready. Tap Redo if a spot was off.");}
  }
  function renderSamples(){
    $("samples").innerHTML=STEPS.map(function(s,i){
      var c=samples[i]?hex(samples[i]):"#EEEEEE";
      return '<span class="sample"><i style="background:'+c+'"></i>'+t(s.label)+'</span>';
    }).join("");
  }
  cv.addEventListener("click",function(ev){
    if(!img||taps.length>=3){return;}
    var rect=cv.getBoundingClientRect();
    var x=(ev.clientX-rect.left)*cv.width/rect.width,y=(ev.clientY-rect.top)*cv.height/rect.height;
    draw(); // sample from the clean image, not from marker ink
    var step=STEPS[taps.length],s=sampleAt(x,y,step.rad);
    taps.push({x:x,y:y});samples.push(s);
    drawMarkers();renderSamples();updatePrompt();
    if(taps.length===3){compute();}
  });
  $("redo").addEventListener("click",function(){taps=[];samples=[];selected=null;draw();renderSamples();updatePrompt();$("result").hidden=true;$("empty").hidden=false;$("warn").textContent="";});
  $("swap").addEventListener("click",function(){$("file").value="";$("drop").hidden=false;$("tapStage").hidden=true;$("result").hidden=true;$("empty").hidden=false;img=null;});
  $("file").addEventListener("change",function(e){loadFile(e.target.files[0]);});
  var drop=$("drop");
  ["dragenter","dragover"].forEach(function(n){drop.addEventListener(n,function(e){e.preventDefault();drop.classList.add("over");});});
  ["dragleave","drop"].forEach(function(n){drop.addEventListener(n,function(e){e.preventDefault();drop.classList.remove("over");});});
  drop.addEventListener("drop",function(e){if(e.dataTransfer&&e.dataTransfer.files[0]){loadFile(e.dataTransfer.files[0]);}});
  document.querySelectorAll("input[name=goal]").forEach(function(r){r.addEventListener("change",function(){selected=null;if(last){render();track("color_tool_goal",{goal:goal()});}});});
  document.querySelectorAll("[data-track]").forEach(function(a){a.addEventListener("click",function(){track("color_tool_cta",{cta:a.getAttribute("data-track")});});});

  var last=null;
  function goal(){return document.querySelector("input[name=goal]:checked").value;}
  function compute(){
    last=analyze(samples[0],samples[1],samples[2]);
    var warn="";
    if(last.skinL>93){warn="Your skin tap looks very bright, which usually means glare. If the result feels off, redo the taps on a softer-lit spot.";}
    else if(last.skinL<14){warn="Your skin tap looks very dark, which usually means shadow. If the result feels off, redo the taps on a better-lit spot.";}
    $("warn").textContent=t(warn);
    render();
    // Only the goal is sent to analytics. The palette result describes appearance, so it stays on the device.
    track("color_tool_result",{goal:goal()});
    if(window.matchMedia&&window.matchMedia("(max-width:1100px)").matches){$("resultPanel").scrollIntoView({behavior:"smooth",block:"start"});}
  }
  function swatch(c,pressed){
    return '<button type="button" class="sw" data-hex="'+c[1]+'" aria-pressed="'+(pressed?"true":"false")+'" aria-label="'+t("Try")+' '+t(c[0])+' '+c[1]+'"><i style="background:'+c[1]+'"></i><b>'+t(c[0])+'</b><code>'+c[1]+'</code></button>';
  }
  function render(){
    var a=last,se=a.best,g=GOALS[goal()];
    var picks=g.slots.map(function(i){return se.colors[i];});
    if(!selected){selected=picks[0][1];}
    $("seasonName").innerHTML=t(se.name)+'<span class="dot">.</span>';
    $("seasonBlurb").textContent=t(se.blurb);
    var under=a.w>0.25?"Warm undertone":a.w<-0.25?"Cool undertone":(a.w>=0?"Neutral, leaning warm":"Neutral, leaning cool");
    var depth=a.d>0.66?"Light coloring":a.d<0.33?"Deep coloring":"Medium depth";
    var con=a.contrast>0.6?"High contrast":a.contrast<0.3?"Low contrast":"Medium contrast";
    $("traits").innerHTML=[under,depth,con].map(function(x){return '<span class="chip">'+t(x)+'</span>';}).join("");
    $("runnerUp").textContent=a.margin<0.12?t("Close second:")+" "+t(a.second.name)+". "+t("You sit between the two, so borrow from both."):t("Next closest:")+" "+t(a.second.name)+".";
    $("wearTitle").textContent=t("Wear this to say:")+" "+t(g.label);
    $("wear").innerHTML=picks.map(function(c){return swatch(c,c[1]===selected);}).join("");
    $("wearWhy").textContent=t(g.why);
    $("fContrast").textContent=t(a.contrast>0.6?"You carry strong contrast. Pair light with dark, like a deep jacket over a light top.":a.contrast<0.3?"Your coloring is blended. Keep top and layer close in depth. Hard black and white will take over.":"Medium contrast suits you. One mid tone plus one lighter or darker layer.");
    $("fBg").textContent=t("Try")+" "+t(se.bg[0])+" ("+se.bg[1]+"). "+t("Quiet and a step away from your shirt color, so you are the subject.");
    $("fMetal").textContent=t(se.metal);
    $("avoid").innerHTML=se.avoid.map(function(c){return '<span class="sample"><i style="background:'+c[1]+'"></i>'+t(c[0])+'</span>';}).join("");
    $("palette").innerHTML=se.colors.map(function(c){return swatch(c,c[1]===selected);}).join("");
    $("empty").hidden=true;$("result").hidden=false;
    drawDrape();
  }
  $("result").addEventListener("click",function(ev){
    var b=ev.target.closest?ev.target.closest(".sw"):null;if(!b){return;}
    selected=b.getAttribute("data-hex");
    document.querySelectorAll(".sw").forEach(function(s){s.setAttribute("aria-pressed",s.getAttribute("data-hex")===selected?"true":"false");});
    drawDrape();
  });
  function drawDrape(){
    var dc=$("drapeCv"),d=dc.getContext("2d"),S=dc.width;
    if(!img||taps.length<3){return;}
    // Square crop around the face: centered between the skin and eye taps
    var cx=(taps[0].x+taps[2].x)/2,cy=(taps[0].y+taps[2].y)/2;
    var side=Math.min(cv.width,cv.height)*0.62;
    var sx=clamp(cx-side/2,0,cv.width-side),sy=clamp(cy-side*0.42,0,cv.height-side);
    var k=img.naturalWidth/cv.width;
    d.clearRect(0,0,S,S);
    d.drawImage(img,sx*k,sy*k,side*k,side*k,0,0,S,S);
    // Color drape across the bottom, like holding fabric under your chin
    d.fillStyle=selected;
    d.beginPath();d.ellipse(S/2,S*1.12,S*0.78,S*0.4,0,0,Math.PI*2);d.fill();
    $("drape").style.borderColor=selected;
  }
}
window.__jbdColors={init:init};
})();
