// ==========================================
// LOADER
// ==========================================

window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("loader").style.opacity = "0";

        setTimeout(() => {

            document.getElementById("loader").style.display = "none";

        },1000);

    },1800);

});

// ==========================================
// PAGE SYSTEM
// ==========================================

let currentPage = 1;

function nextPage(page){

    document
        .getElementById("page"+currentPage)
        .classList
        .remove("active");

    currentPage = page;

    document
        .getElementById("page"+currentPage)
        .classList
        .add("active");

}

// ==========================================
// TYPING TITLE
// ==========================================

const titleText =
"❤️ Happy Friendship Day Bauni ❤️";

let titleIndex = 0;

function typeTitle(){

    if(titleIndex < titleText.length){

        document.getElementById("typing").innerHTML +=
        titleText.charAt(titleIndex);

        titleIndex++;

        setTimeout(typeTitle,80);

    }

}

typeTitle();

// ==========================================
// FLOATING HEARTS
// ==========================================

const emojis = ["❤️","💖","💕","💗","💝","💞"];

function createHeart(){

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML =
    emojis[Math.floor(Math.random()*emojis.length)];

    heart.style.left =
    Math.random()*100+"vw";

    heart.style.fontSize =
    (20+Math.random()*25)+"px";

    heart.style.animationDuration =
    (4+Math.random()*4)+"s";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },8000);

}

setInterval(createHeart,350);

// ==========================================
// LETTER MESSAGE
// ==========================================

const message =

`Happy Friendship Day ❤️

Thank you for every smile.

Thank you for every laugh.

Thank you for being my best friend.

I hope our friendship stays forever. 🌸`;

let msgIndex = 0;

function typeLetter(){

    if(msgIndex < message.length){

        document
        .getElementById("letterText")
        .innerHTML += message.charAt(msgIndex);

        msgIndex++;

        setTimeout(typeLetter,35);

    }

}
// ==========================================
// ENVELOPE OPEN
// ==========================================

let letterOpened = false;

function openEnvelope() {

    if(letterOpened) return;

    letterOpened = true;

    const envelope = document.querySelector(".envelope");
    envelope.classList.add("open");

    setTimeout(() => {
        typeLetter();
    }, 900);

    setTimeout(() => {
        document.getElementById("page2Next").style.display = "inline-block";
    }, 3500);

}

// ==========================================
// PHOTO GALLERY
// ==========================================

const photos = document.querySelectorAll(".gallery-img");

let photoIndex = 0;

function nextPhoto(){

    if(photos.length === 0) return;

    photos[photoIndex].classList.remove("active");

    photoIndex++;

    if(photoIndex >= photos.length){
        photoIndex = 0;
    }

    photos[photoIndex].classList.add("active");

}

setInterval(nextPhoto,2500);

// ==========================================
// PAGE ANIMATION
// ==========================================

const pages = document.querySelectorAll(".page");

pages.forEach(page=>{

    page.style.transition =
    ".8s ease";

});

// ==========================================
// BUTTON RIPPLE
// ==========================================

document.querySelectorAll(".btn").forEach(btn=>{

    btn.addEventListener("click",function(e){

        let ripple=document.createElement("span");

        ripple.className="ripple";

        ripple.style.left=e.offsetX+"px";

        ripple.style.top=e.offsetY+"px";

        this.appendChild(ripple);

        setTimeout(()=>{
            ripple.remove();
        },600);

    });

});

// ==========================================
// SCROLL TO TOP
// ==========================================

window.scrollTo({
    top:0,
    behavior:"smooth"
});
// ==========================================
// FIREWORKS SHOW
// ==========================================

function fireworksShow(){

    for(let i=0;i<80;i++){

        let spark=document.createElement("div");

        spark.className="spark";

        spark.style.left=Math.random()*window.innerWidth+"px";

        spark.style.top=Math.random()*window.innerHeight+"px";

        spark.style.background=`hsl(${Math.random()*360},100%,60%)`;

        spark.style.animationDuration=(1+Math.random())+"s";

        document.body.appendChild(spark);

        setTimeout(()=>{
            spark.remove();
        },2000);

    }

    startConfetti();

}

// ==========================================
// HEART BURST
// ==========================================

function heartBurst(){

    const emojis=["❤️","💖","💕","💗","💝","💞"];

    for(let i=0;i<35;i++){

        const heart=document.createElement("div");

        heart.className="heart";

        heart.innerHTML=emojis[Math.floor(Math.random()*emojis.length)];

        heart.style.left=(45+Math.random()*10)+"vw";
        heart.style.top="50vh";
        heart.style.fontSize=(25+Math.random()*25)+"px";
        heart.style.animationDuration=(2+Math.random()*2)+"s";

        document.body.appendChild(heart);

        setTimeout(()=>{
            heart.remove();
        },5000);

    }

}

// ==========================================
// CONFETTI
// ==========================================

