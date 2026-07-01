const tombol = document.getElementById("startBtn");
const nama = document.getElementById("nama");
const ucapan = document.getElementById("ucapan");
const music = document.getElementById("music");

// =====================
// GANTI NAMA DI SINI
// =====================
const penerima = "Juwita Fahmawati Usu ❤️";

// =====================
// UCAPAN
// =====================
const pesan = "Semoga hari ini penuh kebahagiaan, kesehatan, dan semua harapanmu tercapai ❤️";

// =====================
// DATA FOTO (6 FOTO)
// =====================
const photos = [
    "foto1.jpeg",
    "foto2.jpeg",
    "foto3.jpeg",
    "foto4.jpeg",
    "foto5.jpeg",
    "foto6.jpeg"
];
const captions = [
    "Momen pertama ❤️",
    "Selalu tersenyum 😊",
    "Hari yang indah 🌸",
    "Kenangan kita 💖",
    "Bahagia selalu 😘",
    "Selamat ulang tahun 🎂"
];

// =====================
// EVENT KLIK
// =====================
tombol.addEventListener("click", () => {
    tombol.classList.add("hide");
    music.play();
    ketikNama();
    confetti();
});

// =====================
// EFEK KETIK NAMA
// =====================
function ketikNama(){
    let i = 0;

    const typing = setInterval(()=>{
        nama.innerHTML = penerima.substring(0, i);
        i++;

        if(i > penerima.length){
            clearInterval(typing);
            tampilkanUcapan();
        }
    }, 120);
}
function loveFall(){
    const love = document.createElement("div");
    love.innerHTML = "💖";

    love.style.position = "fixed";
    love.style.top = "-10px";
    love.style.left = Math.random()*100 + "vw";
    love.style.fontSize = (Math.random()*20 + 20) + "px";
    love.style.animation = "fall 4s linear";

    document.body.appendChild(love);

    setTimeout(()=>{
        love.remove();
    },4000);
}

// jalan terus tiap 500ms
setInterval(loveFall, 500);

// =====================
// EFEK KETIK UCAPAN
// =====================
function tampilkanUcapan(){
    let i = 0;
    ucapan.innerHTML = "";
    ucapan.classList.add("show");

    const typing = setInterval(()=>{
        ucapan.innerHTML += pesan.charAt(i);
        i++;

        if(i >= pesan.length){
            clearInterval(typing);
            mulaiSlideshow(); // 🔥 mulai foto
        }
    }, 50);
}

// =====================
// SLIDESHOW FOTO
// =====================
function mulaiSlideshow(){
    const container = document.getElementById("slideshow");

    photos.forEach((src, index)=>{
        const img = document.createElement("img");
        img.src = src;

        if(index === 0){
            img.classList.add("active");
        }

        container.appendChild(img);
    });

    let index = 0;
    const images = container.querySelectorAll("img");

setInterval(()=>{
    images[index].classList.remove("active");

    index = (index + 1) % images.length;

    images[index].classList.add("active");
}, 6000); // 🔥 samakan dengan durasi animasi
}

// =====================
// CONFETTI
// =====================
function confetti(){
    const colors = ["#ff4e95","#ffd166","#06d6a0","#118ab2","#ffffff"];

    for(let i=0;i<80;i++){
        let div = document.createElement("div");

        div.style.position = "fixed";
        div.style.width = "8px";
        div.style.height = "8px";
        div.style.background = colors[Math.floor(Math.random()*colors.length)];
        div.style.top = "-10px";
        div.style.left = Math.random()*100 + "vw";
        div.style.opacity = Math.random();
        div.style.transform = "rotate("+Math.random()*360+"deg)";
        div.style.transition = "top 3s linear";

        document.body.appendChild(div);

        setTimeout(()=>{
            div.style.top = "100vh";
        },10);

        setTimeout(()=>{
            div.remove();
        },3000);
    }
}