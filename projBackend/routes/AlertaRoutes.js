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
var alertaModel = require("../models/Alerta");
var inqueritoModel = require("../models/Inquerito");
var medicoModel = require("../models/Medico");
var utenteModel = require("../models/Utente");
var VerifyToken = require("../auth/VerifyToken");
var router = express.Router();
function generateAlert(probabilidade_Final) {
    return __awaiter(this, void 0, void 0, function () {
        var marginError;
        return __generator(this, function (_a) {
            marginError = 0.00001;
            if (probabilidade_Final > 200) {
                return [2 /*return*/, 'Atenção. Risco muito elevado de cancro da mama! Consultar um médico imediatamente para avaliação e orientação.'];
            }
            else if (probabilidade_Final > 35) {
                return [2 /*return*/, 'Alta probabilidade de cancro da mama. Necessário acompanhamento imediato.'];
            }
            else if (probabilidade_Final > 20) {
                return [2 /*return*/, 'Probabilidade moderada de cancro da mama. Recomenda-se monitoramento regular.'];
            }
            else if (probabilidade_Final > 10) {
                return [2 /*return*/, 'Baixa probabilidade de cancro da mama. Sugerem-se apenas cuidados preventivos.'];
            }
            else if (Math.abs(probabilidade_Final) < marginError) {
                return [2 /*return*/, 'Sugere-se novo preenchimento do inquérito.'];
            }
            else {
                return [2 /*return*/, 'Probabilidade de cancro da mama é mínima. Nenhum alerta necessário.'];
            }
            return [2 /*return*/];
        });
    });
}
// Rota para criar alertas - POST http://localhost:8080/med/Register/Alerta
router.post('/Register/Alerta', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, idInquerito, idMedico, inquerito, utente, probabilidade_Final, alertText, utenteDoc, medico, newAlerta, error_1;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 6, , 7]);
                _a = req.body, idInquerito = _a.inquerito, idMedico = _a.medico;
                // Imprimir o ID do inquérito e do médico recebidos
                console.log('ID do inquérito recebido:', idInquerito);
                console.log('ID do médico recebido:', idMedico);
                return [4 /*yield*/, inqueritoModel.findById(idInquerito).exec()];
            case 1:
                inquerito = _b.sent();
                if (!inquerito) {
                    return [2 /*return*/, res.status(404).json({ message: 'Inquérito não encontrado.' })];
                }
                utente = inquerito.utente, probabilidade_Final = inquerito.probabilidade_Final;
                // Imprimir a probabilidade final
                console.log('Probabilidade Final do Inquérito:', probabilidade_Final);
                return [4 /*yield*/, generateAlert(probabilidade_Final)];
            case 2:
                alertText = _b.sent();
                return [4 /*yield*/, utenteModel.findById(utente).exec()];
            case 3:
                utenteDoc = _b.sent();
                if (!utenteDoc) {
                    return [2 /*return*/, res.status(404).json({ message: 'Utente não encontrado.' })];
                }
                return [4 /*yield*/, medicoModel.findById(idMedico).exec()];
            case 4:
                medico = _b.sent();
                if (!medico) {
                    return [2 /*return*/, res.status(404).json({ message: 'Médico não encontrado.' })];
                }
                newAlerta = new alertaModel({
                    medico: medico._id,
                    inquerito: inquerito._id,
                    data: new Date(),
                    textoAlerta: alertText
                });
                return [4 /*yield*/, newAlerta.save()];
            case 5:
                _b.sent();
                // Retornar o alerta salvo na resposta
                res.status(201).json({ message: 'Alerta registrado com sucesso!', alerta: newAlerta });
                return [3 /*break*/, 7];
            case 6:
                error_1 = _b.sent();
                console.error('Erro ao registrar o alerta:', error_1);
                res.status(500).json({ message: 'Erro do servidor ao registrar o alerta' });
                return [3 /*break*/, 7];
            case 7: return [2 /*return*/];
        }
    });
}); });
//Todos os alertas de um médico
//GET http://localhost:8080/med/ListaAlertas/:idMedico
router.get('/ListaAlertas/:idMedico', function (req, res) {
    return __awaiter(this, void 0, void 0, function () {
        var idMedico, alertas, error_2;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    idMedico = req.params.idMedico;
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, alertaModel.find({ medico: idMedico })];
                case 2:
                    alertas = _a.sent();
                    if (!alertas || alertas.length === 0) {
                        return [2 /*return*/, res.status(404).json({ message: 'Não foram encontrados alertas para este médico.' })];
                    }
                    res.json(alertas);
                    return [3 /*break*/, 4];
                case 3:
                    error_2 = _a.sent();
                    console.error('Erro ao obter os alertas deste médico:', error_2);
                    res.status(500).json({ message: 'Erro do servidor.' });
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    });
});
module.exports = router;
