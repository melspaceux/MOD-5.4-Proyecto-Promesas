// Ejemplo 1: Simulando llamada a API
function llamadaApi(success) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (success) {
        resolve("Datos obtenidos con éxito de la API.");
      } else {
        reject("Error al obtener los datos de la API.");
      }
    }, 2000);
  });
}

// Ejemplo 2: Encadenamiento
function registrarUsuario(nombre) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (nombre) {
        resolve(`Usuario ${nombre} registrado correctamente.`);
      } else {
        reject("El nombre de usuario es obligatorio.");
      }
    }, 1000);
  });
}

function enviarCorreoBienvenida(nombre) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(`Correo de bienvenida enviado a ${nombre}.`);
    }, 1500);
  });
}

registrarUsuario("Juan")
  .then(res => {
    console.log(res);
    return enviarCorreoBienvenida("Juan");
  })
  .then(res => console.log(res))
  .catch(err => console.error(err));
