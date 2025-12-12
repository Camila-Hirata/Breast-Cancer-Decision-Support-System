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
var inqueritoModel = require('../models/Inquerito');
var VerifyToken = require('../auth/VerifyToken');
var utenteModel = require('../models/Utente');
var router = express.Router();
// Criar um novo inquérito - POST http://localhost:8080/med/Utentes/:idUtente/Inqueritos
router.post('/Utentes/:idUtente/Inqueritos', function (req, res) {
    return __awaiter(this, void 0, void 0, function () {
        var idUtente, _a, data, respostasInquerito, utente, newInquerito, err_1;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _b.trys.push([0, 3, , 4]);
                    idUtente = req.params.idUtente;
                    _a = req.body, data = _a.data, respostasInquerito = _a.respostasInquerito;
                    // Log para verificar os dados recebidos
                    //console.log("Recebido:", req.body);
                    // Convertendo as datas para ISO 8601
                    data = new Date(data).toISOString();
                    if (respostasInquerito.InfoPessoal.dataNascimento) {
                        respostasInquerito.InfoPessoal.dataNascimento = new Date(respostasInquerito.InfoPessoal.dataNascimento).toISOString();
                    }
                    return [4 /*yield*/, utenteModel.findById(idUtente).exec()];
                case 1:
                    utente = _b.sent();
                    if (!utente) {
                        return [2 /*return*/, res.status(404).json({ message: 'Utente não encontrado.' })];
                    }
                    newInquerito = new inqueritoModel({
                        utente: idUtente,
                        data: data,
                        respostasInquerito: respostasInquerito,
                    });
                    console.log("A guardar...");
                    // Salvando o novo inquérito e aguardando a conclusão
                    return [4 /*yield*/, newInquerito.save()];
                case 2:
                    // Salvando o novo inquérito e aguardando a conclusão
                    _b.sent(); // Aqui é onde o middleware é acionado antes de salvar
                    res.status(201).json({ message: 'Inquérito criado com sucesso!', inquerito: newInquerito });
                    return [3 /*break*/, 4];
                case 3:
                    err_1 = _b.sent();
                    console.error('Erro ao criar inquérito:', err_1);
                    res.status(500).json({ error: 'Erro do servidor' });
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    });
});
// Rota para obter todos os inquéritos de um utente específico - GET http://localhost:8080/med/Utentes/:idUtente/Inqueritos
router.get('/Utentes/:idUtente/Inqueritos', function (req, res) {
    return __awaiter(this, void 0, void 0, function () {
        var idUtente, utente, inqueritos, err_2;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 3, , 4]);
                    idUtente = req.params.idUtente;
                    return [4 /*yield*/, utenteModel.findById(idUtente)];
                case 1:
                    utente = _a.sent();
                    if (!utente) {
                        return [2 /*return*/, res.status(404).json({ message: 'Utente não encontrado.' })];
                    }
                    return [4 /*yield*/, inqueritoModel.find({ utente: idUtente })];
                case 2:
                    inqueritos = _a.sent();
                    if (!inqueritos || inqueritos.length === 0) {
                        return [2 /*return*/, res.status(404).json({ message: 'Inquéritos não encontrados para este utente.' })];
                    }
                    res.status(200).json({ inqueritos: inqueritos });
                    return [3 /*break*/, 4];
                case 3:
                    err_2 = _a.sent();
                    console.error('Erro ao obter os inquéritos:', err_2);
                    res.status(500).json({ error: 'Erro do servidor' });
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    });
});
// Rota para obter um inquérito específico de um utente - GET http://localhost:8080/med/Utentes/:idUtente/Inqueritos/:idInquerito
router.get('/Utentes/:idUtente/Inqueritos/:idInquerito', VerifyToken, function (req, res) {
    return __awaiter(this, void 0, void 0, function () {
        var idUtente, idInquerito, utente, inquerito, err_3;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 3, , 4]);
                    idUtente = req.params.idUtente;
                    idInquerito = req.params.idInquerito;
                    return [4 /*yield*/, utenteModel.findById(idUtente).exec()];
                case 1:
                    utente = _a.sent();
                    if (!utente) {
                        return [2 /*return*/, res.status(404).json({ error: 'Utente não encontrado' })];
                    }
                    return [4 /*yield*/, inqueritoModel.findOne({ _id: idInquerito, utente: idUtente })];
                case 2:
                    inquerito = _a.sent();
                    if (!inquerito) {
                        return [2 /*return*/, res.status(404).json({ error: 'Inquérito não encontrado ou não associado a este utente' })];
                    }
                    res.status(200).json({ inquerito: inquerito });
                    return [3 /*break*/, 4];
                case 3:
                    err_3 = _a.sent();
                    console.error('Erro ao obter o inquérito:', err_3);
                    res.status(500).json({ error: 'Erro do servidor' });
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    });
});
module.exports = router;
