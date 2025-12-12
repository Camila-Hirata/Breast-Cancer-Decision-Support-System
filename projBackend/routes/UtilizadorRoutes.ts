import express = require('express');
import mongoose = require('mongoose');
import jwt = require('jsonwebtoken');
import bcrypt = require('bcryptjs');
import bodyParser = require("body-parser");

// Importar os modelos
var UtilizadorModel = require('../models/Utilizador');
var UtenteModel = require('../models/Utente');
var MedicoModel = require('../models/Medico');
var VerifyToken = require('../auth/VerifyToken');

var router = express.Router();

// rota para testar - GET http://localhost:8080/med)
router.get('/', function(req, res) {
  res.json({ message: 'Bem vindo ao Doctor-Ally!' });
});

// Rota para registar um utilizador - POST http://localhost:8080/med/Register/Utilizador
router.post('/Register/Utilizador', async (req, res) => {
    try {
      const {name, palavraPasse, email, isAdmin} = req.body;
      //Extrair as variáveis do corpo da requisição

      // Criar uma nova instância do utilizador recorrendo ao modelo
      var newUtilizador = new UtilizadorModel({
        name,
        palavraPasse,
        email,
        isAdmin
      })

      // Gravar o utilizador na base de dados
        await newUtilizador.save();

        res.status(201).json({ message: 'Utilizador registado com sucesso!', utilizador: newUtilizador });
      } catch (err) {
        res.status(500).json({ error: 'Erro do servidor' });
      }
});


// Rota para registar um médico - POST http://localhost:8080/med/Register/Medico
router.post('/Register/Medico', async function(req, res) {
  try {
    const {especialidade, utilizador, estado} = req.body; 

    // Criar uma nova instância do médico recorrendo ao modelo
    var newMedico = new MedicoModel({
      especialidade,
      utilizador,
      estado
  });

    // Gravar o novo médico na base de dados
    await newMedico.save();

    res.status(201).json({ message: 'Médico registado com sucesso!', medico: newMedico });
  } catch (err) {
    res.status(500).json({ error: 'Erro do servidor' });
  }
});


// Rota para registar um utente - POST http://localhost:8080/med/Register/Utente
router.post('/Register/Utente', async function(req, res) {
    
  try {
    const {medico, utilizador,estado} = req.body; 

    // Criar uma nova instância do paciente recorrendo ao modelo
    var newUtente = new UtenteModel({
      medico,
      utilizador,
      estado
  });


    // Gravar o novo paciente na base de dados
   await newUtente.save();

    res.status(201).json({ message: 'Utente registado com sucesso!', utente: newUtente });
  } catch (err) {
    res.status(500).json({ error: 'Erro do servidor' });
  }
});


// Rota para atualizar um utilizador - PUT http://localhost:8080/med/Utilizador/:utilizadorId
router.put('/Utilizador/:utilizadorId', async function(req, res) {
  try {
    const { utilizadorId } = req.params;

    // Verificar se o utilizador existe
    const utilizador = await UtilizadorModel.findById(utilizadorId);
    if (!utilizador) {
      return res.status(404).json({ error: 'Utilizador não encontrado.' });
    }

    // Atualizar os campos do utilizador com os dados fornecidos
    const { name, email, isAdmin, palavraPasse } = req.body;
    utilizador.name = name;
    utilizador.email = email;
    utilizador.isAdmin = isAdmin;
    utilizador.palavraPasse = palavraPasse;

    // Salvar o utilizador atualizado no banco de dados
    await utilizador.save();

    // Retornar o utilizador atualizado como resposta
    res.status(200).json({ message: 'Utilizador atualizado com sucesso!', utilizador });
  } catch (err) {
    // Em caso de erro, retornar um erro do servidor
    console.error('Erro ao atualizar utilizador:', err);
    res.status(500).json({ error: 'Erro do servidor' });
  }
});



