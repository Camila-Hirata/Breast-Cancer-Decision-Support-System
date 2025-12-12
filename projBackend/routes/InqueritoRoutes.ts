import express = require('express');
import mongoose = require('mongoose');
import jwt = require('jsonwebtoken');
import bcrypt = require('bcryptjs');
import bodyParser = require('body-parser');

var inqueritoModel = require('../models/Inquerito');
const VerifyToken = require('../auth/VerifyToken');
var utenteModel = require('../models/Utente');


var router = express.Router();

// Criar um novo inquérito - POST http://localhost:8080/med/Utentes/:idUtente/Inqueritos
router.post('/Utentes/:idUtente/Inqueritos', async function(req, res) {
    try {
        const idUtente = req.params.idUtente;
        let { data, respostasInquerito } = req.body;

        // Log para verificar os dados recebidos
        //console.log("Recebido:", req.body);

        // Convertendo as datas para ISO 8601
        data = new Date(data).toISOString();
        if (respostasInquerito.InfoPessoal.dataNascimento) {
            respostasInquerito.InfoPessoal.dataNascimento = new Date(respostasInquerito.InfoPessoal.dataNascimento).toISOString();
        }

        // Verifique se o utente existe antes de criar o inquérito
        const utente = await utenteModel.findById(idUtente).exec();
        if (!utente) {
            return res.status(404).json({ message: 'Utente não encontrado.' });
        }

        // Verifique se o utente está ativo (estado diferente de 0)
        /*if (utente.estado === 0) {
            return res.status(403).json({ message: 'O utente não está ativo.' });
        }*/

        const newInquerito = new inqueritoModel({
            utente: idUtente, 
            data,
            respostasInquerito,
        });
        
        console.log("A guardar...");
         // Salvando o novo inquérito e aguardando a conclusão
        await newInquerito.save(); // Aqui é onde o middleware é acionado antes de salvar

        res.status(201).json({ message: 'Inquérito criado com sucesso!', inquerito: newInquerito });

    } catch (err) {
        console.error('Erro ao criar inquérito:', err);
        res.status(500).json({ error: 'Erro do servidor' });
    }
});




// Rota para obter todos os inquéritos de um utente específico - GET http://localhost:8080/med/Utentes/:idUtente/Inqueritos
router.get('/Utentes/:idUtente/Inqueritos', async function(req, res) {
    try {
        const idUtente = req.params.idUtente;
        
        // Verificar se o utente existe
        const utente = await utenteModel.findById(idUtente);
        if (!utente) {
            return res.status(404).json({ message: 'Utente não encontrado.' });
        }
        
        // Encontrar os inquéritos associados ao utente com o ID especificado
        const inqueritos = await inqueritoModel.find({ utente: idUtente });

        if (!inqueritos || inqueritos.length === 0) {
            return res.status(404).json({ message: 'Inquéritos não encontrados para este utente.' });
        }

        res.status(200).json({ inqueritos });
    } catch (err) {
        console.error('Erro ao obter os inquéritos:', err);
        res.status(500).json({ error: 'Erro do servidor' });
    }
});

// Rota para obter um inquérito específico de um utente - GET http://localhost:8080/med/Utentes/:idUtente/Inqueritos/:idInquerito
router.get('/Utentes/:idUtente/Inqueritos/:idInquerito', VerifyToken, async function(req, res) {
    try {
        const idUtente = req.params.idUtente;
        const idInquerito = req.params.idInquerito;
        
        // Verificar se o utente existe
        const utente = await utenteModel.findById(idUtente).exec();
        if (!utente) {
            return res.status(404).json({ error: 'Utente não encontrado' });
        }

        // Verificar se o inquérito está associado ao utente especificado
        const inquerito = await inqueritoModel.findOne({ _id: idInquerito, utente: idUtente });

        if (!inquerito) {
            return res.status(404).json({ error: 'Inquérito não encontrado ou não associado a este utente' });
        }

        res.status(200).json({ inquerito });
    } catch (err) {
        console.error('Erro ao obter o inquérito:', err);
        res.status(500).json({ error: 'Erro do servidor' });
    }
});
module.exports = router;
