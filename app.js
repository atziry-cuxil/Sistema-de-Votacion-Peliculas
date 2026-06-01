let contenedorPadre = document.querySelector('.padre')
let agregarPelicula = document.querySelector('#agregarPelicula')
let nombrePelicula = document.querySelector('#NombrePelicula')
let controlVotaciones = document.querySelectorAll('.votos')
let botonesEliminar = document.querySelectorAll('.botones-eliminar')
let contador = 0;


agregarPelicula.addEventListener('click', (event) => {

    if (nombrePelicula.value.length != 0) {
        contador++
        let div = document.createElement('div')
        div.classList.add('card')

        let p = document.createElement('p')
        p.innerText = nombrePelicula.value
        p.classList.add('Pelicula')

        let votosTotales = document.createElement('p')
        votosTotales.classList.add('resultado')

        let voto = document.createElement('button')
        voto.classList.add('votos')
        voto.textContent = 'Votar'

        let eliminar = document.createElement('button')
        eliminar.classList.add('botones-eliminar')
        eliminar.textContent = 'Eliminar'

        div.appendChild(p)
        div.appendChild(votosTotales)
        div.appendChild(voto)
        div.appendChild(eliminar)

        contenedorPadre.append(div)
        nombrePelicula.value = ''
    }

})

for (let i = 0; i < controlVotaciones.length; i++) {
    controlVotaciones[i].addEventListener('click', (event) => {

    })
    botonesEliminar[i].addEventListener('click', (event) => {

    })
}











