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
const jwt = require("jsonwebtoken");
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
router.post('/Register/Utilizador', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { name, palavraPasse, email, estado, isAdmin } = req.body;
        //Extrair as variáveis do corpo da requisição
        // Criar uma nova instância do utilizador recorrendo ao modelo
        var newUtilizador = new UtilizadorModel({
            name,
            palavraPasse,
            email,
            estado,
            isAdmin
        });
        // Gravar o utilizador na base de dados
        yield newUtilizador.save();
        res.status(201).json({ message: 'Utilizador registado com sucesso!', utilizador: newUtilizador });
    }
    catch (err) {
        res.status(500).json({ error: 'Erro do servidor' });
    }
}));
// Rota para registar um médico - POST http://localhost:8080/med/Register/Medico
router.post('/Register/Medico', function (req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const { especialidade, utilizador } = req.body;
            // Criar uma nova instância do médico recorrendo ao modelo
            var newMedico = new MedicoModel({
                especialidade,
                utilizador
            });
            // Gravar o novo médico na base de dados
            yield newMedico.save();
            res.status(201).json({ message: 'Médico registado com sucesso!', medico: newMedico });
        }
        catch (err) {
            res.status(500).json({ error: 'Erro do servidor' });
        }
    });
});
// Rota para registar um utente - POST http://localhost:8080/med/Register/Utente
router.post('/Register/Utente', function (req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const { medico, utilizador } = req.body;
            // Criar uma nova instância do paciente recorrendo ao modelo
            var newUtente = new UtenteModel({
                medico,
                utilizador
            });
            // Gravar o novo paciente na base de dados
            yield newUtente.save();
            res.status(201).json({ message: 'Utente registado com sucesso!', utente: newUtente });
        }
        catch (err) {
            res.status(500).json({ error: 'Erro do servidor' });
        }
    });
});
// Rota para realizar o login (todos os utilizadores) - POST http://localhost:8080/med/login -- NOVA ROTA
router.post('/login', function (req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const utilizador = yield UtilizadorModel.findOne({ email: req.body.email, password: req.body.password }).exec();
            if (!utilizador) {
                return res.status(401).json({ success: false, message: 'utilizador não encontrado!' });
            }
            const payload = { utilizador: utilizador.email, utilizadorId: utilizador._id, isAdmin: utilizador.isAdmin };
            const token = jwt.sign(payload, 'InfMed_20232024', { expiresIn: 86400 });
            // Determine the user type
            const medico = yield MedicoModel.findOne({ utilizador: utilizador._id }).exec();
            const utente = yield UtenteModel.findOne({ utilizador: utilizador._id }).exec();
            const utilizadorTipo = medico ? 'Medico' : utente ? 'Utente' : 'Administrador';
            res.json({
                success: true,
                message: 'Token gerado!',
                token: token,
                utilizadorId: utilizador._id,
                utilizadorTipo: utilizadorTipo
            });
        }
        catch (err) {
            console.error('Erro ao realizar login:', err);
            res.status(500).json({ success: false, message: 'Erro do servidor.' });
        }
    });
});
// Rota para o médico visualizar a informação dos seus pacientes - GET http://localhost:8080/med/ListUtentes/:idMedico
router.get('/ListUtentes/:medico_id', VerifyToken, function (req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        const idMedico = req.params.medico_id;
        try {
            const medico = yield MedicoModel.findById(idMedico);
            if (!medico) {
                return res.status(404).json({ message: 'Médico não encontrado ou id não corresponde a um médico' });
            }
            // Encontrar os utentes daquele médico.
            const utentes = yield UtenteModel.find({ medico: idMedico }).exec();
            res.status(201).json({ message: 'Utentes listados com sucesso!', utentes: utentes });
        }
        catch (error) {
            console.error('Erro ao obter utentes do médico:', error);
            res.status(500).json({ message: 'Erro do servidor.' });
        }
    });
});
// Rota para remover utilizadores da base de dados (apenas o adminsitrador pode aceder a esta rota) - DELETE http://localhost:8080/med/DeleteUtilizador/:utilizador_id
router.delete('/DeleteUtilizador/:utilizador_id', VerifyToken, function (req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        if (yield hasRole(req.user, 'Administrador', res)) {
            try {
                const deletedUtilizador = yield UtilizadorModel.findByIdAndDelete(req.params.utilizador_id);
                if (!deletedUtilizador) {
                    return res.status(404).json({ message: 'Utilizador não encontrado' });
                }
                res.json({ message: 'Utilizador removido com sucesso' });
            }
            catch (error) {
                console.error('Erro ao remover utilizador:', error);
                res.status(500).json({ message: 'Erro do servidor.' });
            }
        }
        else {
            return res.status(403).send({ auth: false, token: null, message: 'Não tem autorização!' });
        }
    });
});
// Rota para listar todos os utilizadores - GET http://localhost:8080/med/ListUtilizadores
router.get('/ListUtilizadores', VerifyToken, function (req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        if (yield hasRole(req.user, 'Administrador', res)) {
            try {
                const utilizadores = yield UtilizadorModel.find().exec();
                if (utilizadores.length === 0) {
                    return res.status(404).json({ message: 'Nenhum utilizador encontrado.' });
                }
                res.json(utilizadores);
            }
            catch (error) {
                res.status(500).json({ message: 'Erro do servidor!' });
            }
        }
        else {
            res.status(405).json({ message: 'Não tem permissão!' });
        }
    });
});
/*
// Rota para obter o ID do médico a partir do ID do utilizador -- NOVA ROTA
router.get('/physicians/user/:userId', VerifyToken, async (req, res) => {
  try {
    const physician = await physicianModel.findOne({ user: req.params.userId }).exec();
    if (!physician) {
      return res.status(404).json({ message: 'Médico não encontrado.' });
    }
    console.log(physician);
    res.json({ physician }); // Retorna o objeto physician completo
  } catch (err) {
    console.error('Erro ao obter o médico:', err);
    res.status(500).json({ message: 'Erro do servidor.' });
  }
}); */
// Rota para obter o utilizador a partir do seu ID -- NOVA ROTA
router.get('/Utilizadores/:utilizadorId', VerifyToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const utilizador = yield UtilizadorModel.findOne({ _id: req.params.utilizadorId }).exec();
        if (!utilizador) {
            return res.status(404).json({ message: 'Utilizador não encontrado.' });
        }
        res.json({ utilizador: utilizador });
    }
    catch (err) {
        console.error('Erro ao obter o utilizador:', err);
        res.status(500).json({ message: 'Erro do servidor.' });
    }
}));
// Rota para obter o ID do médico a partir do ID do utilizador -- NOVA ROTA
router.get('/medicos/utilizador/:utilizadorId', VerifyToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const medico = yield MedicoModel.findOne({ user: req.params.utilizadorId }).exec();
        if (!medico) {
            return res.status(404).json({ message: 'Médico não encontrado.' });
        }
        res.json({ medicoId: medico._id });
    }
    catch (err) {
        console.error('Erro ao obter o médico:', err);
        res.status(500).json({ message: 'Erro do servidor.' });
    }
}));
// Rota para obter o uaciente a partir do seu ID do utilizador -- NOVA ROTA
router.get('/utentes/utilizadores/:utilizadorId', VerifyToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const utente = yield UtenteModel.findOne({ user: req.params.utilizadorId }).exec();
        if (!utente) {
            return res.status(404).json({ message: 'Utente não encontrado.' });
        }
        res.json({ utente: utente });
    }
    catch (err) {
        console.error('Erro ao obter o paciente:', err);
        res.status(500).json({ message: 'Erro do servidor.' });
    }
}));
// Obter o nome e email do paciente a partir do seu ID de paciente -- NOVA ROTA
router.get('/utentes/:utenteId', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const utente = yield UtenteModel.findOne({ _id: req.params.utenteId }).populate('Utilizador').exec();
        if (!utente) {
            return res.status(404).json({ message: 'Utente não encontrado.' });
        }
        res.json({ utente: utente, name: utente.utilizador.name, email: utente.utilizador.email });
    }
    catch (err) {
        console.error('Erro ao obter o utente:', err);
        res.status(500).json({ message: 'Erro do servidor.' });
    }
}));
function hasRole(userEmail, role, res) {
    return __awaiter(this, void 0, void 0, function* () {
        const utilizador = yield UtilizadorModel.findOne({ email: userEmail }).exec();
        if (!utilizador) {
            res.json({ success: false, message: 'Falha na autenticação.' });
            return false;
        }
        else {
            if ((role === 'Administrador' && utilizador.isAdmin === true) || (role === 'Medico' && utilizador.isAdmin === false) || (role === 'Utente' && utilizador.isAdmin === false))
                return true;
        }
        return false;
    });
}
module.exports = router;
