const { createElement } = require("react");

let contenedorPadre = document.querySelector('.padre')
let agregarPelicula = document.querySelector('#agregarPelicula')
let nombrePelicula = document.querySelector('#NombrePelicula')
let controlVotaciones = document.querySelectorAll('.votos')
let botonesEliminar = ducument.querySelectorAll('.botones-eliminar')
let contador = 0;


agregarPelicula.addEventListener('click' , (event) => {
    contador++

    let div = createElement('div')
    div.createAtribut('id', contador)

    let p = createElement('p')
    p.textContent = nombrePelicula
    p.createAtribut('id', contador + 'p')

    let votosTotales = createElement('p')
    p.createAtribut('id', contador + 'parrafo')
    let contadorVotos = 0;

    let voto = createElement('button')
    voto.createAtribut('class', 'votos')
    //voto.classList('votos')
    voto.createAtribut('id', contador + 'voto')

    let eliminar = createElement('button')
    eliminar.createAtribut('class', 'botones-eliminar' )
    eliminar.createAtribut('id', contador + 'eliminar')

    div.append(p)
    div.append(votosTotales)
    div.append(voto)
    div.append(eliminar)

    contenedorPadre.appendChild(div)
})
for (let i = 0; i < controlVotaciones.length; i++){
    controlVotaciones[i].addEventListener('click', (event) => {
        
    })
    botonesEliminar[i].addEventListener('click', (event) => {

    })
}











