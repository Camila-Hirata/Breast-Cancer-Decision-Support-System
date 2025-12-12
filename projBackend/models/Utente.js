"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var mongoose = require("mongoose");
var Schema = mongoose.Schema;
var UtenteSchema = new Schema({
    medico: { type: mongoose.Schema.Types.ObjectId, ref: 'Medico' },
    utilizador: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilizador', required: true },
    estado: { type: Number, default: 0 },
}, { collection: 'Utente' });
// Exportação padrão para o modelo Mongoose
var utenteModel = mongoose.model('Utente', UtenteSchema);
module.exports = utenteModel;
