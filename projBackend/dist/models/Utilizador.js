"use strict";
// classe é diferente do esquema 
//o esquema é para a base de dados
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose = require("mongoose");
var Schema = mongoose.Schema;
const UtilizadorSchema = new Schema({
    name: { type: String, required: true },
    palavraPasse: { type: String, required: true },
    email: { type: String, required: true },
    estado: { type: Number, default: 0 },
    isAdmin: { type: Boolean, default: false }
}, { collection: 'Utilizador' });
const utilizadorModel = mongoose.model('Utilizador', UtilizadorSchema);
module.exports = utilizadorModel;
