window.onload = function(){
    const botao = document.getElementById("modo_escuro")
    botao = false
    console.log("tudo certo")
    document.body.style.setProperty('--tamanho', tamanho[1])
    console.log(tamanho[1])
}
const Dark_color = ['#00023D', '#313492', '#9A9DE7', '#fff']
const white_color = ['#f5feff', '#9cdfe9', '#ab7eff', '#000']
const tamanho = ['17ch', '22ch']

document.body.style.setProperty('--primeira', Dark_color[0])
document.body.style.setProperty('--segunda', Dark_color[1])
document.body.style.setProperty('--terceira', Dark_color[2])
document.body.style.setProperty('--quarta', Dark_color[3])
document.body.style.setProperty('--tamanho', tamanho[0])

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
function lingua_port(){
    document.getElementById("navbar_contato").innerHTML = "Contato"
    document.getElementById("n1").innerHTML = "Projetos"
    document.getElementById("navbar_habilidades").innerHTML = "Habilidades"
    document.getElementById("n2").innerHTML = "Sobre"
    document.getElementById("n3").innerHTML = "Inicio"
    document.getElementById("lingua").style.display = "none"
    document.getElementById("navbar_lingua").style.display = "flex"
    document.getElementById("navbar_lingua").innerHTML = "Portugues"
    document.getElementById("t1").innerHTML = "Ola mundo, sou"
    document.getElementById("t2").innerHTML = "Desenvolvedor Full-stack"
    document.getElementById("m1").innerHTML = "Linguagens Dominadas"
    document.getElementById("m2").innerHTML = "Projetos Reais"
    document.getElementById("Sob_mim").innerHTML = "Sobre Mim"
    document.getElementById("m3").innerHTML = "Habilidades"
    document.getElementById("text_projetos").innerHTML = "Projetos"
    document.getElementsByClassName("sobre_card")[0].innerHTML = "Sobre"
    document.getElementsByClassName("Assese_card")[0].innerHTML = "Acesse"
    document.getElementsByClassName("sobre_card")[1].innerHTML = "Sobre"
    document.getElementsByClassName("Assese_card")[1].innerHTML = "Acesse"
    document.getElementsByClassName("sobre_card")[2].innerHTML = "Sobre"
    document.getElementsByClassName("Assese_card")[2].innerHTML = "Acesse"
    document.getElementsByClassName("sobre_card")[3].innerHTML = "Sobre"
    document.getElementsByClassName("Assese_card")[3].innerHTML = "Acesse"
    document.getElementsByClassName("sobre_card")[4].innerHTML = "Sobre"
    document.getElementsByClassName("Assese_card")[4].innerHTML = "Acesse"
    document.getElementsByClassName("sobre_card")[5].innerHTML = "Sobre"
    document.getElementsByClassName("Assese_card")[5].innerHTML = "Acesse"
    document.getElementById("sub_msg").innerHTML = "Enviar"
    document.getElementById("m4").innerHTML = "Contato"
    document.getElementById("card_mensagem").innerHTML = "Mensagem"
    document.getElementById("nome_cont").setAttribute('placeholder', "Nome:")
    document.getElementById("assunto_cont").setAttribute('placeholder', "Assunto:")
    document.getElementById("enviar_cont").setAttribute('placeholder', "Enviar")
    document.body.style.setProperty('--tamanho', tamanho[1])
}
function lingua_ing(){
    document.getElementById("lingua").style.display = "none"
    document.getElementById("navbar_lingua").style.display = "flex"
    document.getElementById("navbar_lingua").innerHTML = "English"
    document.getElementById("navbar_contato").innerHTML = "Contact"
    document.getElementById("n1").innerHTML = "Projects"
    document.getElementById("navbar_habilidades").innerHTML = "Skills"
    document.getElementById("n2").innerHTML = "About"
    document.getElementById("n3").innerHTML = "Home"
    document.getElementById("t1").innerHTML = "Hello world, I am"
    document.getElementById("t2").innerHTML = "Full-stack Developer"
    document.getElementById("m1").innerHTML = "Mastered Languages"
    document.getElementById("m2").innerHTML = "Real Projects"
    document.getElementById("Sob_mim").innerHTML = "About Me"
    document.getElementById("m3").innerHTML = "Skills"
    document.getElementById("text_projetos").innerHTML = "Projects"
    document.getElementsByClassName("sobre_card")[0].innerHTML = "About"
    document.getElementsByClassName("Assese_card")[0].innerHTML = "Access"
    document.getElementsByClassName("sobre_card")[1].innerHTML = "About"
    document.getElementsByClassName("Assese_card")[1].innerHTML = "Access"
    document.getElementsByClassName("sobre_card")[2].innerHTML = "About"
    document.getElementsByClassName("Assese_card")[2].innerHTML = "Access"
    document.getElementsByClassName("sobre_card")[3].innerHTML = "About"
    document.getElementsByClassName("Assese_card")[3].innerHTML = "Access"
    document.getElementsByClassName("sobre_card")[4].innerHTML = "About"
    document.getElementsByClassName("Assese_card")[4].innerHTML = "Access"
    document.getElementsByClassName("sobre_card")[5].innerHTML = "About"
    document.getElementsByClassName("Assese_card")[5].innerHTML = "Access"
    document.getElementById("sub_msg").innerHTML = "Submit"
    document.getElementById("m4").innerHTML = "Contact"
    document.getElementById("nome_cont").setAttribute('placeholder', "Name:")
    document.getElementById("assunto_cont").setAttribute('placeholder', "Topic:")
    document.getElementById("card_mensagem").innerHTML = "Message"
    document.body.style.setProperty('--tamanho', tamanho[0])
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

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    } else {
      entry.target.classList.remove('show');
    }
  });
});

// Observa TODOS os elementos animáveis
document
  .querySelectorAll('.hidden, .hiddenLE, .hiddenRD')
  .forEach((el) => observer.observe(el));
