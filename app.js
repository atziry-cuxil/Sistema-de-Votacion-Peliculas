let contenedorPadre = document.querySelector('.padre')
let agregarPelicula = document.querySelector('#agregarPelicula')
let nombrePelicula = document.querySelector('#NombrePelicula')
let lider = document.querySelector('#peliculaLider')
let contador = -1;
let temporalDiv = [];

agregarPelicula.addEventListener('click', (event) => {

    if (nombrePelicula.value.length != 0) {
        contador++
        let div = document.createElement('div')
        div.classList.add(contador)
        div.classList.add('card')

        let p = document.createElement('p')
        p.innerText = nombrePelicula.value
        p.classList.add('Pelicula')

        let votosTotales = document.createElement('p')
        votosTotales.innerText = 'Votos: ' + 0
        votosTotales.classList.add('resultado')

        let voto = document.createElement('button')
        votosTotales.classList.add(contador)
        voto.classList.add('votos')
        voto.textContent = 'Votar'

        let eliminar = document.createElement('button')
        eliminar.classList.add('botones-eliminar')
        eliminar.classList.add(contador)
        eliminar.textContent = 'Eliminar'

        div.appendChild(p)
        div.appendChild(votosTotales)
        div.appendChild(voto)
        div.appendChild(eliminar)

        temporalDiv.push(div)
        contenedorPadre.appendChild(div)
        nombrePelicula.value = ''
        validacionEliminar(contador, temporalDiv)
        votaciones()
    }
})

let validacionEliminar = (contador, temporalDiv) => {
    let eliminacion = document.querySelectorAll('.botones-eliminar')
    for (let i = 0; i <= contador; i++) {
        if (eliminacion[i] != undefined) {
            eliminacion[i].addEventListener('click', (event) => {
                let temporal = event.target.classList
                temporalDiv[i].remove()
            })
        }
    }
}

let buscarLider = [];
let contadores = [];
let votaciones = () => {
    let parrafo = document.querySelectorAll('.resultado')
    let votaciones = document.querySelectorAll('.votos')
    let votar = 0
    for (let i = 0; i < votaciones.length; i++) {
        votaciones[i].addEventListener('click', (event) => {
            votar++
            parrafo[i].innerText = 'Votaciones: ' + votar
            // if (!buscarLider.includes(i)) {
            //     votar++
            //     buscarLider.push(i)
            //     contadores.push(votar)
            //     parrafo[i].innerText = 'Votaciones: ' + contadores[i]
            // } else {
            //     votar++
            //     contadores[i] = contadores[i] + votar
            //     parrafo[i].innerText = 'Votaciones: ' + contadores[i]
            // }
        })
        votar = 0;
    }
    votar = 0;
}

// let lider = (contadores) => {
//     contadores.sort((a, b) =>  a - b)
//     let lider = contadores[0]
//     return console.log(lider)
// }
