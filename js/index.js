const gloton = document.ElementById('gloton')
const points = document.ElementById('points')
const btnSubirNivel = document.ElementById('btn-subir-nivel')

btnSubirNivel.style.display = 'none'

let count = 0
let minpoints = 10
let nivel = 1

function alimentar() {
    if (count < minPoints) {
        count++
        points.innerText = count
        btnSubirNivel.style.display = 'none'
    } else {
        gloton.classList.remove('ri-emotion-unhappy-fill')
        gloton.classList.add('ri-emotion-fill')
        btnSubirNivel.style.display = 'block'
    }
}

function subirNivel() {
    nivel++
    points.inerText = count
    gloton.style.fontSize = 'calc(3rem + ${count}rem)'
    btnSubirNivel.style.display = 'none'
    minPoints += 10
}
