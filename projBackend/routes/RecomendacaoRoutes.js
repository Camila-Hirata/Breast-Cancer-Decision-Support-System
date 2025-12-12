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
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var express = require("express");
var recomendacaoModel = require("../models/Recomendacao");
var utenteModel = require("../models/Utente");
var inqueritoModel = require("../models/Inquerito");
var medicoModel = require("../models/Medico");
var VerifyToken = require("../auth/VerifyToken");
var router = express.Router();
// Rota para criar recomendações - POST http://localhost:8080/med/Register/Recomendacao
router.post('/Register/Recomendacao', function (req, res) {
    return __awaiter(this, void 0, void 0, function () {
        var _a, idMedico, idInquerito, idUtente, sugestao, data, medico, utente, inquerito, newRecomendacao, err_1;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _b.trys.push([0, 5, , 6]);
                    _a = req.body, idMedico = _a.medico, idInquerito = _a.inquerito, idUtente = _a.utente, sugestao = _a.sugestao, data = _a.data;
                    return [4 /*yield*/, medicoModel.findById(idMedico)];
                case 1:
                    medico = _b.sent();
                    if (!medico) {
                        return [2 /*return*/, res.status(404).json({ error: 'Médico não encontrado.' })];
                    }
                    return [4 /*yield*/, utenteModel.findById(idUtente)];
                case 2:
                    utente = _b.sent();
                    if (!utente) {
                        return [2 /*return*/, res.status(404).json({ error: 'Utente não encontrado.' })];
                    }
                    return [4 /*yield*/, inqueritoModel.findById(idInquerito)];
                case 3:
                    inquerito = _b.sent();
                    if (!inquerito) {
                        return [2 /*return*/, res.status(404).json({ error: 'Inquérito não encontrado.' })];
                    }
                    newRecomendacao = new recomendacaoModel({
                        medico: idMedico,
                        inquerito: idInquerito,
                        utente: idUtente,
                        sugestao: sugestao,
                        data: data
                    });
                    // Salvar a nova recomendação no banco de dados
                    return [4 /*yield*/, newRecomendacao.save()];
                case 4:
                    // Salvar a nova recomendação no banco de dados
                    _b.sent();
                    // Retornar uma mensagem de sucesso junto com a nova recomendação
                    res.status(201).json({ message: 'Recomendação registrada com sucesso!', recomendacao: newRecomendacao });
                    return [3 /*break*/, 6];
                case 5:
                    err_1 = _b.sent();
                    // Em caso de erro, retornar um erro do servidor
                    console.error('Erro ao registrar recomendação:', err_1);
                    res.status(500).json({ error: 'Erro do servidor' });
                    return [3 /*break*/, 6];
                case 6: return [2 /*return*/];
            }
        });
    });
});
// Rota para alterar recomendação - PUT http://localhost:8080/med/Recomendacoes/:idRecomendacao
router.put('/Recomendacoes/:idRecomendacao', function (req, res) {
    return __awaiter(this, void 0, void 0, function () {
        var idRecomendacao, recomendacao, _a, idMedico, idInquerito, idUtente, sugestao, data, err_2;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _b.trys.push([0, 3, , 4]);
                    idRecomendacao = req.params.idRecomendacao;
                    return [4 /*yield*/, recomendacaoModel.findById(idRecomendacao)];
                case 1:
                    recomendacao = _b.sent();
                    if (!recomendacao) {
                        return [2 /*return*/, res.status(404).json({ error: 'Recomendação não encontrada.' })];
                    }
                    _a = req.body, idMedico = _a.medico, idInquerito = _a.inquerito, idUtente = _a.utente, sugestao = _a.sugestao, data = _a.data;
                    if (idMedico !== recomendacao.medico.toString() ||
                        idInquerito !== recomendacao.inquerito.toString() ||
                        idUtente !== recomendacao.utente.toString()) {
                        return [2 /*return*/, res.status(400).json({ error: 'Os IDs fornecidos não correspondem à recomendação especificada.' })];
                    }
                    // Atualizar os campos da recomendação com os dados fornecidos
                    recomendacao.sugestao = sugestao;
                    recomendacao.data = data;
                    // Salvar a recomendação atualizada no banco de dados
                    return [4 /*yield*/, recomendacao.save()];
                case 2:
                    // Salvar a recomendação atualizada no banco de dados
                    _b.sent();
                    // Retornar a recomendação atualizada como resposta
                    res.status(200).json({ message: 'Recomendação atualizada com sucesso!', recomendacao: recomendacao });
                    return [3 /*break*/, 4];
                case 3:
                    err_2 = _b.sent();
                    // Em caso de erro, retornar um erro do servidor
                    console.error('Erro ao atualizar recomendação:', err_2);
                    res.status(500).json({ error: 'Erro do servidor' });
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    });
});
//todas as recomendaçoes que foram feitas para um utente
// GET - http://localhost:8080/med/Utente/:idUtente/Recomendacoes
router.get('/Utente/:idUtente/Recomendacoes', function (req, res) {
    return __awaiter(this, void 0, void 0, function () {
        var idUtente, recomendacoes, err_3;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    idUtente = req.params.idUtente;
                    return [4 /*yield*/, recomendacaoModel.find({ utente: idUtente })];
                case 1:
                    recomendacoes = _a.sent();
                    // Verifica se foram encontradas recomendações
                    if (!recomendacoes || recomendacoes.length === 0) {
                        return [2 /*return*/, res.status(404).json({ message: 'Nenhuma recomendação encontrada para este utente.' })];
                    }
                    // Retorna as recomendações encontradas
                    res.status(200).json({ recomendacoes: recomendacoes });
                    return [3 /*break*/, 3];
                case 2:
                    err_3 = _a.sent();
                    // Em caso de erro, retorna um erro do servidor
                    res.status(500).json({ error: 'Erro do servidor' });
                    return [3 /*break*/, 3];
                case 3: return [2 /*return*/];
            }
        });
    });
});
// !!!! uma recomendacao especifica de um utente
// GET - hhttp://localhost:8080/med/Utente/:idUtente/Recomendacoes/:idRecomendacao
router.get('/Utente/:idUtente/Recomendacoes/:idRecomendacao', VerifyToken, function (req, res) {
    return __awaiter(this, void 0, void 0, function () {
        var idUtente, idRecomendacao, recomendacao, err_4;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    idUtente = req.params.idUtente;
                    idRecomendacao = req.params.idRecomendacao;
                    return [4 /*yield*/, recomendacaoModel.findOne({ _id: idRecomendacao, utente: idUtente })];
                case 1:
                    recomendacao = _a.sent();
                    // Verifica se a recomendação foi encontrada e se está associada ao utente
                    if (!recomendacao) {
                        return [2 /*return*/, res.status(404).json({ error: 'Recomendação não encontrada ou não associada a este utente.' })];
                    }
                    // Verifica se a recomendação também está associada ao médico (opcional)
                    /*if (recomendacao.medico !== utenteId) {
                        return res.status(403).json({ error: 'Acesso negado. Esta recomendação não está associada ao medico em login.' });
                    }*/
                    // Retorna a recomendação encontrada
                    res.status(200).json({ recomendacao: recomendacao });
                    return [3 /*break*/, 3];
                case 2:
                    err_4 = _a.sent();
                    // Em caso de erro, retorna um erro do servidor
                    res.status(500).json({ error: 'Erro do servidor' });
                    return [3 /*break*/, 3];
                case 3: return [2 /*return*/];
            }
        });
    });
});
module.exports = router;
