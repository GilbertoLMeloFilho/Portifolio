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
        top: 1800,
        left: 0,
        behavior: "smooth"
    })
}
// 1. Selecione o elemento
const elemento = document.querySelector('#container_Sobmim');

// 2. Obtenha as informações de posição
const retangulo = elemento.getBoundingClientRect();

// 3. Resultado
console.log('Distância do topo (Y):', retangulo.top);
console.log('Distância da esquerda (X):', retangulo.left);
console.log('Largura:', retangulo.width);
console.log('Altura:', retangulo.height);
