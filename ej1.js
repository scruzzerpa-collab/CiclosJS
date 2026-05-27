let ventas = parseInt(prompt('ingrese la cantidad de ventas'))
let plata = 0
let plata10000
for (let i = 1; i <= ventas; i++) {
    let precio = parseFloat(prompt('ingrese el precio de la venta'))
    plata += precio
    if (precio > 10000) {
        plata10000++
    }
}
console.log('total recaudado: ' + plata)
console.log('cantidad de ventas mayores a $10.000: ' + plata10000)