function startConfetti(){

    const canvas=document.getElementById("confetti");

    if(!canvas) return;

    const ctx=canvas.getContext("2d");

    canvas.width=window.innerWidth;
    canvas.height=window.innerHeight;

    const confetti=[];

    for(let i=0;i<180;i++){

        confetti.push({

            x:Math.random()*canvas.width,
            y:Math.random()*canvas.height-canvas.height,

            size:5+Math.random()*10,

            speed:2+Math.random()*5,

            color:`hsl(${Math.random()*360},100%,60%)`

        });

    }

    function draw(){

        ctx.clearRect(0,0,canvas.width,canvas.height);

        confetti.forEach(c=>{

            ctx.fillStyle=c.color;

            ctx.fillRect(c.x,c.y,c.size,c.size);

            c.y+=c.speed;

            if(c.y>canvas.height){

                c.y=-20;

                c.x=Math.random()*canvas.width;

            }

        });

        requestAnimationFrame(draw);

    }

    draw();

}

// ==========================================
// WINDOW RESIZE
// ==========================================

window.addEventListener("resize",()=>{

    const canvas=document.getElementById("confetti");

    if(canvas){

        canvas.width=window.innerWidth;

        canvas.height=window.innerHeight;

    }

});

// ==========================================
// FINAL PAGE EFFECT
// ==========================================

const oldNextPage = nextPage;

nextPage = function(page){

    oldNextPage(page);

    if(page===6){

        setTimeout(()=>{

            heartBurst();

            fireworksShow();

        },800);

    }

};
// ==========================================
// MOUSE GLOW EFFECT
// ==========================================

const glow = document.createElement("div");

glow.style.position = "fixed";
glow.style.width = "25px";
glow.style.height = "25px";
glow.style.borderRadius = "50%";
glow.style.background = "rgba(255,255,255,.35)";
glow.style.pointerEvents = "none";
glow.style.backdropFilter = "blur(5px)";
glow.style.zIndex = "99999";
glow.style.transition = ".08s";

document.body.appendChild(glow);

document.addEventListener("mousemove",(e)=>{

    glow.style.left = e.clientX-12+"px";
    glow.style.top = e.clientY-12+"px";

});

// ==========================================
// RANDOM SPARKLES
// ==========================================

function createSparkle(){

    let s=document.createElement("div");

    s.className="sparkle";

    s.style.left=Math.random()*100+"vw";

    s.style.top=Math.random()*100+"vh";

    s.style.animationDuration=(2+Math.random()*3)+"s";

    document.body.appendChild(s);

    setTimeout(()=>{

        s.remove();

    },5000);

}

setInterval(createSparkle,400);

// ==========================================
// PAGE ENTER EFFECT
// ==========================================

document.querySelectorAll(".page").forEach(page=>{

    page.addEventListener("transitionend",()=>{

        page.style.animation="fadePage .8s";

    });

});

// ==========================================
// CARD FLOAT
// ==========================================

document.querySelectorAll(".quote-card,.reason").forEach(card=>{

    let up=true;

    setInterval(()=>{

        if(up){

            card.style.transform="translateY(-6px)";

        }else{

            card.style.transform="translateY(6px)";

        }

        up=!up;

    },1800);

});

// ==========================================
// FINAL HEART SHOWER
// ==========================================

function megaHearts(){

    for(let i=0;i<100;i++){

        setTimeout(()=>{

            createHeart();

        },i*80);

    }

}
// ==========================================
// SHOOTING STAR
// ==========================================

function shootingStar(){

    const star=document.createElement("div");

    star.className="shooting-star";

    star.style.top=Math.random()*40+"vh";

    star.style.left="-150px";

    document.body.appendChild(star);

    setTimeout(()=>{
        star.remove();
    },2500);

}

setInterval(shootingStar,3500);

// ==========================================
// PETALS
// ==========================================

const petals=["🌸","🌺","💮","🌼"];

function createPetal(){

    const petal=document.createElement("div");

    petal.className="petal";

    petal.innerHTML=petals[Math.floor(Math.random()*petals.length)];

    petal.style.left=Math.random()*100+"vw";

    petal.style.fontSize=(18+Math.random()*20)+"px";

    petal.style.animationDuration=(6+Math.random()*5)+"s";

    document.body.appendChild(petal);

    setTimeout(()=>{
        petal.remove();
    },11000);

}

setInterval(createPetal,700);

// ==========================================
// GALLERY ZOOM
// ==========================================

document.querySelectorAll(".gallery-img").forEach(img=>{

    img.addEventListener("mouseenter",()=>{

        img.style.transform="scale(1.08)";

    });

    img.addEventListener("mouseleave",()=>{

        img.style.transform="scale(1)";

    });

});

// ==========================================
// FINAL TYPEWRITER
// ==========================================

function finalTyping(){

    const final=document.getElementById("finalMessage");

    if(!final) return;

    const text=final.innerHTML;

    final.innerHTML="";

    let i=0;

    function write(){

        if(i<text.length){

            final.innerHTML+=text.charAt(i);

            i++;

            setTimeout(write,35);

        }

    }

    write();

}

// ==========================================
// AUTO RUN ON LAST PAGE
// ==========================================

const oldPageSystem=nextPage;

nextPage=function(page){

    oldPageSystem(page);

    if(page===6){

        setTimeout(finalTyping,500);

        setTimeout(megaHearts,800);

    }

};
