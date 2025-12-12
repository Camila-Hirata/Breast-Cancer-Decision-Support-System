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
var jwt = require("jsonwebtoken");
// Importar os modelos
var UtilizadorModel = require('../models/Utilizador');
var UtenteModel = require('../models/Utente');
var MedicoModel = require('../models/Medico');
var VerifyToken = require('../auth/VerifyToken');
var router = express.Router();
// rota para testar - GET http://localhost:8080/med)
router.get('/', function (req, res) {
    res.json({ message: 'Bem vindo ao Doctor-Ally!' });
});
// Rota para registar um utilizador - POST http://localhost:8080/med/Register/Utilizador
router.post('/Register/Utilizador', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, name_1, palavraPasse, email, isAdmin, newUtilizador, err_1;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 2, , 3]);
                _a = req.body, name_1 = _a.name, palavraPasse = _a.palavraPasse, email = _a.email, isAdmin = _a.isAdmin;
                newUtilizador = new UtilizadorModel({
                    name: name_1,
                    palavraPasse: palavraPasse,
                    email: email,
                    isAdmin: isAdmin
                });
                // Gravar o utilizador na base de dados
                return [4 /*yield*/, newUtilizador.save()];
            case 1:
                // Gravar o utilizador na base de dados
                _b.sent();
                res.status(201).json({ message: 'Utilizador registado com sucesso!', utilizador: newUtilizador });
                return [3 /*break*/, 3];
            case 2:
                err_1 = _b.sent();
                res.status(500).json({ error: 'Erro do servidor' });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
