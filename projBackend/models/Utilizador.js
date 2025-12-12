"use strict";
// classe é diferente do esquema 
//o esquema é para a base de dados
Object.defineProperty(exports, "__esModule", { value: true });
var mongoose = require("mongoose");
var Schema = mongoose.Schema;
var UtilizadorSchema = new Schema({
    name: { type: String, required: true },
    palavraPasse: { type: String, required: true },
    email: { type: String, required: true },
    isAdmin: { type: Boolean, default: false }
}, { collection: 'Utilizador' });
var utilizadorModel = mongoose.model('Utilizador', UtilizadorSchema);
module.exports = utilizadorModel;
