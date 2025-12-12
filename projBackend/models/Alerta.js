"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var mongoose = require("mongoose");
var Schema = mongoose.Schema;
var AlertaSchema = new Schema({
    medico: { type: mongoose.Schema.Types.ObjectId, ref: 'Medico', required: true },
    inquerito: { type: mongoose.Schema.Types.ObjectId, ref: 'Inquerito', required: true },
    data: { type: Date, required: true },
    textoAlerta: { type: String, required: true }
}, { collection: 'Alerta' });
var alertaModel = mongoose.model('Alerta', AlertaSchema);
module.exports = alertaModel;