// Rota para registar um médico - POST http://localhost:8080/med/Register/Medico
router.post('/Register/Medico', function (req, res) {
    return __awaiter(this, void 0, void 0, function () {
        var _a, especialidade, utilizador, estado, newMedico, err_2;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _b.trys.push([0, 2, , 3]);
                    _a = req.body, especialidade = _a.especialidade, utilizador = _a.utilizador, estado = _a.estado;
                    newMedico = new MedicoModel({
                        especialidade: especialidade,
                        utilizador: utilizador,
                        estado: estado
                    });
                    // Gravar o novo médico na base de dados
                    return [4 /*yield*/, newMedico.save()];
                case 1:
                    // Gravar o novo médico na base de dados
                    _b.sent();
                    res.status(201).json({ message: 'Médico registado com sucesso!', medico: newMedico });
                    return [3 /*break*/, 3];
                case 2:
                    err_2 = _b.sent();
                    res.status(500).json({ error: 'Erro do servidor' });
                    return [3 /*break*/, 3];
                case 3: return [2 /*return*/];
            }
        });
    });
});
// Rota para registar um utente - POST http://localhost:8080/med/Register/Utente
router.post('/Register/Utente', function (req, res) {
    return __awaiter(this, void 0, void 0, function () {
        var _a, medico, utilizador, estado, newUtente, err_3;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _b.trys.push([0, 2, , 3]);
                    _a = req.body, medico = _a.medico, utilizador = _a.utilizador, estado = _a.estado;
                    newUtente = new UtenteModel({
                        medico: medico,
                        utilizador: utilizador,
                        estado: estado
                    });
                    // Gravar o novo paciente na base de dados
                    return [4 /*yield*/, newUtente.save()];
                case 1:
                    // Gravar o novo paciente na base de dados
                    _b.sent();
                    res.status(201).json({ message: 'Utente registado com sucesso!', utente: newUtente });
                    return [3 /*break*/, 3];
                case 2:
                    err_3 = _b.sent();
                    res.status(500).json({ error: 'Erro do servidor' });
                    return [3 /*break*/, 3];
                case 3: return [2 /*return*/];
            }
        });
    });
});
// Rota para atualizar um utilizador - PUT http://localhost:8080/med/Utilizador/:utilizadorId
router.put('/Utilizador/:utilizadorId', function (req, res) {
    return __awaiter(this, void 0, void 0, function () {
        var utilizadorId, utilizador, _a, name_2, email, isAdmin, palavraPasse, err_4;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _b.trys.push([0, 3, , 4]);
                    utilizadorId = req.params.utilizadorId;
                    return [4 /*yield*/, UtilizadorModel.findById(utilizadorId)];
                case 1:
                    utilizador = _b.sent();
                    if (!utilizador) {
                        return [2 /*return*/, res.status(404).json({ error: 'Utilizador não encontrado.' })];
                    }
                    _a = req.body, name_2 = _a.name, email = _a.email, isAdmin = _a.isAdmin, palavraPasse = _a.palavraPasse;
                    utilizador.name = name_2;
                    utilizador.email = email;
                    utilizador.isAdmin = isAdmin;
                    utilizador.palavraPasse = palavraPasse;
                    // Salvar o utilizador atualizado no banco de dados
                    return [4 /*yield*/, utilizador.save()];
                case 2:
                    // Salvar o utilizador atualizado no banco de dados
                    _b.sent();
                    // Retornar o utilizador atualizado como resposta
                    res.status(200).json({ message: 'Utilizador atualizado com sucesso!', utilizador: utilizador });
                    return [3 /*break*/, 4];
                case 3:
                    err_4 = _b.sent();
                    // Em caso de erro, retornar um erro do servidor
                    console.error('Erro ao atualizar utilizador:', err_4);
                    res.status(500).json({ error: 'Erro do servidor' });
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    });
});
// Rota para alterar utente - PUT http://localhost:8080/med/Utente/:idUtente
router.put('/Utente/:idUtente', function (req, res) {
    return __awaiter(this, void 0, void 0, function () {
        var idUtente, utente, _a, idMedico, idUtilizador, estado, err_5;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _b.trys.push([0, 3, , 4]);
                    idUtente = req.params.idUtente;
                    return [4 /*yield*/, UtenteModel.findById(idUtente)];
                case 1:
                    utente = _b.sent();
                    if (!utente) {
                        return [2 /*return*/, res.status(404).json({ error: 'Utente não encontrado.' })];
                    }
                    _a = req.body, idMedico = _a.medico, idUtilizador = _a.utilizador, estado = _a.estado;
                    if (
                    //idMedico !== utente.medico.toString() ||
                    //permite mudar de médico
                    idUtilizador !== utente.utilizador.toString()) {
                        return [2 /*return*/, res.status(400).json({ error: 'Os IDs fornecidos não correspondem à recomendação especificada.' })];
                    }
                    // Atualizar os campos do utente com os dados fornecidos
                    utente.estado = estado;
                    utente.medico = idMedico;
                    // Salvar o utente atualizada no banco de dados
                    return [4 /*yield*/, utente.save()];
                case 2:
                    // Salvar o utente atualizada no banco de dados
                    _b.sent();
                    // Retornar a recomendação atualizada como resposta
                    res.status(200).json({ message: 'Utente atualizado com sucesso!', utente: utente });
                    return [3 /*break*/, 4];
                case 3:
                    err_5 = _b.sent();
                    // Em caso de erro, retornar um erro do servidor
                    console.error('Erro ao atualizar utente:', err_5);
                    res.status(500).json({ error: 'Erro do servidor' });
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    });
});
// Rota para alterar medico - PUT http://localhost:8080/med/Medico/:idMedico
router.put('/Medico/:idMedico', function (req, res) {
    return __awaiter(this, void 0, void 0, function () {
        var idMedico, medico, _a, idUtilizador, especialidade, estado, err_6;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _b.trys.push([0, 3, , 4]);
                    idMedico = req.params.idMedico;
                    return [4 /*yield*/, MedicoModel.findById(idMedico)];
                case 1:
                    medico = _b.sent();
                    if (!medico) {
                        return [2 /*return*/, res.status(404).json({ error: 'Medico não encontrado.' })];
                    }
                    _a = req.body, idUtilizador = _a.utilizador, especialidade = _a.especialidade, estado = _a.estado;
                    if (idUtilizador !== medico.utilizador.toString()) {
                        return [2 /*return*/, res.status(400).json({ error: 'Os IDs fornecidos não correspondem à recomendação especificada.' })];
                    }
                    // Atualizar os campos do utente com os dados fornecidos
                    medico.estado = estado;
                    medico.especialidade = especialidade;
                    // Salvar o utente atualizada no banco de dados
                    return [4 /*yield*/, medico.save()];
                case 2:
                    // Salvar o utente atualizada no banco de dados
                    _b.sent();
                    // Retornar a recomendação atualizada como resposta
                    res.status(200).json({ message: 'Médico atualizado com sucesso!', medico: medico });
                    return [3 /*break*/, 4];
                case 3:
                    err_6 = _b.sent();
                    // Em caso de erro, retornar um erro do servidor
                    console.error('Erro ao atualizar utente:', err_6);
                    res.status(500).json({ error: 'Erro do servidor' });
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    });
});
// Rota para realizar o login (todos os utilizadores) - POST http://localhost:8080/med/login -- NOVA ROTA
router.post('/login', function (req, res) {
    return __awaiter(this, void 0, void 0, function () {
        var utilizador, payload, token, medico, utente, utilizadorTipo, err_7;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 4, , 5]);
                    return [4 /*yield*/, UtilizadorModel.findOne({ email: req.body.email, palavraPasse: req.body.palavraPasse }).exec()];
                case 1:
                    utilizador = _a.sent();
                    if (!utilizador) {
                        return [2 /*return*/, res.status(401).json({ success: false, message: 'utilizador não encontrado!' })];
                    }
                    payload = { utilizador: utilizador.email, utilizadorId: utilizador._id, isAdmin: utilizador.isAdmin };
                    token = jwt.sign(payload, 'InfMed_20232024', { expiresIn: 86400 });
                    return [4 /*yield*/, MedicoModel.findOne({ utilizador: utilizador._id }).exec()];
                case 2:
                    medico = _a.sent();
                    return [4 /*yield*/, UtenteModel.findOne({ utilizador: utilizador._id }).exec()];
                case 3:
                    utente = _a.sent();
                    utilizadorTipo = medico ? 'medico' : utente ? 'utente' : 'administrador';
                    res.json({
                        success: true,
                        message: 'Token gerado!',
                        token: token,
                        utilizadorId: utilizador._id,
                        utilizadorTipo: utilizadorTipo
                    });
                    return [3 /*break*/, 5];
                case 4:
                    err_7 = _a.sent();
                    console.error('Erro ao realizar login:', err_7);
                    res.status(500).json({ success: false, message: 'Erro do servidor.' });
                    return [3 /*break*/, 5];
                case 5: return [2 /*return*/];
            }
        });
    });
});
router.get('/ListUtentes/:medico_id', function (req, res) {
    return __awaiter(this, void 0, void 0, function () {
        var idMedico, medico, utentes, error_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    idMedico = req.params.medico_id;
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 4, , 5]);
                    return [4 /*yield*/, MedicoModel.findById(idMedico)];
                case 2:
                    medico = _a.sent();
                    if (!medico) {
                        return [2 /*return*/, res.status(404).json({ message: 'Médico não encontrado ou id não corresponde a um médico' })];
                    }
                    return [4 /*yield*/, UtenteModel.find({ medico: idMedico }).exec()];
                case 3:
                    utentes = _a.sent();
                    res.status(201).json({ message: 'Utentes listados com sucesso!', utentes: utentes });
                    return [3 /*break*/, 5];
                case 4:
                    error_1 = _a.sent();
                    console.error('Erro ao obter utentes do médico:', error_1);
                    res.status(500).json({ message: 'Erro do servidor.' });
                    return [3 /*break*/, 5];
                case 5: return [2 /*return*/];
            }
        });
    });
});
// Rota para remover utilizadores da base de dados (apenas o adminsitrador pode aceder a esta rota) - DELETE http://localhost:8080/med/DeleteUtilizador/:utilizador_id
router.delete('/DeleteUtilizador/:utilizador_id', VerifyToken, function (req, res) {
    return __awaiter(this, void 0, void 0, function () {
        var deletedUtilizador, error_2;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, hasRole(req.user, 'Administrador', res)];
                case 1:
                    if (!_a.sent()) return [3 /*break*/, 6];
                    _a.label = 2;
                case 2:
                    _a.trys.push([2, 4, , 5]);
                    return [4 /*yield*/, UtilizadorModel.findByIdAndDelete(req.params.utilizador_id)];
                case 3:
                    deletedUtilizador = _a.sent();
                    if (!deletedUtilizador) {
                        return [2 /*return*/, res.status(404).json({ message: 'Utilizador não encontrado' })];
                    }
                    res.json({ message: 'Utilizador removido com sucesso' });
                    return [3 /*break*/, 5];
                case 4:
                    error_2 = _a.sent();
                    console.error('Erro ao remover utilizador:', error_2);
                    res.status(500).json({ message: 'Erro do servidor.' });
                    return [3 /*break*/, 5];
                case 5: return [3 /*break*/, 7];
                case 6: return [2 /*return*/, res.status(403).send({ auth: false, token: null, message: 'Não tem autorização!' })];
                case 7: return [2 /*return*/];
            }
        });
    });
});
// Rota para listar todos os utilizadores - GET http://localhost:8080/med/ListUtilizadores
router.get('/ListUtilizadores', function (req, res) {
    return __awaiter(this, void 0, void 0, function () {
        var utilizadores, error_3;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    console.log('Requisição para listar todos os utilizadores');
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, UtilizadorModel.find().exec()];
                case 2:
                    utilizadores = _a.sent();
                    if (utilizadores.length === 0) {
                        console.log('Nenhum utilizador encontrado.');
                        return [2 /*return*/, res.status(404).json({ message: 'Nenhum utilizador encontrado.' })];
                    }
                    console.log('Utilizadores encontrados:', utilizadores);
                    res.json(utilizadores);
                    return [3 /*break*/, 4];
                case 3:
                    error_3 = _a.sent();
                    console.error('Erro ao buscar utilizadores:', error_3);
                    res.status(500).json({ message: 'Erro do servidor!' });
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    });
});
// Rota para obter o utilizador a partir do seu ID -- NOVA ROTA 
//GET http://localhost:8080/med/Utilizadores/:utilizadorId
router.get('/Utilizadores/:utilizadorId', VerifyToken, function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var utilizador, err_8;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, UtilizadorModel.findOne({ _id: req.params.utilizadorId }).exec()];
            case 1:
                utilizador = _a.sent();
                if (!utilizador) {
                    return [2 /*return*/, res.status(404).json({ message: 'Utilizador não encontrado.' })];
                }
                res.json({ utilizador: utilizador });
                return [3 /*break*/, 3];
            case 2:
                err_8 = _a.sent();
                console.error('Erro ao obter o utilizador:', err_8);
                res.status(500).json({ message: 'Erro do servidor.' });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
