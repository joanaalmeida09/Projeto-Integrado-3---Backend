const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();
require('dotenv').config();

//Upload Route
const uploadRoute = require('./routes/upload_route');

// Actual Routes
const userRoute = require('./routes/user_route');
const adminRoute = require('./routes/admin_route');
const adminGestorDepartamentoRoute = require('./routes/admin_gestor_departamentos_route');
const alunoExAlunoRoute = require('./routes/aluno_ex_aluno_route');
const anosCursoRoute = require('./routes/anos_curso_route');
const areasInteresseRoute = require('./routes/areas_interesse_route');
const candidaturaRoute = require('./routes/candidatura_routes');
const competenciasSoftSkillsRoute = require('./routes/competencias_soft_skills_route');
const cursosRoute = require('./routes/cursos_route');
const empresaRoute = require('./routes/empresa_route');
const notificacaesRoute = require('./routes/notificacoes_route');
const propostasRoute = require('./routes/proposta_route');
const relationship1Route = require('./routes/relationship1_route');
const relationship2Route = require('./routes/relationship2_route');
const relationship3Route = require('./routes/relationship3_route'); 
const relationship4Route = require('./routes/relationship4_route');
const  relationship5Route = require('./routes/relationship5_route'); 
const remocao_estudanteRoute = require('./routes/remocao_estudante_route');
const tipo_proposta = require('./routes/tipo_proposta_route');




app.set('port', process.env.PORT || 8000);



app.use(cors()); 
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Authorization, X-API-KEY, Origin, X-Requested-With, Content-Type, Accept, Access-Control-Allow-Request-Method');
    res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
    next();
});


app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/upload', uploadRoute);
app.use('/users', userRoute);
app.use('/admin', adminRoute);
app.use('/admin_gestor_departamentos', adminGestorDepartamentoRoute);
app.use('/aluno_ex_aluno', alunoExAlunoRoute);
app.use('/anos_curso', anosCursoRoute);
app.use('/areas_interesse', areasInteresseRoute);
app.use('/candidatura', candidaturaRoute);
app.use('/competencias_soft_skills', competenciasSoftSkillsRoute);
app.use('/cursos', cursosRoute);
app.use('/empresa', empresaRoute);
app.use('/notificacoes', notificacaesRoute);
app.use('/propostas', propostasRoute);
app.use('/relationship1', relationship1Route);
app.use('/relationship2', relationship2Route);
app.use('/relationship3', relationship3Route);
app.use('/relationship4', relationship4Route);
app.use('/relationship5', relationship5Route);
app.use('/remocao_estudante', remocao_estudanteRoute);
app.use('/tipo_proposta', tipo_proposta);











app.listen(app.get('port'), () => {
    console.log("Server started on port " + app.get('port'));
});