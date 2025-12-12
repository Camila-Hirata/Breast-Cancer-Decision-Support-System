"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var mongoose = require("mongoose");
var Schema = mongoose.Schema;
var RecomendacaoSchema = new Schema({
    medico: { type: mongoose.Schema.Types.ObjectId, ref: 'Medico', required: true },
    inquerito: { type: mongoose.Schema.Types.ObjectId, ref: 'Inquerito', required: true },
    utente: { type: mongoose.Schema.Types.ObjectId, ref: 'Utente', required: true },
    sugestao: { type: String, required: true },
    data: { type: Date, required: true }
}, { collection: 'Recomendacao' });
var recomendacaoModel = mongoose.model('Recomendacao', RecomendacaoSchema);
module.exports = recomendacaoModel;
