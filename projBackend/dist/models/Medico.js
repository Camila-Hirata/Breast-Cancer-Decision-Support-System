"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose = require("mongoose");
var Schema = mongoose.Schema;
const MedicoSchema = new Schema({
    utilizador: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilizador', required: true },
    especialidade: { type: String, required: true },
}, { collection: 'Medico' });
const medicoModel = mongoose.model('Medico', MedicoSchema);
module.exports = medicoModel;