// Rota para alterar utente - PUT http://localhost:8080/med/Utente/:idUtente
router.put('/Utente/:idUtente', async function(req, res) {
  try {
      const { idUtente } = req.params;

      // Verificar se a recomendação existe
      const utente = await UtenteModel.findById(idUtente);
      if (!utente) {
          return res.status(404).json({ error: 'Utente não encontrado.' });
      }

      // Verificar se os IDs de médico, inquérito e utente fornecidos correspondem aos associados ao utente
      const { medico: idMedico, utilizador: idUtilizador, estado } = req.body;
      if (
          //idMedico !== utente.medico.toString() ||
          //permite mudar de médico
          idUtilizador !== utente.utilizador.toString() 
      )
       {
          return res.status(400).json({ error: 'Os IDs fornecidos não correspondem à recomendação especificada.' });
      }

      // Atualizar os campos do utente com os dados fornecidos
      utente.estado = estado;
      utente.medico = idMedico;

      // Salvar o utente atualizada no banco de dados
      await utente.save();

      // Retornar a recomendação atualizada como resposta
      res.status(200).json({ message: 'Utente atualizado com sucesso!', utente });
  } catch (err) {
      // Em caso de erro, retornar um erro do servidor
      console.error('Erro ao atualizar utente:', err);
      res.status(500).json({ error: 'Erro do servidor' });
  }
});



// Rota para alterar medico - PUT http://localhost:8080/med/Medico/:idMedico
router.put('/Medico/:idMedico', async function(req, res) {
  try { 
      const { idMedico } = req.params;

      // Verificar se a recomendação existe
      const medico = await MedicoModel.findById(idMedico);
      if (!medico) {
          return res.status(404).json({ error: 'Medico não encontrado.' });
      }

      // Verificar se os IDs de médico, inquérito e utente fornecidos correspondem aos associados ao utente
      const { utilizador: idUtilizador, especialidade, estado } = req.body;
      if (
          idUtilizador !== medico.utilizador.toString() 
      )
       {
          return res.status(400).json({ error: 'Os IDs fornecidos não correspondem à recomendação especificada.' });
      }

      // Atualizar os campos do utente com os dados fornecidos
      medico.estado = estado;
      medico.especialidade = especialidade

      // Salvar o utente atualizada no banco de dados
      await medico.save();

      // Retornar a recomendação atualizada como resposta
      res.status(200).json({ message: 'Médico atualizado com sucesso!', medico });
  } catch (err) {
      // Em caso de erro, retornar um erro do servidor
      console.error('Erro ao atualizar utente:', err);
      res.status(500).json({ error: 'Erro do servidor' });
  }
});



// Rota para realizar o login (todos os utilizadores) - POST http://localhost:8080/med/login -- NOVA ROTA
router.post('/login', async function(req, res) {
  try {
      const utilizador = await UtilizadorModel.findOne({ email: req.body.email, palavraPasse: req.body.palavraPasse }).exec();

      if (!utilizador) {
          return res.status(401).json({ success: false, message: 'utilizador não encontrado!' });
      }

      const payload = { utilizador: utilizador.email, utilizadorId: utilizador._id, isAdmin: utilizador.isAdmin };
      const token = jwt.sign(payload, 'InfMed_20232024', { expiresIn: 86400 });

      // Determine the user type
      const medico = await MedicoModel.findOne({ utilizador: utilizador._id }).exec();
      const utente = await UtenteModel.findOne({ utilizador: utilizador._id }).exec();
      const utilizadorTipo = medico ? 'medico' : utente ? 'utente' : 'administrador';

      res.json({ 
          success: true, 
          message: 'Token gerado!', 
          token: token, 
          utilizadorId: utilizador._id,
          utilizadorTipo: utilizadorTipo
      });
  } catch (err) {
      console.error('Erro ao realizar login:', err);
      res.status(500).json({ success: false, message: 'Erro do servidor.' });
  }
});
  



    router.get('/ListUtentes/:medico_id',  async function(req, res){
  
      const idMedico = req.params.medico_id;

      try {

          const medico = await MedicoModel.findById(idMedico);
          if (!medico) {
            return res.status(404).json({ message: 'Médico não encontrado ou id não corresponde a um médico' });
          }

          // Encontrar os utentes daquele médico.
          const utentes =  await UtenteModel.find({ medico: idMedico }).exec();
  
          res.status(201).json({ message: 'Utentes listados com sucesso!', utentes: utentes });
        
      } catch (error) {
          console.error('Erro ao obter utentes do médico:', error);
          res.status(500).json({ message: 'Erro do servidor.' });
      }
    
  });


