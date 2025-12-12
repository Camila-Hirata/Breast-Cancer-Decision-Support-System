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
var recomendacaoModel = require("../models/Recomendacao");
var utenteModel = require("../models/Utente");
var inqueritoModel = require("../models/Inquerito");
var medicoModel = require("../models/Medico");
var VerifyToken = require("../auth/VerifyToken");
var router = express.Router();
router.post('/Register/Recomendacao', function (req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const { medico: idMedico, inquerito: idInquerito, utente: idUtente, sugestao, textoOpcional, data } = req.body;
            // Verificar se o médico existe
            const medico = yield medicoModel.findById(idMedico);
            if (!medico) {
                return res.status(404).json({ error: 'Médico não encontrado.' });
            }
            // Verificar se o utente existe
            const utente = yield utenteModel.findById(idUtente);
            if (!utente) {
                return res.status(404).json({ error: 'Utente não encontrado.' });
            }
            // Verificar se o inquérito existe
            const inquerito = yield inqueritoModel.findById(idInquerito);
            if (!inquerito) {
                return res.status(404).json({ error: 'Inquérito não encontrado.' });
            }
            // Imprimir o ID do inquérito, do médico e do utente recebidos
            console.log('ID do inquérito recebido:', idInquerito);
            console.log('ID do médico recebido:', idMedico);
            console.log('ID do utente recebido:', idUtente);
            // Criar uma nova recomendação
            const newRecomendacao = new recomendacaoModel({
                medico: idMedico,
                inquerito: idInquerito,
                utente: idUtente,
                sugestao,
                textoOpcional,
                data
            });
            // Salvar a nova recomendação no banco de dados
            yield newRecomendacao.save();
            // Retornar uma mensagem de sucesso junto com a nova recomendação
            res.status(201).json({ message: 'Recomendação registrada com sucesso!', recomendacao: newRecomendacao });
        }
        catch (err) {
            // Em caso de erro, retornar um erro do servidor
            console.error('Erro ao registrar recomendação:', err);
            res.status(500).json({ error: 'Erro do servidor' });
        }
    });
});
router.put('/Recomendacoes/:idRecomendacao', VerifyToken, function (req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const idRecomendacao = req.params.idRecomendacao;
            // Verificar se a recomendação existe
            const recomendacao = yield recomendacaoModel.findById(idRecomendacao);
            if (!recomendacao) {
                return res.status(404).json({ error: 'Recomendação não encontrada.' });
            }
            // Verificar se o utente e o inquérito associados à recomendação existem
            const utente = yield utenteModel.findById(recomendacao.utente);
            const inquerito = yield inqueritoModel.findById(recomendacao.inquerito);
            if (!utente || !inquerito) {
                return res.status(404).json({ error: 'Utente ou inquérito associados à recomendação não encontrados.' });
            }
            // Atualizar os campos da recomendação com os dados fornecidos
            const { sugestao, textoOpcional } = req.body;
            recomendacao.sugestao = sugestao;
            recomendacao.textoOpcional = textoOpcional;
            // Salvar a recomendação atualizada no banco de dados
            yield recomendacao.save();
            // Retornar a recomendação atualizada como resposta
            res.status(200).json({ message: 'Recomendação atualizada com sucesso!', recomendacao });
        }
        catch (err) {
            // Em caso de erro, retornar um erro do servidor
            console.error('Erro ao atualizar recomendação:', err);
            res.status(500).json({ error: 'Erro do servidor' });
        }
    });
});
//todas as recomendaçoes que foram feitas para um utente
router.get('/Utente/Recomendacoes', VerifyToken, function (req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a, _b;
        try {
            // Extrai o ID do usuário (utente)
            const utenteId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id;
            // Encontra as recomendações associadas ao ID do usuário
            const recomendacoes = yield recomendacaoModel.find({ utente: utenteId });
            // Verifica se foram encontradas recomendações
            if (!recomendacoes || recomendacoes.length === 0) {
                return res.status(404).json({ message: 'Nenhuma recomendação encontrada para este utente.' });
            }
            // Verifica se as recomendações estão associadas ao médico logado
            for (const recomendacao of recomendacoes) {
                if (recomendacao.medico.toString() !== ((_b = req.user) === null || _b === void 0 ? void 0 : _b.id)) {
                    return res.status(403).json({ message: 'Acesso negado. Esta recomendação não está associada ao médico em login.' });
                }
            }
            // Retorna as recomendações encontradas
            res.status(200).json({ recomendacoes });
        }
        catch (err) {
            // Em caso de erro, retorna um erro do servidor
            res.status(500).json({ error: 'Erro do servidor' });
        }
    });
});
router.get('/Utente/Recomendacoes/:idRecomendacao', VerifyToken, function (req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a;
        try {
            // Extrai o ID do usuário (utente)
            const utenteId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id;
            // Extrai o ID da recomendação da URL
            const idRecomendacao = req.params.idRecomendacao;
            // Consulta ao banco de dados para encontrar a recomendação específica
            const recomendacao = yield recomendacaoModel.findOne({ _id: idRecomendacao, utente: utenteId });
            // Verifica se a recomendação foi encontrada e se está associada ao utente
            if (!recomendacao) {
                return res.status(404).json({ error: 'Recomendação não encontrada ou não associada a este utente.' });
            }
            // Verifica se a recomendação também está associada ao médico (opcional)
            if (recomendacao.medico !== utenteId) {
                return res.status(403).json({ error: 'Acesso negado. Esta recomendação não está associada ao medico em login.' });
            }
            // Retorna a recomendação encontrada
            res.status(200).json({ recomendacao });
        }
        catch (err) {
            // Em caso de erro, retorna um erro do servidor
            res.status(500).json({ error: 'Erro do servidor' });
        }
    });
});
module.exports = router;
