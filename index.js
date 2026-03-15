function startCelebration(){

const curtain=document.getElementById("curtain");
const stage=document.getElementById("stage");

curtain.classList.add("open");

setTimeout(()=>{
stage.classList.add("visible");
startFireworks();
},800)

}

/* typewriter */

const textElement=document.getElementById("message");

const text=textElement.innerText;

textElement.innerText="";

let i=0;

function typeWriter(){

if(i<text.length){

textElement.innerHTML+=text.charAt(i);
i++;

setTimeout(typeWriter,30);

}

}

const observer=new MutationObserver(()=>{

if(document.getElementById("stage").classList.contains("visible")){

typeWriter();
observer.disconnect();

}

});

observer.observe(document.getElementById("stage"),{attributes:true});

/* fireworks */

const canvas=document.getElementById("canvas");
const ctx=canvas.getContext("2d");

let particles=[];

function resizeCanvas(){

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

}

window.addEventListener("resize",resizeCanvas);

resizeCanvas();

class Particle{

constructor(x,y,color){

this.x=x;
this.y=y;
this.color=color;

const angle=Math.random()*Math.PI*2;
const speed=Math.random()*5+2;

this.vx=Math.cos(angle)*speed;
this.vy=Math.sin(angle)*speed;

this.alpha=1;
this.decay=Math.random()*0.015+0.005;

}

update(){

this.x+=this.vx;
this.y+=this.vy;

this.vy+=0.05;

this.alpha-=this.decay;

}

draw(){

ctx.save();

ctx.globalAlpha=this.alpha;
ctx.fillStyle=this.color;

ctx.beginPath();
ctx.arc(this.x,this.y,3,0,Math.PI*2);
ctx.fill();

ctx.restore();

}

}

function createFirework(){

const x=Math.random()*canvas.width;
const y=Math.random()*(canvas.height/2);

const colors=["#ff4d4d","#ff9a9e","#fad0c4","#ffd700","#ffffff"];

const color=colors[Math.floor(Math.random()*colors.length)];

for(let i=0;i<30;i++){

particles.push(new Particle(x,y,color));

}

}

function animate(){

ctx.fillStyle="rgba(5,5,5,0.2)";
ctx.fillRect(0,0,canvas.width,canvas.height);

if(Math.random()<0.05){

createFirework();

}

for(let i=particles.length-1;i>=0;i--){

particles[i].update();
particles[i].draw();

if(particles[i].alpha<=0){

particles.splice(i,1);

}

}

requestAnimationFrame(animate);

}

function startFireworks(){

animate();

}