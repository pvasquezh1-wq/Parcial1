module.exports = app => {

    const canciones = require("../controllers/cancion.controller.js");

    var router = require("express").Router();

    
    router.post("/create/", canciones.create);


   
    router.get("/", canciones.findAll);


   
    router.get("/:id", canciones.findOne);


  
    router.put("/update/:id", canciones.update);


    
    router.delete("/delete/:id", canciones.delete);


   
    router.delete("/delete/", canciones.deleteAll);


  
    app.use("/api/cancion", router);

};