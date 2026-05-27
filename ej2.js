let edad = parseInt(prompt('ingrese la edad de la persona, si es 0 el programa termina'))
let ingresan
let noingresan
while (edad !== 0) {
    if (edad >= 18) {
        ingresan++
    } else {
        noingresan++
    }
    edad = parseInt(prompt('ingrese otra edad'))
}
console.log('ingresan: ' + ingresan + ' personas')
console.log('cantidad de personas rechazadas: ' + noingresan)