import express = require('express');
import mongoose = require('mongoose');
import jwt = require('jsonwebtoken');
import bcrypt = require('bcryptjs');
import bodyParser = require("body-parser");
import { Console } from 'console';


var alertaModel = require("../models/Alerta");
var inqueritoModel = require("../models/Inquerito");
var medicoModel = require("../models/Medico");
var utenteModel = require("../models/Utente");
var VerifyToken = require("../auth/VerifyToken");

var router = express.Router();


async function generateAlert(probabilidade_Final: number): Promise<string> {
    const marginError = 0.00001;
    if (probabilidade_Final > 200) {
        return 'Atenção. Risco muito elevado de cancro da mama! Consultar um médico imediatamente para avaliação e orientação.'
    }else if (probabilidade_Final > 35) {
        return 'Alta probabilidade de cancro da mama. Necessário acompanhamento imediato.';
    } else if (probabilidade_Final > 20) {
        return 'Probabilidade moderada de cancro da mama. Recomenda-se monitoramento regular.';
    } else if (probabilidade_Final > 10) {
        return 'Baixa probabilidade de cancro da mama. Sugerem-se apenas cuidados preventivos.';
    } else if (Math.abs(probabilidade_Final) < marginError) {
        return 'Sugere-se novo preenchimento do inquérito.';
    } else {
        return 'Probabilidade de cancro da mama é mínima. Nenhum alerta necessário.';
    }
}


// Rota para criar alertas - POST http://localhost:8080/med/Register/Alerta
router.post('/Register/Alerta', async (req, res) => {
    try {
        const { inquerito: idInquerito, medico: idMedico } = req.body;

        // Imprimir o ID do inquérito e do médico recebidos
        console.log('ID do inquérito recebido:', idInquerito);
        console.log('ID do médico recebido:', idMedico);

        const inquerito = await inqueritoModel.findById(idInquerito).exec();

        if (!inquerito) {
            return res.status(404).json({ message: 'Inquérito não encontrado.' });
        }

        // Pegando o campo correto do modelo
        const { utente, probabilidade_Final } = inquerito;

        // Imprimir a probabilidade final
        console.log('Probabilidade Final do Inquérito:', probabilidade_Final);

        // Gerar alerta com base na probabilidade final
        const alertText = await generateAlert(probabilidade_Final);

        // Encontrar o utente através do inquérito
        const utenteDoc = await utenteModel.findById(utente).exec();

        if (!utenteDoc) {
            return res.status(404).json({ message: 'Utente não encontrado.' });
        }

        const medico = await medicoModel.findById(idMedico).exec();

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

        await newAlerta.save();

        // Retornar o alerta salvo na resposta
        res.status(201).json({ message: 'Alerta registrado com sucesso!', alerta: newAlerta });
    } catch (error) {
        console.error('Erro ao registrar o alerta:', error);
        res.status(500).json({ message: 'Erro do servidor ao registrar o alerta' });
    }
});


//Todos os alertas de um médico
//GET http://localhost:8080/med/ListaAlertas/:idMedico
router.get('/ListaAlertas/:idMedico', async function (req, res) {

    const idMedico = req.params.idMedico;

    try {

        const alertas = await alertaModel.find({ medico: idMedico });
        if (!alertas || alertas.length === 0) {
            return res.status(404).json({ message: 'Não foram encontrados alertas para este médico.' });
        }

        res.json(alertas);
    } catch (error) {
        console.error('Erro ao obter os alertas deste médico:', error);
        res.status(500).json({ message: 'Erro do servidor.' });
    }

});







module.exports = router;