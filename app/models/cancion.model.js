// Utilizamos module.exports para exportar objetos y poder utilizarlos en otras clases
module.exports = (sequelize, Sequelize) => {

    // Usamos sequelize.define para definir el nombre de la entidad en la BD
    // Usamos type: Sequelize para definir el tipo de dato de cada atributo

    const Cancion = sequelize.define("cancion", {

        carnet: {
            type: Sequelize.STRING
        },

        nombre: {
            type: Sequelize.STRING
        },

        descripcion: {
            type: Sequelize.STRING
        },

        artista: {
            type: Sequelize.STRING
        },

        duracion: {
            type: Sequelize.INTEGER
        },

        extension: {
            type: Sequelize.STRING
        },

        album: {
            type: Sequelize.STRING
        },

        anioLanzamiento: {
            type: Sequelize.INTEGER
        }

    });

    return Cancion;
};