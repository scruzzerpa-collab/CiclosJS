let saldo = 50000;
let opcion;
do {
    opcion = parseInt(prompt(
        '1. consultar saldo\n' + '2. depositar dinero\n' + '3. extraer dinero\n' + '4. salir'
    ));
    switch (opcion) {
        case 1:
            console.log('saldo actual: ' + saldo);
            break;
        case 2:
            let deposito = parseFloat(prompt('ingrese el monto a depositar'));
            saldo += deposito;
            console.log('nuevo saldo: ' + saldo);
            break;
        case 3:
            let extraccion = parseFloat(prompt('ingrese el monto a extraer:'));
            if (extraccion <= saldo) {
                saldo -= extraccion;
                console.log('extracción realizada. Saldo restante: ' + saldo);
            } else {
                console.log('fondos insuficientes');
            }
            break;
        case 4:
            console.log('gracias por usar el cajero');
            break;
        default:
            console.log('opcion inválida');
    }
} while (opcion !== 4);