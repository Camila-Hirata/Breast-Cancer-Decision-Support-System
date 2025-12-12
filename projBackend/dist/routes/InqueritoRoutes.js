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
var inqueritoModel = require('../models/Inquerito');
const VerifyToken = require('../auth/VerifyToken');
var utenteModel = require('../models/Utente');
var router = express.Router();
// Criar um novo inquérito - POST http://localhost:8080/med/Utentes/:idUtente/Inqueritos
router.post('/Utentes/:idUtente/Inqueritos', function (req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const idUtente = req.params.idUtente;
            let { data, respostasInquerito } = req.body;
            // Log para verificar os dados recebidos
            console.log("Recebido:", req.body);
            // Convertendo as datas para ISO 8601
            data = new Date(data).toISOString();
            if (respostasInquerito.InfoPessoal.dataNascimento) {
                respostasInquerito.InfoPessoal.dataNascimento = new Date(respostasInquerito.InfoPessoal.dataNascimento).toISOString();
            }
            // Verifique se o utente existe antes de criar o inquérito
            const utente = yield utenteModel.findById(idUtente).exec();
            if (!utente) {
                return res.status(404).json({ message: 'Utente não encontrado.' });
            }
            const newInquerito = new inqueritoModel({
                utente: idUtente, // Associar o inquérito ao utente
                data,
                respostasInquerito,
            });
            console.log("A guardar...");
            // Salvando o novo inquérito e aguardando a conclusão
            yield newInquerito.save(); // Aqui é onde o middleware é acionado antes de salvar
            res.status(201).json({ message: 'Inquérito criado com sucesso!' });
        }
        catch (err) {
            console.error('Erro ao criar inquérito:', err);
            res.status(500).json({ error: 'Erro do servidor' });
        }
    });
});
// Atualizar um inquérito - PUT http://localhost:8080/med/Utentes/:idUtente/Inqueritos/:idInquerito
router.put('/Utentes/:idUtente/Inqueritos/:idInquerito', VerifyToken, function (req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const idUtente = req.params.idUtente;
            const idInquerito = req.params.idInquerito;
            const updateData = req.body;
            // Verifique se o utente existe
            const utente = yield utenteModel.findById(idUtente).exec();
            if (!utente) {
                return res.status(404).json({ message: 'Utente não encontrado.' });
            }
            // Verifique se o inquérito existe e se está associado ao utente especificado
            const existingInquerito = yield inqueritoModel.findOneAndUpdate({ _id: idInquerito, utente: idUtente }, updateData, { new: true });
            if (!existingInquerito) {
                return res.status(404).json({ message: 'Inquérito não encontrado ou não associado a este utente.' });
            }
            res.status(200).json({ message: 'Inquérito atualizado com sucesso!', updatedInquerito: existingInquerito });
        }
        catch (err) {
            console.error('Erro ao atualizar inquérito:', err);
            res.status(500).json({ error: 'Erro do servidor' });
        }
    });
});
// Apagar um inquérito - DELETE http://localhost:8080/med/Utentes/:idUtente/Inqueritos/:idInquerito
router.delete('/Utentes/:idUtente/Inqueritos/:idInquerito', VerifyToken, function (req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const idUtente = req.params.idUtente;
            const idInquerito = req.params.idInquerito;
            // Verifique se o utente existe
            const utente = yield utenteModel.findById(idUtente).exec();
            if (!utente) {
                return res.status(404).json({ message: 'Utente não encontrado.' });
            }
            // Verifique se o inquérito existe e se está associado ao utente especificado antes de deletá-lo
            const deletedInquerito = yield inqueritoModel.findOneAndDelete({ _id: idInquerito, utente: idUtente });
            if (!deletedInquerito) {
                return res.status(404).json({ message: 'Inquérito não encontrado ou não associado a este utente.' });
            }
            res.status(200).json({ message: 'Inquérito apagado com sucesso!' });
        }
        catch (err) {
            console.error('Erro ao apagar inquérito:', err);
            res.status(500).json({ error: 'Erro do servidor' });
        }
    });
});
// Rota para obter todos os inquéritos de um utente específico - GET http://localhost:8080/med/Utentes/:idUtente/Inqueritos
router.get('/Utentes/:idUtente/Inqueritos', VerifyToken, function (req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const idUtente = req.params.idUtente;
            // Verificar se o utente existe
            const utente = yield utenteModel.findById(idUtente);
            if (!utente) {
                return res.status(404).json({ message: 'Utente não encontrado.' });
            }
            // Encontrar os inquéritos associados ao utente com o ID especificado
            const inqueritos = yield inqueritoModel.find({ utente: idUtente });
            if (!inqueritos || inqueritos.length === 0) {
                return res.status(404).json({ message: 'Inquéritos não encontrados para este utente.' });
            }
            res.status(200).json({ inqueritos });
        }
        catch (err) {
            console.error('Erro ao obter os inquéritos:', err);
            res.status(500).json({ error: 'Erro do servidor' });
        }
    });
});
// Rota para obter um inquérito específico de um utente - GET http://localhost:8080/med/Utentes/:idUtente/Inqueritos/:idInquerito
router.get('/Utentes/:idUtente/Inqueritos/:idInquerito', VerifyToken, function (req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const idUtente = req.params.idUtente;
            const idInquerito = req.params.idInquerito;
            // Verificar se o utente existe
            const utente = yield utenteModel.findById(idUtente).exec();
            if (!utente) {
                return res.status(404).json({ error: 'Utente não encontrado' });
            }
            // Verificar se o inquérito está associado ao utente especificado
            const inquerito = yield inqueritoModel.findOne({ _id: idInquerito, utente: idUtente });
            if (!inquerito) {
                return res.status(404).json({ error: 'Inquérito não encontrado ou não associado a este utente' });
            }
            res.status(200).json({ inquerito });
        }
        catch (err) {
            console.error('Erro ao obter o inquérito:', err);
            res.status(500).json({ error: 'Erro do servidor' });
        }
    });
});
module.exports = router;