// Rota para remover utilizadores da base de dados (apenas o adminsitrador pode aceder a esta rota) - DELETE http://localhost:8080/med/DeleteUtilizador/:utilizador_id
router.delete('/DeleteUtilizador/:utilizador_id', VerifyToken, async function(req:any, res:any)  {
  if (await hasRole(req.user, 'Administrador', res)) { 
    try {
      const deletedUtilizador = await UtilizadorModel.findByIdAndDelete(req.params.utilizador_id);

      if (!deletedUtilizador) {
        return res.status(404).json({ message: 'Utilizador não encontrado' });
      }

      res.json({ message: 'Utilizador removido com sucesso' });
    } catch (error) {
      console.error('Erro ao remover utilizador:', error);
      res.status(500).json({ message: 'Erro do servidor.' });
    }
  } else {
    return res.status(403).send({ auth: false, token: null, message: 'Não tem autorização!' });
  }
});



// Rota para listar todos os utilizadores - GET http://localhost:8080/med/ListUtilizadores
router.get('/ListUtilizadores', async function(req: any, res: any) {
  console.log('Requisição para listar todos os utilizadores');

  try {
    const utilizadores = await UtilizadorModel.find().exec();

    if (utilizadores.length === 0) {
      console.log('Nenhum utilizador encontrado.');
      return res.status(404).json({ message: 'Nenhum utilizador encontrado.' });
    }

    console.log('Utilizadores encontrados:', utilizadores);
    res.json(utilizadores);
  } catch (error) {
    console.error('Erro ao buscar utilizadores:', error);
    res.status(500).json({ message: 'Erro do servidor!' });
  }
});


// Rota para obter o utilizador a partir do seu ID -- NOVA ROTA 
//GET http://localhost:8080/med/Utilizadores/:utilizadorId
router.get('/Utilizadores/:utilizadorId', VerifyToken, async (req, res) => {

  try {
      const utilizador = await UtilizadorModel.findOne({ _id: req.params.utilizadorId }).exec();
      if (!utilizador) {
          return res.status(404).json({ message: 'Utilizador não encontrado.' });
      }
      res.json({ utilizador: utilizador });
  } catch (err) {
      console.error('Erro ao obter o utilizador:', err);
      res.status(500).json({ message: 'Erro do servidor.' });
  }
});






router.get('/ListMedicos', async function(req: any, res: any) {
  console.log('Requisição para listar todos os médicos:', req.medico);

    try {
      const medicos = await MedicoModel.find().exec();

      if (medicos.length === 0) {
        console.log('Nenhum médico encontrado.');
        return res.status(404).json({ message: 'Nenhum médico encontrado.' });
      }

      console.log('Médicos encontrados:', medicos);
      res.json(medicos);
    } catch (error) {
      console.error('Erro ao buscar médicos:', error);
      res.status(500).json({ message: 'Erro do servidor!' });
    }
  } 
);



// Rota para obter o utente a partir do seu ID do utilizador -- NOVA ROTA
//GET http://localhost:8080/med/utentes/utilizadores/:utilizadorId
router.get('/utentes/utilizadores/:utilizadorId', VerifyToken, async (req, res) => {

  try {
      const utente = await UtenteModel.findOne({ utilizador: req.params.utilizadorId }).exec();
      if (!utente) {
          return res.status(404).json({ message: 'Utente não encontrado.' });
      }
      res.json({ utente: utente });
  } catch (err) {
      console.error('Erro ao obter o paciente:', err);
      res.status(500).json({ message: 'Erro do servidor.' });
  }
});

