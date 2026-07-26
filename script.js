// ===========================
// Переключение изображений
// ===========================

const mainImage = document.getElementById("mainImage");
const thumbs = document.querySelectorAll(".thumb");

thumbs.forEach(img => {

    img.addEventListener("click", () => {

        thumbs.forEach(i => i.classList.remove("active"));

        img.classList.add("active");

        mainImage.style.opacity = "0";

        setTimeout(() => {

            mainImage.src = img.src;

            mainImage.style.opacity = "1";

        },200);

    });

});

// ===========================
// Таймер
// ===========================

let minutes = 15;
let seconds = 0;

const timer = document.getElementById("countdown");

const countdown = setInterval(() => {

    if(minutes === 0 && seconds === 0){

        clearInterval(countdown);

        timer.textContent = "Акция завершена";

        return;

    }

    if(seconds === 0){

        minutes--;
        seconds = 59;

    }else{

        seconds--;

    }

    const mm = String(minutes).padStart(2,"0");
    const ss = String(seconds).padStart(2,"0");

    timer.textContent = `${mm}:${ss}`;

},1000);

// ===========================
// Кнопка Купить
// ===========================

const overlay = document.getElementById("overlay");

document.getElementById("buyButton").addEventListener("click",()=>{

    overlay.classList.add("show");

    createConfetti();

});

// ===========================
// Закрытие по клику вне окна
// ===========================

overlay.addEventListener("click",(e)=>{

    if(e.target===overlay){

        overlay.classList.remove("show");

        document.querySelectorAll(".confetti").forEach(el=>el.remove());

    }

});

// ===========================
// Конфетти
// ===========================

function createConfetti(){

    document.querySelectorAll(".confetti").forEach(el=>el.remove());

    const colors = [

        "#3b82f6",
        "#8b5cf6",
        "#06b6d4",
        "#22c55e",
        "#facc15",
        "#ef4444",
        "#ffffff"

    ];

    for(let i=0;i<120;i++){

        const piece = document.createElement("div");

        piece.className="confetti";

        piece.style.left=Math.random()*100+"vw";

        piece.style.top="-20px";

        piece.style.width=(6+Math.random()*8)+"px";

        piece.style.height=(8+Math.random()*10)+"px";

        piece.style.position="fixed";

        piece.style.borderRadius="2px";

        piece.style.pointerEvents="none";

        piece.style.zIndex="9999";

        piece.style.background=
            colors[Math.floor(Math.random()*colors.length)];

        piece.style.opacity=.9;

        const duration=3+Math.random()*2;

        piece.animate(

            [

                {
                    transform:
                    `translateY(0px) rotate(0deg)`
                },

                {
                    transform:
                    `translateY(${window.innerHeight+100}px)
                     translateX(${(Math.random()-0.5)*250}px)
                     rotate(${720+Math.random()*720}deg)`
                }

            ],

            {

                duration:duration*1000,

                easing:"ease-out"

            }

        );

        document.body.appendChild(piece);

        setTimeout(()=>{

            piece.remove();

        },duration*1000);

    }

}

// ===========================
// Плавное появление при скролле
// ===========================

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";

            entry.target.style.transform="translateY(0)";

        }

    });

},{
    threshold:.2
});

document.querySelectorAll(".card,.review,.priceBlock").forEach(el=>{

    el.style.opacity="0";
    el.style.transform="translateY(40px)";
    el.style.transition=".6s";

    observer.observe(el);

});

// ===========================
// Кнопка "Смотреть"
// ===========================

document.querySelector(".primary").addEventListener("click",()=>{

    document.getElementById("buy").scrollIntoView({

        behavior:"smooth"

    });

});

// ===========================
// Кнопка "Характеристики"
// ===========================

document.querySelector(".secondary").addEventListener("click",()=>{

    document.getElementById("features").scrollIntoView({

        behavior:"smooth"

    });

});