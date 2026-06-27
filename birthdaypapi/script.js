const photos = [
    "images/foto 1.jpeg",
    "images/foto 2.jpeg",
    "images/foto 3.jpeg",
    "images/foto 4.jpeg",
    "images/foto 5.jpeg",
    "images/foto 6.jpeg"
];

let endingStarted = false;
let current = 0;

let birthdayAudio = new Audio("happy birthday song.mp3");
let endingAudio = new Audio("lagubareng.mp3");

endingAudio.loop = true;

const openBtn = document.getElementById("openBtn");

openBtn.onclick = showGift;

function fade(html, callback){

    document.body.style.opacity = "0";

    setTimeout(()=>{

        document.body.innerHTML = html;

        document.body.style.opacity = "1";

        if(callback) callback();

    },600);

}

// ================= GIFT =================

function showGift(){

fade(`

<div class="giftPage">

<div class="giftBox">🎁</div>

<h1> Something spesial For Papi</h1>

<p>Tap the gift ❤️</p>

</div>

`,()=>{

document.querySelector(".giftBox").onclick = showEnvelope;

});

}

// ================= ENVELOPE =================

function showEnvelope(){

fade(`

<div class="envelopePage">

<div class="envelope">💌</div>

<h1>One More Tap ❤️</h1>

<p>Somthing  is waiting...</p>

</div>

`,()=>{

document.querySelector(".envelope").onclick = showLetter;

});

}

// ================= LETTER =================

function showLetter(){

fade(`

<div class="letter">

<h1>💌 Dear Papa</h1>

<p>

Selamat ulang tahun Papi yang ke 56 ya kan bener ya ? ❤️<br><br>

Terima kasih  sama -sama berjuang untuk mami dan kezia.<br><br>

Terimakasih juga selalu ada dan care untuk kezia <br><br>

Semoga Papa selalu sehat dan panjang umur, dibuka pintu-pintu berkat senantiasa hikmat Tuhan selalu melingkupi dan menyertai papi.<br><br>

I Love You se kicaw kicaw maniaa❤️

</p>

<button id="galleryBtn">

📸 Our Memories

</button>

</div>

`,()=>{

document.getElementById("galleryBtn").onclick = showGallery;

});

}
// ================= GALLERY =================

function showGallery(){

fade(`

<div class="gallery">

<h1>📸 Our Memories</h1>

<p>papi moments❤️</p>

<div class="slider">

<button id="prevBtn">❮</button>

<div class="polaroid">

<img id="slideImage" src="${photos[current]}">

<h3>❤️ My Love, Papa ❤️</h3>

</div>

<button id="nextBtn">❯</button>

</div>

<button id="continueBtn">

❤️ Continue

</button>

</div>

`,()=>{

startSlider();

});

}

function startSlider(){

const img=document.getElementById("slideImage");

const prev=document.getElementById("prevBtn");

const next=document.getElementById("nextBtn");

const cont=document.getElementById("continueBtn");

function show(){

img.src=photos[current];

}

next.onclick=function(){

current++;

if(current>=photos.length){

current=0;

}

show();

}

prev.onclick=function(){

current--;

if(current<0){

current=photos.length-1;

}

show();

}

const slider = setInterval(function(){

    current++;

    if(current>=photos.length){
        current=0;
    }

    show();

},3000);

cont.onclick=function(){

    clearInterval(slider);

    showHeartTree();

}

}
// ================= HEART TREE =================

function showHeartTree(){

fade(`

<div class="treePage">

<h1>🌳 Tree of Love</h1>

<p>Tap every heart ❤️</p>

<div class="tree">

<div class="heart" data-msg="❤️ Terima kasih sudah selalu ada untuk kezia dan mami.">❤️</div>

<div class="heart" data-msg="❤️ Papi jangan lupa minum yang banyak .">❤️</div>

<div class="heart" data-msg="❤️ proud have you papi .">❤️</div>

<div class="heart" data-msg="❤️ Terima kasih selalu mendukung semua impian kezia.">❤️</div>

<div class="heart" data-msg="❤️ jangan banyak banyak minum kopi.">❤️</div>

<div class="heart" data-msg="❤️ jangan banyak-banyak makan indomie yaaa papii.">❤️</div>

<div class="heart" data-msg="🎂 Happy Birthday Papi ❤️">❤️</div>

</div>

<div id="messageBox">

Klik semua hati kezia untuk papi ❤️

</div>

<button id="cakeBtn" style="display:none">

🎂 One Last Surprise

</button>

</div>

`,()=>{

startTree();

});

}

