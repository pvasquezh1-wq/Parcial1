// Importamos db y los modelos.
// En este caso podemos referenciar db."nombreModelo".
const db = require("../models");
const Cancion = db.canciones;
const Op = db.Sequelize.Op;


// Crear y guardar una nueva cancion
exports.create = (req, res) => {

    // Validamos que el nombre no venga vacio
    if (!req.body.nombre) {
        res.status(400).send({
            message: "Content can not be empty!"
        });
        return;
    }


    // Creamos una variable con la estructura de la cancion
    const cancion = {

        carnet: req.body.carnet,
        nombre: req.body.nombre,
        descripcion: req.body.descripcion,
        artista: req.body.artista,
        duracion: req.body.duracion,
        extension: req.body.extension,
        album: req.body.album,
        anioLanzamiento: req.body.anioLanzamiento

    };


    // Guardamos la cancion en la base de datos
    Cancion.create(cancion)

        .then(data => {
            res.send(data);
        })

        .catch(err => {
            res.status(500).send({
                message:
                    err.message ||
                    "Some error occurred while creating the Cancion."
            });
        });
};


// Obtener todas las canciones de la base de datos
exports.findAll = (req, res) => {

    const nombre = req.query.nombre;

    var condition = nombre
        ? {
            nombre: {
                [Op.iLike]: `%${nombre}%`
            }
        }
        : null;


    Cancion.findAll({
        where: condition
    })

        .then(data => {
            res.send(data);
        })

        .catch(err => {
            res.status(500).send({
                message:
                    err.message ||
                    "Some error occurred while retrieving canciones."
            });
        });
};


// Buscar una cancion por id
exports.findOne = (req, res) => {

    const id = req.params.id;


    Cancion.findByPk(id)

        .then(data => {

            if (data) {

                res.send(data);

            } else {

                res.status(404).send({
                    message: `Cannot find Cancion with id=${id}.`
                });

            }

        })

        .catch(err => {
            res.status(500).send({
                message:
                    "Error retrieving Cancion with id=" + id
            });
        });
};


// Actualizar una cancion por id
exports.update = (req, res) => {

    const id = req.params.id;


    Cancion.update(req.body, {

        where: {
            id: id
        }

    })

        .then(num => {

            if (num == 1) {

                res.send({
                    message:
                        "Cancion was updated successfully."
                });

            } else {

                res.send({
                    message:
                        `Cannot update Cancion with id=${id}. Maybe Cancion was not found or req.body is empty!`
                });

            }

        })

        .catch(err => {

            res.status(500).send({
                message:
                    "Error updating Cancion with id=" + id
            });

        });
};


// Eliminar una cancion por id
exports.delete = (req, res) => {

    const id = req.params.id;


    Cancion.destroy({

        where: {
            id: id
        }

    })

        .then(num => {

            if (num == 1) {

                res.send({
                    message:
                        "Cancion was deleted successfully!"
                });

            } else {

                res.send({
                    message:
                        `Cannot delete Cancion with id=${id}. La cancion no fue encontrada!`
                });

            }

        })

        .catch(err => {

            res.status(500).send({
                message:
                    "Could not delete Cancion with id=" + id
            });

        });
};


// Eliminar todas las canciones
exports.deleteAll = (req, res) => {

    Cancion.destroy({

        where: {},
        truncate: false

    })

        .then(nums => {

            res.send({
                message:
                    `${nums} Canciones were deleted successfully!`
            });

        })

        .catch(err => {

            res.status(500).send({
                message:
                    err.message ||
                    "Some error occurred while removing all canciones."
            });

        });
};