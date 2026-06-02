let contenedorPadre = document.querySelector('.padre')
let agregarPelicula = document.querySelector('#agregarPelicula')
let nombrePelicula = document.querySelector('#NombrePelicula')
let lider = document.querySelector('#peliculaLider')
let contador = -1;
let peliculas = [];
let votos = [];

agregarPelicula.addEventListener('click', (event) => {

    if (nombrePelicula.value.length != 0) {
        contador++
        let div = document.createElement('div')
        div.setAttribute('id', contador)
        div.classList.add('card')

        let p = document.createElement('p')
        p.innerText = nombrePelicula.value
        p.classList.add('Pelicula')

        let votosTotales = document.createElement('p')
        votosTotales.innerText = 'Votos: ' + 0
        votosTotales.classList.add('resultado')
        peliculas.push({ id: div.id, votos: 0, pelicula: p.textContent })

        let voto = document.createElement('button')
        voto.setAttribute('id', contador)
        voto.classList.add('votos')
        voto.textContent = 'Votar'

        let eliminar = document.createElement('button')
        eliminar.classList.add('botones-eliminar')
        eliminar.setAttribute('id', contador)
        eliminar.textContent = 'Eliminar'

        div.appendChild(p)
        div.appendChild(votosTotales)
        div.appendChild(voto)
        div.appendChild(eliminar)
        contenedorPadre.appendChild(div)
        nombrePelicula.value = ''
        eliminar.addEventListener('click', (event) => {
            div.remove()
        })
        voto.addEventListener('click', (event) => {
            let id = event.target.id
            peliculas[id].votos = peliculas[id].votos + 1
            votosTotales.textContent = "Votos: " + peliculas[id].votos
            votos = [...peliculas]
            votos.sort((a,b) => b.votos - a.votos)
            lider.textContent = votos[0].pelicula
        })
    }
})