// Rota para obter o ID do médico a partir do ID do utilizador -- NOVA ROTA
//GET http://localhost:8080/med/medicos/utilizador/:utilizadorId
router.get('/medicos/utilizador/:utilizadorId', VerifyToken, async (req, res) => {

  try {
      const medico = await MedicoModel.findOne({ utilizador: req.params.utilizadorId }).exec();
      if (!medico) {
          return res.status(404).json({ message: 'Médico não encontrado.' });
      }
      //Aqui tá a mostrar tanto o id do médico quanto as outras info dele
      res.json({ medicoId: medico._id , medico});
  } catch (err) {
      console.error('Erro ao obter o médico:', err);
      res.status(500).json({ message: 'Erro do servidor.' });
  }
});

//GET http://localhost:8080/med/medicos/utilizador_name/:utilizadorId
router.get('/medicos/utilizador_name/:idMedico', async (req, res) => {

  try {
      const { idMedico } = req.params;
      // Verificar se a recomendação existe
      const medico = await MedicoModel.findById(idMedico);
      if (!medico) {
          return res.status(404).json({ message: 'Médico não encontrado.' });
      }
      //Aqui tá a mostrar tanto o id do médico quanto as outras info dele
      res.json({ medicoId: medico._id , medico});
  } catch (err) {
      console.error('Erro ao obter o médico:', err);
      res.status(500).json({ message: 'Erro do servidor.' });
  }
});





// Obter o nome e email do paciente a partir do seu ID de paciente -- NOVA ROTA
//GET http://localhost:8080/med/utentes/:utenteId
router.get('/utentes/:utenteId', async (req, res) => {
  try {
      const utente = await UtenteModel.findOne({ _id: req.params.utenteId }) 
      .populate('utilizador')
      .populate('medico')
      .exec();
      if (!utente) {
          return res.status(404).json({ message: 'Utente não encontrado.' });
      }
      res.json({utente: utente});
  } catch (err) {
      console.error('Erro ao obter o utente:', err);
      res.status(500).json({ message: 'Erro do servidor.' });
  }
});

//!!! NOVO
// Obter o medico a partir do seu ID de medico -- NOVA ROTA
//GET http://localhost:8080/med/utentes/:utenteId
router.get('/medicos/:medicoId', async (req, res) => {
  try {
      const medico = await MedicoModel.findOne({ _id: req.params.medicoId }) 
      .populate('utilizador')
      .exec();
      if (!medico) {
          return res.status(404).json({ message: 'Médico não encontrado.' });
      }
      res.json({medico: medico});
  } catch (err) {
      console.error('Erro ao obter o médico:', err);
      res.status(500).json({ message: 'Erro do servidor.' });
  }
});



router.get('/ListUtentes', async function(req: any, res: any) {
  console.log('Requisição para listar todos os utentes:', req.utente);

    try {
      const utentes = await UtenteModel.find().exec();

      if (utentes.length === 0) {
        console.log('Nenhum utente encontrado.');
        return res.status(404).json({ message: 'Nenhum utente encontrado.' });
      }

      console.log('Utentes encontrados:', utentes);
      res.json(utentes);
    } catch (error) {
      console.error('Erro ao buscar utentes:', error);
      res.status(500).json({ message: 'Erro do servidor!' });
    }
  } 
);


async function hasRole(utilizadorEmail: string, role: string, res: any): Promise<boolean> {
    console.log('Verificando papel do utilizador:', utilizadorEmail, 'para o papel:', role);

    const utilizador = await UtilizadorModel.findOne({ email: utilizadorEmail }).exec();
    console.log('Utilizador encontrado:', utilizador);

    if (!utilizador) {
      console.log('Utilizador não encontrado.');
      res.json({ success: false, message: 'Falha na autenticação.'});
      return false;
    } else { ((role === 'administrador' && utilizador.isAdmin) ||
        (role === 'medico' && !utilizador.isAdmin))
      console.log('Utilizador tem permissão de', role);
      return true;
    }

    return false;
}



module.exports = router;