router.get('/ListMedicos', function (req, res) {
    return __awaiter(this, void 0, void 0, function () {
        var medicos, error_4;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    console.log('Requisição para listar todos os médicos:', req.medico);
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, MedicoModel.find().exec()];
                case 2:
                    medicos = _a.sent();
                    if (medicos.length === 0) {
                        console.log('Nenhum médico encontrado.');
                        return [2 /*return*/, res.status(404).json({ message: 'Nenhum médico encontrado.' })];
                    }
                    console.log('Médicos encontrados:', medicos);
                    res.json(medicos);
                    return [3 /*break*/, 4];
                case 3:
                    error_4 = _a.sent();
                    console.error('Erro ao buscar médicos:', error_4);
                    res.status(500).json({ message: 'Erro do servidor!' });
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    });
});
// Rota para obter o utente a partir do seu ID do utilizador -- NOVA ROTA
//GET http://localhost:8080/med/utentes/utilizadores/:utilizadorId
router.get('/utentes/utilizadores/:utilizadorId', VerifyToken, function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var utente, err_9;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, UtenteModel.findOne({ utilizador: req.params.utilizadorId }).exec()];
            case 1:
                utente = _a.sent();
                if (!utente) {
                    return [2 /*return*/, res.status(404).json({ message: 'Utente não encontrado.' })];
                }
                res.json({ utente: utente });
                return [3 /*break*/, 3];
            case 2:
                err_9 = _a.sent();
                console.error('Erro ao obter o paciente:', err_9);
                res.status(500).json({ message: 'Erro do servidor.' });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
