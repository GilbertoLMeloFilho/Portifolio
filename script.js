window.onload = function(){
    const botao = document.getElementById("modo_escuro")
    botao = false
    console.log("tudo certo")
}
const Dark_color = ['#00023D', '#313492', '#9A9DE7', '#fff']
const white_color = ['#f5feff', '#9cdfe9', '#ab7eff', '#000']
document.getElementById("modo_escuro").addEventListener('click', function(){
    if(this.checked){
        document.body.style.setProperty('--primeira', white_color[0])
        document.body.style.setProperty('--segunda', white_color[1])
        document.body.style.setProperty('--terceira', white_color[2])
        document.body.style.setProperty('--quarta', white_color[3])
    }
    else{
        document.body.style.setProperty('--primeira', Dark_color[0])
        document.body.style.setProperty('--segunda', Dark_color[1])
        document.body.style.setProperty('--terceira', Dark_color[2])
        document.body.style.setProperty('--quarta', Dark_color[3])
    }
})
function escolher_lingua(){
    document.getElementById("lingua").style.display = "grid"
    document.getElementById("navbar_lingua").style.display = "none"
}
var lingua = "portugues"
function lingua_port(){
    document.getElementById("lingua").style.display = "none"
    document.getElementById("navbar_lingua").style.display = "flex"
    document.getElementById("navbar_lingua").innerHTML = "Portugues"
    var lingua = "portugues"
    console.log(lingua)
}
function lingua_ing(){
    document.getElementById("lingua").style.display = "none"
    document.getElementById("navbar_lingua").style.display = "flex"
    document.getElementById("navbar_lingua").innerHTML = "Ingles"
    var lingua = "ingles"
    console.log(lingua)
}

function IrHome(){
    scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth"
    })
}
function IrSobre(){
    scrollTo({
        top: 900,
        left: 0,
        behavior: "smooth"
    })
}
function IrHabilidades(){
    scrollTo({
        top: 1700,
        left: 0,
        behavior: "smooth"
    })
}
function IrProjetos(){
    scrollTo({
        top: 2500,
        left: 0,
        behavior: "smooth"
    })
}
function IrContato(){
    scrollTo({
        top: 3350,
        left: 0,
        behavior: "smooth"
    })
}

const track = document.getElementById('carrossel');
const cards = document.querySelectorAll('.card_proj');
const container = document.getElementById('projetos');

let currentIndex = 3;

const gap = 46;
const cardWidth = 362;

function getOffset(index) {
    return (
        index * (cardWidth + gap ) + 1000 -
        (container.offsetWidth / 2 - cardWidth / 2)
    );
}

function updateCarousel(animate = true) {
    track.style.transition = animate
        ? 'transform 0.5s ease-in-out'
        : 'none';

    const offset = getOffset(currentIndex);
    track.style.transform = `translateX(-${offset}px)`;

    cards.forEach((card, i) => {
        card.classList.toggle('active', i === currentIndex);
    });
}

function moveNext() {
    if (currentIndex === cards.length - 1) {
        // vai instantâneo pro primeiro
        currentIndex = 0;
        updateCarousel(false);

        // força repaint
        track.offsetHeight;

        updateCarousel(true);
    } else {
        currentIndex++;
        updateCarousel();
    }
}

function movePrev() {
    if (currentIndex === 0) {
        currentIndex = cards.length - 1;
        updateCarousel(false);
        track.offsetHeight;
        updateCarousel(true);
    } else {
        currentIndex--;
        updateCarousel();
    }
}

// autoplay
let autoPlay = setInterval(moveNext, 3000);

container.addEventListener('mouseenter', () => {
    clearInterval(autoPlay);
});

container.addEventListener('mouseleave', () => {
    autoPlay = setInterval(moveNext, 3000);
});

updateCarousel(false);

function mostarcontato(){
    document.getElementById("mensagem").style.display = "block"
    document.getElementById("redes_sociais").style.display = "none"
}
function voltarcontato(){
    document.getElementById("mensagem").style.display = "none"
    document.getElementById("redes_sociais").style.display = "block"
}