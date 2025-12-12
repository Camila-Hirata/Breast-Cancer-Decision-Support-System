"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var mongoose = require("mongoose");
var Schema = mongoose.Schema;
var MedicoSchema = new Schema({
    utilizador: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilizador', required: true },
    especialidade: { type: String, required: true },
    estado: { type: Number, default: 0 },
}, { collection: 'Medico' });
var medicoModel = mongoose.model('Medico', MedicoSchema);
module.exports = medicoModel;
