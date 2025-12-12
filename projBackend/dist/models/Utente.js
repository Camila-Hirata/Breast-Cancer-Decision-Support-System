"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose = require("mongoose");
var Schema = mongoose.Schema;
const UtenteSchema = new Schema({
    medico: { type: mongoose.Schema.Types.ObjectId, ref: 'Medico' },
    utilizador: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilizador', required: true },
}, { collection: 'Utente' });
// Exportação padrão para o modelo Mongoose
const utenteModel = mongoose.model('Utente', UtenteSchema);
module.exports = utenteModel;
