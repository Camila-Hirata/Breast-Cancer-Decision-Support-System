"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose = require("mongoose");
var Schema = mongoose.Schema;
const RecomendacaoSchema = new Schema({
    medico: { type: mongoose.Schema.Types.ObjectId, ref: 'Medico', required: true },
    inquerito: { type: mongoose.Schema.Types.ObjectId, ref: 'Inquerito', required: true },
    utente: { type: mongoose.Schema.Types.ObjectId, ref: 'Utente', required: true },
    sugestao: { type: String, required: true },
    textoOpcional: { type: String, required: true },
    data: { type: Date, required: true }
}, { collection: 'Recomendacao' });
const recomendacaoModel = mongoose.model('Recomendacao', RecomendacaoSchema);
module.exports = recomendacaoModel;
