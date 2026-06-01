let contenedorPadre = document.querySelector('.padre')
let agregarPelicula = document.querySelector('#agregarPelicula')
let nombrePelicula = document.querySelector('#NombrePelicula')
let lider = document.querySelector('#peliculaLider')
let contador = -1;
let temporalDiv = [];


agregarPelicula.addEventListener('click', (event) => {
    //dibujarDiv()
    if (nombrePelicula.value.length != 0) {
        contador++
        let div = document.createElement('div')
        div.classList.add(contador)
        div.classList.add('card')

        let p = document.createElement('p')
        p.innerText = nombrePelicula.value
        p.classList.add('Pelicula')

        let votosTotales = document.createElement('p')
        votosTotales.innerText = 'Votos de la pelicula: 0 '
        votosTotales.classList.add('resultado')

        let voto = document.createElement('button')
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
        console.log(temporalDiv)
        contenedorPadre.appendChild(div)
        //dibujar(contenedorPadre.append(div))
        nombrePelicula.value = ''
        validacion(contador, temporalDiv)
    }
})


let validacion = (contador, temporalDiv) => {
    let votos = document.querySelectorAll('.votos')
    let eliminacion = document.querySelectorAll('.botones-eliminar')

    for (let i = 0; i <= contador; i++) {
        // if (votos[i] != undefined) {
        //     votos[i].addEventListener('click', (event) => {
        //         console.log(voto[i])
        //     })
        // }
        if (eliminacion[i] != undefined) {
            eliminacion[i].addEventListener('click', (event) => {
                let temporal = event.target.classList
                temporalDiv[i].remove()
            })
        }

    }
}




//Guardar los div
//Indentificarlos
//Reorganizar
//Devolver nuevo resultado

//Identificar el boton pulsado
//Una variable para cada boton
//Aumentar el contador segun el boton pulsado
//Mostrar contador 
//Buscar el mayor 
//Mostrar el mayor

//Eliminar

//identificar el div a dorrar
//borrar
//Renderizar