function startTree(){

const hearts=document.querySelectorAll(".heart");

const box=document.getElementById("messageBox");

const cake=document.getElementById("cakeBtn");

let opened=0;

hearts.forEach((heart)=>{

heart.onclick=function(){

if(this.classList.contains("done")) return;

this.classList.add("done");

this.style.transform="scale(1.3)";

this.style.color="gold";

box.innerHTML=this.dataset.msg;

opened++;

if(opened===hearts.length){

cake.style.display="inline-block";

}

}

});

    cake.onclick = function(){

    showCake();

}



}


function showCake(){

fade(`

<div class="cakePage">

<h1>🎉 Happy Birthday Papi 🎉</h1>

<p>Make a wish first ❤️</p>

<div class="cake">

    <div class="candles">

        <div class="candle"></div>
        <div class="candle"></div>
        <div class="candle"></div>

    </div>

    <div class="cake-top"></div>

    <div class="cake-body"></div>

</div>

<button id="blowBtn">
💨 Blow The Candle
</button>

<div id="countdown"></div>

<div id="birthdayText"></div>

</div>

`,()=>{

document.getElementById("blowBtn").onclick=startCountdown;

});

}
function startCountdown(){

    const countdown = document.getElementById("countdown");
    const text = document.getElementById("birthdayText");
    const blowBtn = document.getElementById("blowBtn");

    let number = 3;

    blowBtn.style.display = "none";

    countdown.innerHTML = number;

    const timer = setInterval(function(){

        number--;

        if(number > 0){

            countdown.innerHTML = number;

        }else{

            clearInterval(timer);

            countdown.innerHTML = "💨";

            // Matikan semua lilin
            document.querySelectorAll(".candle").forEach(candle=>{
                candle.classList.add("off");
            });

            // Mainkan lagu
          birthdayAudio.currentTime = 0;
birthdayAudio.play();
            // Confetti
            launchConfetti();

            // Ucapan
            setTimeout(function(){

    countdown.innerHTML = "";

    text.innerHTML = `

        <h1>🎉 Happy Birthday Papa ❤️</h1>

        <p>
        Semoga Papa selalu sehat,
        panjang umur,
        bahagia selalu,
        dan berkat Tuhan mengalir dan hikmat semanggat pelayananya papi.
        <br><br>
        I Love You Forever ❤️
        </p>

    `;

    // Setelah 4 detik pindah ke halaman terakhir
    setTimeout(function(){

        showEnding();

    },4000);

},1500);
        }

    },1000);

}
function launchConfetti(){

    for(let i=0;i<120;i++){

        const conf=document.createElement("div");

        conf.className="confetti";

        conf.innerHTML=["🎉","🎊","✨","💖"][Math.floor(Math.random()*4)];

        conf.style.left=Math.random()*100+"vw";

        conf.style.animationDelay=Math.random()*2+"s";

        document.body.appendChild(conf);

        setTimeout(()=>{

            conf.remove();

        },5000);

    }

}
function showEnding(){

    fade(`

    <div class="endingPage">

        <img src="images/foto bareng.jpeg" class="endingPhoto">

        <div class="endingText">

            <h1>❤️ Happy Birthday Papa ❤️</h1>

            <p id="typingText"></p>

        </div>

    </div>

    `,()=>{

        if (birthdayAudio) {
    birthdayAudio.pause();
    birthdayAudio.currentTime = 0;
}
        setTimeout(()=>{

            endingAudio.currentTime = 0;

            endingAudio.play().catch(err=>console.log(err));

        },300);

        typeText();

    });

}

function typeText(){

    const text = `

ini kitaa masih inggat tidak foto ini papi.

Thank you untu kerja kerasnya papi enggak bisa berkata kata dehh jadinya.

Terima kasih sudah selalu percaya untuk yang kezia lakukan.

maafin kezia ya kalo selama ini membuat khawatir papi tapi percayalah Tuhan ada bersama dan menyertai kita.

ke berdoa buat keluarga kita buat semua tujuan dan kehendaknya Tuhan biar ada dan jadi sesuai dengan kehendaknya.

kezia percaya disetiap pelayanan da dan tangan papi di umur kali ini Tuhan kasih hikmat dan penegrtian,
memberikan kesehatan,
kebahagiaan,
dan umur yang panjang sampe kezia sukses dan kita bisa jalan jalan bareng.

Happy Birthday Papa ❤️

I Love You wellll ❤️

`;

    let i = 0;

    const target = document.getElementById("typingText");

    const typing = setInterval(function(){

        target.innerHTML += text.charAt(i);

        i++;

        if(i >= text.length){

            clearInterval(typing);

        }

    },40);

}