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
    document.getElementById("p0").innerHTML = "Meu nome é Gilberto Lustosa de Melo, tenho 17 anos e atualmente curso a terceira série do Ensino Médio no Instituto Maria Auxiliadora. Nasci e cresci em Porto Velho, Rondônia, localizada na região Norte do Brasil, onde desenvolvi grande interesse pela área de tecnologia e inovação. Iniciei meus estudos em programação no ano de 2024, tendo meu primeiro contato com o universo da tecnologia por meio da linguagem Python. Nesse período, desenvolvi pequenos projetos, como sistemas simples de cadastro utilizando arrays e calculadoras básicas, o que contribuiu significativamente para o desenvolvimento do meu raciocínio lógico e da minha base em programação."
    document.getElementById("p2").innerHTML = "No início de 2025, ampliei meus conhecimentos ao aprender HTML, CSS e JavaScript, passando a desenvolver páginas web simples. Entre os projetos realizados, destaco a criação de um jornal escolar estático e um site de cadastro para um sarau literário, no qual integrei a aplicação a um banco de dados Firebase, adquirindo experiência prática com armazenamento e manipulação de dados. Atualmente, estou direcionando meus estudos para Java com foco em Back-end, buscando me aprofundar na criação de APIs, integração com bancos de dados e no aperfeiçoamento da construção de interfaces front-end, visando uma formação mais completa como desenvolvedor. Além das linguagens de programação e de marcação, possuo conhecimentos em Git e GitHub para versionamento de código, utilizo o Figma para a idealização e prototipação de interfaces, e faço uso do Visual Studio Code como IDE."
    document.getElementById("p3").innerHTML = "Tenho como objetivo ingressar no curso de Engenharia de Software na Universidade Federal do Ceará (UFC), campus de Quixadá, buscando uma formação sólida e aprofundada na área de desenvolvimento de software. No aspecto pessoal, considero-me uma pessoa calma, organizada e cooperativa, com facilidade para trabalhar em equipe, sempre disposto a aprender, compartilhar conhecimento e contribuir de forma positiva em ambientes colaborativos."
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
    document.getElementById("p0").innerHTML = "My name is Gilberto Lustosa de Melo, I am 17 years old, and I am currently in the third year of high school at Instituto Maria Auxiliadora. I was born and raised in Porto Velho, Rondônia, located in the northern region of Brazil, where I developed a strong interest in technology and innovation. I began studying programming in 2024, having my first contact with the world of technology through the Python programming language. During this period, I developed small projects such as simple registration systems using arrays and basic calculators, which significantly contributed to the development of my logical reasoning and programming foundations."
    document.getElementById("p2").innerHTML = "At the beginning of 2025, I expanded my knowledge by learning HTML, CSS, and JavaScript, which allowed me to develop simple web pages. Among the projects I completed, I highlight the creation of a static school newspaper and a registration website for a literary soiree, in which I integrated the application with a Firebase database, gaining practical experience in data storage and manipulation. Currently, I am focusing my studies on Java for Back-end development, seeking to deepen my knowledge in API development, database integration, and the improvement of front-end construction, aiming to become a more well-rounded developer. In addition to programming and markup languages, I have experience with Git and GitHub for version control, use Figma for interface design and prototyping, and work with Visual Studio Code as my IDE."
    document.getElementById("p3").innerHTML = "My goal is to pursue a degree in Software Engineering at the Federal University of Ceará (UFC), Quixadá campus, aiming to acquire a solid and in-depth education in the field of software development. On a personal level, I consider myself a calm, organized, and cooperative person, with the ability to work effectively in teams, always willing to learn, share knowledge, and contribute positively in collaborative environments."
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

document
  .querySelectorAll('.hidden, .hiddenLE, .hiddenRD')
  .forEach((el) => observer.observe(el));

  var about = document.querySelector('#sobre_sarau')

  if (about) {
    about.addEventListener('click', function () {
      popup.style.display = 'flex';
    });
  }
// Elementos do popup
  var popup = document.getElementById('popup');
  var mensagem = document.getElementById('mensagem');
  var loading = document.getElementById('loading');
  var fecharPopup = document.getElementById('fecharPopup');
  const img = document.querySelector("#correto")

  // Fecha o popup pelo botão X
  if (fecharPopup) {
    fecharPopup.addEventListener('click', function () {
      popup.style.display = 'none';
    });
  }
