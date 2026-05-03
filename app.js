let mesasDisponibles = 10;

function verificarDisponibilidad(mesasSolicitadas) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (mesasSolicitadas <= mesasDisponibles) {
                resolve("Hay mesas disponibles para tu reserva.");
            } else {
                reject("No hay suficientes mesas para esa cantidad de personas.");
            }
        }, 2000);
    });
}

function enviarConfirmacionReserva(nombreCliente) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let falloEnvio = Math.random() > 0.8; 
            if (!falloEnvio) {
                resolve("El correo de confirmación ha sido enviado a " + nombreCliente);
            } else {
                reject("Error crítico: No se pudo enviar el email de confirmación.");
            }
        }, 1500);
    });
}

async function hacerReserva(nombreCliente, mesasSolicitadas) {
    try {
        console.log("Revisando disponibilidad para: " + nombreCliente);
        const mensajeDispo = await verificarDisponibilidad(mesasSolicitadas);
        console.log(mensajeDispo);

        const mensajeEmail = await enviarConfirmacionReserva(nombreCliente);
        console.log(mensajeEmail);
        console.log("Reserva finalizada correctamente.");
    } catch (error) {
        console.log("Error en la reserva: " + error);
    }
}

// Pruebas
hacerReserva("Carlos", 3);
hacerReserva("Ana", 15);
hacerReserva("Pedro", 2);
