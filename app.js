let contenedorPadre = document.querySelector('.padre')
let agregarPelicula = document.querySelector('#agregarPelicula')
let nombrePelicula = document.querySelector('#NombrePelicula')
let lider = document.querySelector('#peliculaLider')
let noHayPeliculas = document.querySelector('#NoHayPeliculas')
let contador = -1;
let peliculas = [];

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
        voto.addEventListener('click', (event) => {
            let id = div.id
            let temporal2 = peliculas.find(objeto => objeto.id == id)
            let indice2 = peliculas.findIndex(objeto => objeto.id == temporal2.id && objeto.votos == temporal2.votos &&
                objeto.pelicula == temporal2.pelicula)
            peliculas[indice2].votos = peliculas[indice2].votos + 1
            votosTotales.textContent = "Votos: " + peliculas[indice2].votos
            validarLider()
        })

        let eliminar = document.createElement('button')
        eliminar.classList.add('botones-eliminar')
        eliminar.setAttribute('id', contador)
        eliminar.textContent = 'Eliminar'
        eliminar.addEventListener('click', (event) => {
            let Id = div.id
            let temporal = peliculas.find(objeto => objeto.id == Id)
            let indice = peliculas.findIndex(objeto => objeto.id == temporal.id && objeto.votos == temporal.votos &&
                objeto.pelicula == temporal.pelicula)
            div.remove()
            peliculas.splice(indice, 1)
            validarLider()
            validarContenido(peliculas)
        })

        validarContenido(peliculas)

        div.appendChild(p)
        div.appendChild(votosTotales)
        div.appendChild(voto)
        div.appendChild(eliminar)
        contenedorPadre.appendChild(div)
        nombrePelicula.value = ''
        console.log(peliculas)
    }
})

function validarContenido(peliculas) {
    if (peliculas.length == 0) {
        return noHayPeliculas.textContent = 'NO hay peliculas'
    }
    return noHayPeliculas.textContent = ''
}

function validarLider() {
    let votoss = [...peliculas]
    votoss.sort((a, b) => b.votos - a.votos)
    if (peliculas.length == 0 || peliculas.every(objeto => objeto.votos == 0)) {
        return lider.textContent = 'Pelicula Lider: Ninguna'
    } else {
        return lider.textContent = "Pelicula Lider: " + votoss[0].pelicula
    }
}