const ObtenerSaludo = require('../../aplicacion/casos_de_uso/obtenerSaludo');

const controladorSaludo = () => {
    const casoDeUso = new ObtenerSaludo();
    const mensaje = casoDeUso.ejecutar("Clean Architecture");
    console.log(mensaje);
};

module.exports = controladorSaludo;