// Rota para obter o ID do médico a partir do ID do utilizador -- NOVA ROTA
//GET http://localhost:8080/med/medicos/utilizador/:utilizadorId
router.get('/medicos/utilizador/:utilizadorId', VerifyToken, function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var medico, err_10;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, MedicoModel.findOne({ utilizador: req.params.utilizadorId }).exec()];
            case 1:
                medico = _a.sent();
                if (!medico) {
                    return [2 /*return*/, res.status(404).json({ message: 'Médico não encontrado.' })];
                }
                //Aqui tá a mostrar tanto o id do médico quanto as outras info dele
                res.json({ medicoId: medico._id, medico: medico });
                return [3 /*break*/, 3];
            case 2:
                err_10 = _a.sent();
                console.error('Erro ao obter o médico:', err_10);
                res.status(500).json({ message: 'Erro do servidor.' });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
//GET http://localhost:8080/med/medicos/utilizador_name/:utilizadorId
router.get('/medicos/utilizador_name/:idMedico', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var idMedico, medico, err_11;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                idMedico = req.params.idMedico;
                return [4 /*yield*/, MedicoModel.findById(idMedico)];
            case 1:
                medico = _a.sent();
                if (!medico) {
                    return [2 /*return*/, res.status(404).json({ message: 'Médico não encontrado.' })];
                }
                //Aqui tá a mostrar tanto o id do médico quanto as outras info dele
                res.json({ medicoId: medico._id, medico: medico });
                return [3 /*break*/, 3];
            case 2:
                err_11 = _a.sent();
                console.error('Erro ao obter o médico:', err_11);
                res.status(500).json({ message: 'Erro do servidor.' });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
// Obter o nome e email do paciente a partir do seu ID de paciente -- NOVA ROTA
//GET http://localhost:8080/med/utentes/:utenteId
router.get('/utentes/:utenteId', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var utente, err_12;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, UtenteModel.findOne({ _id: req.params.utenteId })
                        .populate('utilizador')
                        .populate('medico')
                        .exec()];
            case 1:
                utente = _a.sent();
                if (!utente) {
                    return [2 /*return*/, res.status(404).json({ message: 'Utente não encontrado.' })];
                }
                res.json({ utente: utente });
                return [3 /*break*/, 3];
            case 2:
                err_12 = _a.sent();
                console.error('Erro ao obter o utente:', err_12);
                res.status(500).json({ message: 'Erro do servidor.' });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
//!!! NOVO
// Obter o medico a partir do seu ID de medico -- NOVA ROTA
//GET http://localhost:8080/med/utentes/:utenteId
router.get('/medicos/:medicoId', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var medico, err_13;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, MedicoModel.findOne({ _id: req.params.medicoId })
                        .populate('utilizador')
                        .exec()];
            case 1:
                medico = _a.sent();
                if (!medico) {
                    return [2 /*return*/, res.status(404).json({ message: 'Médico não encontrado.' })];
                }
                res.json({ medico: medico });
                return [3 /*break*/, 3];
            case 2:
                err_13 = _a.sent();
                console.error('Erro ao obter o médico:', err_13);
                res.status(500).json({ message: 'Erro do servidor.' });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
router.get('/ListUtentes', function (req, res) {
    return __awaiter(this, void 0, void 0, function () {
        var utentes, error_5;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    console.log('Requisição para listar todos os utentes:', req.utente);
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, UtenteModel.find().exec()];
                case 2:
                    utentes = _a.sent();
                    if (utentes.length === 0) {
                        console.log('Nenhum utente encontrado.');
                        return [2 /*return*/, res.status(404).json({ message: 'Nenhum utente encontrado.' })];
                    }
                    console.log('Utentes encontrados:', utentes);
                    res.json(utentes);
                    return [3 /*break*/, 4];
                case 3:
                    error_5 = _a.sent();
                    console.error('Erro ao buscar utentes:', error_5);
                    res.status(500).json({ message: 'Erro do servidor!' });
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    });
});
function hasRole(utilizadorEmail, role, res) {
    return __awaiter(this, void 0, void 0, function () {
        var utilizador;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    console.log('Verificando papel do utilizador:', utilizadorEmail, 'para o papel:', role);
                    return [4 /*yield*/, UtilizadorModel.findOne({ email: utilizadorEmail }).exec()];
                case 1:
                    utilizador = _a.sent();
                    console.log('Utilizador encontrado:', utilizador);
                    if (!utilizador) {
                        console.log('Utilizador não encontrado.');
                        res.json({ success: false, message: 'Falha na autenticação.' });
                        return [2 /*return*/, false];
                    }
                    else {
                        ((role === 'administrador' && utilizador.isAdmin) ||
                            (role === 'medico' && !utilizador.isAdmin));
                        console.log('Utilizador tem permissão de', role);
                        return [2 /*return*/, true];
                    }
                    return [2 /*return*/, false];
            }
        });
    });
}
module.exports = router;
