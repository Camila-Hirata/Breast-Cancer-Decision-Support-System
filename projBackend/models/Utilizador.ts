// classe é diferente do esquema 
 //o esquema é para a base de dados

import mongoose = require("mongoose");

var Schema = mongoose.Schema;

  const UtilizadorSchema = new Schema({
    name: { type: String, required: true },
    palavraPasse: { type: String, required: true },
    email: { type: String, required: true },
    isAdmin: {type: Boolean, default: false}
    }, {collection: 'Utilizador'});


    
const utilizadorModel = mongoose.model('Utilizador', UtilizadorSchema);

module.exports =utilizadorModel;