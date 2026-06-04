let contenedorPadre = document.querySelector('.padre')
let agregarPelicula = document.querySelector('#agregarPelicula')
let nombrePelicula = document.querySelector('#NombrePelicula')
let lider = document.querySelector('#peliculaLider')
let contador = -1;
let peliculas = [];
let votoss = [];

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
            // peliculas.map(element => element.id == event.target.id ? element.votos + 1 : element)
            // let peli = peliculas.findIndex(event)
            // console.log(peli)
            // votosTotales.textContent = "Votos: " + peliculas.votos
            // votoss = [...peliculas]
            // votoss.sort((a, b) => b.votos - a.votos)
            // lider.textContent = "Pelicula Lider: " + votoss[0].pelicula

            let id = event.target.id
            console.log(id)
            console.log(peliculas[id])
            peliculas[id].votos = peliculas[id].votos + 1
            votosTotales.textContent = "Votos: " + peliculas[id].votos
            votoss = [...peliculas]
            votoss.sort((a, b) => b.votos - a.votos)
            lider.textContent = "Pelicula Lider: " + votoss[0].pelicula
        })

        let eliminar = document.createElement('button')
        eliminar.classList.add('botones-eliminar')
        eliminar.setAttribute('id', contador)
        eliminar.textContent = 'Eliminar'
        eliminar.addEventListener('click', (event) => {
            peliculas = peliculas.filter(item => item.id !== div.id)
            // let idDiv = div.id
            // console.log(idDiv)
            // let buscar = peliculas.findIndex(idDiv).id
            // peliculas.splice(buscar, 1)
            // console.log(buscar)
            div.remove()
            //console.log
        })
        div.appendChild(p)
        div.appendChild(votosTotales)
        div.appendChild(voto)
        div.appendChild(eliminar)
        contenedorPadre.appendChild(div)
        nombrePelicula.value = ''
        console.log(peliculas)


    }
})

//Elegir al ganador despues de borrar
//Eliminar enternamente el objeto correspondiente
//mensajes de estado el la lista (no hay peliculas), ninguno.
//Mostrar mensaje si borra todas las peliculas

