const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const trustBtn = document.getElementById("trustBtn");

const hero = document.querySelector(".hero");
const story = document.getElementById("story");
const trust = document.getElementById("trust");
const letter = document.getElementById("letter");

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let musicPlaying = false;

/* -------------------------
   MUSIC BUTTON
-------------------------- */

musicBtn.addEventListener("click",()=>{

if(musicPlaying){

music.pause();
musicPlaying=false;

musicBtn.innerHTML="🎵";

}else{

music.play();

musicPlaying=true;

musicBtn.innerHTML="⏸";

}

});

/* -------------------------
   START
-------------------------- */

startBtn.addEventListener("click",()=>{

hero.style.display="none";

story.classList.remove("hidden");

story.classList.add("fadeUp");

showLines();

});

/* -------------------------
   STORY ANIMATION
-------------------------- */

function showLines(){

const lines=document.querySelectorAll(".line");

lines.forEach((line,index)=>{

setTimeout(()=>{

line.classList.add("show");

},1000*index);

});

}

/* -------------------------
   STORY → TRUST
-------------------------- */

nextBtn.addEventListener("click",()=>{

story.style.display="none";

trust.classList.remove("hidden");

trust.classList.add("fadeUp");

window.scrollTo({
top:0,
behavior:"smooth"
});

});

/* -------------------------
   TRUST → LETTER
-------------------------- */

trustBtn.addEventListener("click",()=>{

trust.style.display="none";

letter.classList.remove("hidden");

letter.classList.add("fadeUp");

window.scrollTo({
top:0,
behavior:"smooth"
});

});

/* -------------------------
   HEART EFFECT
-------------------------- */

setInterval(()=>{

const heart=document.createElement("div");

heart.innerHTML="❤️";

heart.style.position="fixed";

heart.style.left=Math.random()*100+"vw";

heart.style.bottom="-20px";

heart.style.fontSize=
(Math.random()*20+15)+"px";

heart.style.opacity=".8";

heart.style.pointerEvents="none";

heart.style.zIndex="999";

document.body.appendChild(heart);

let pos=0;

const float=setInterval(()=>{

pos++;

heart.style.transform=
`translateY(-${pos*3}px)`;

heart.style.opacity=
1-(pos/120);

if(pos>120){

clearInterval(float);

heart.remove();

}

},20);

},1500);

/* -------------------------
   LETTER GLOW
-------------------------- */

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.transform=
"translateY(0px)";

entry.target.style.opacity="1";

}

});

},{
threshold:0.2
});

document.querySelectorAll(
".glass,.glass-card,.letter-card"
).forEach(card=>{

card.style.opacity="0";

card.style.transform=
"translateY(60px)";

card.style.transition=
"all 1s ease";

observer.observe(card);

});