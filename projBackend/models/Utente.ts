import mongoose     = require('mongoose');
var Schema       = mongoose.Schema;
import idMedico = require("./Medico");



const UtenteSchema = new Schema({ 
  medico: { type: mongoose.Schema.Types.ObjectId, ref: 'Medico'},
  utilizador: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilizador', required: true},
  estado: { type: Number, default: 0 },
  
}, {collection: 'Utente'});


// Exportação padrão para o modelo Mongoose
const utenteModel = mongoose.model('Utente', UtenteSchema);
module.exports = utenteModel;