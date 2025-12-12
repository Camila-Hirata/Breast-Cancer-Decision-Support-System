"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const express = require("express");
var alertaModel = require("../models/Alerta");
var inqueritoModel = require("../models/Inquerito");
var medicoModel = require("../models/Medico");
var utenteModel = require("../models/Utente");
var VerifyToken = require("../auth/VerifyToken");
var router = express.Router();
function generateAlert(probabilidade_Final) {
    return __awaiter(this, void 0, void 0, function* () {
        if (probabilidade_Final > 80) {
            return 'Alta probabilidade de cancro da mama. Necessário acompanhamento imediato.';
        }
        else if (probabilidade_Final > 50) {
            return 'Probabilidade moderada de cancro da mama. Recomenda-se monitoramento regular.';
        }
        else if (probabilidade_Final > 20) {
            return 'Baixa probabilidade de cancro da mama. Sugerem-se apenas cuidados preventivos.';
        }
        else {
            return 'Probabilidade de cancro da mama baixa. Nenhum alerta necessário.';
        }
    });
}
// Rota para criar alertas - POST http://localhost:8080/med/Register/Alerta
router.post('/Register/Alerta', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { inquerito: idInquerito, medico: idMedico } = req.body;
        // Imprimir o ID do inquérito e do médico recebidos
        console.log('ID do inquérito recebido:', idInquerito);
        console.log('ID do médico recebido:', idMedico);
        const inquerito = yield inqueritoModel.findById(idInquerito).exec();
        if (!inquerito) {
            return res.status(404).json({ message: 'Inquérito não encontrado.' });
        }
        // Pegando o campo correto do modelo
        const { utente, probabilidade_Final } = inquerito;
        // Imprimir a probabilidade final
        console.log('Probabilidade Final do Inquérito:', probabilidade_Final);
        // Gerar alerta com base na probabilidade final
        const alertText = yield generateAlert(probabilidade_Final);
        // Encontrar o utente através do inquérito
        const utenteDoc = yield utenteModel.findById(utente).exec();
        if (!utenteDoc) {
            return res.status(404).json({ message: 'Utente não encontrado.' });
        }
        const medico = yield medicoModel.findById(idMedico).exec();
        if (!medico) {
            return res.status(404).json({ message: 'Médico não encontrado.' });
        }
        // Salvar o alerta gerado
        const newAlerta = new alertaModel({
            medico: medico._id,
            inquerito: inquerito._id,
            data: new Date(),
            textoAlerta: alertText
        });
        yield newAlerta.save();
        // Retornar o alerta salvo na resposta
        res.status(201).json({ message: 'Alerta registrado com sucesso!', alerta: newAlerta });
    }
    catch (error) {
        console.error('Erro ao registrar o alerta:', error);
        res.status(500).json({ message: 'Erro do servidor ao registrar o alerta' });
    }
}));
router.get('/ListaAlertas/:idMedico', VerifyToken, function (req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        const idMedico = req.params.idMedico;
        try {
            const alertas = yield alertaModel.find({ medico: idMedico });
            if (!alertas || alertas.length === 0) {
                return res.status(404).json({ message: 'Não foram encontrados alertas para este médico.' });
            }
            res.json(alertas);
        }
        catch (error) {
            console.error('Erro ao obter os alertas deste médico:', error);
            res.status(500).json({ message: 'Erro do servidor.' });
        }
    });
});
module.exports = router;
