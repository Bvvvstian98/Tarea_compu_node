const Saludo = require('../../dominio/entidades/saludo');

class ObtenerSaludo {
    ejecutar(nombre) {
        const saludo = new Saludo(nombre);
        return saludo.obtenerMensaje();
    }
}

module.exports = ObtenerSaludo;