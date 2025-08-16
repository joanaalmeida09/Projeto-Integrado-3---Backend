// server.js (corrigido)
const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();
require('dotenv').config();

const uploadRoute = require('./routes/upload_route');

// Rotas existentes
const aluno_interesseRoute = require('./routes/aluno_interesse_route'); 
const aluno_competenciasRoute = require('./routes/aluno_competencias');
const aluno_cursoRoute = require('./routes/aluno_curso_route');
const anos_cursosRoute = require('./routes/cursos_anos_route');
const areasInteresseRoute = require('./routes/areas_interesse_route'); 
const candidaturaRoute = require('./routes/candidatura_routes');
const competenciasSoftSkillsRoute = require('./routes/competencias_soft_skills_route');
const cursosRoute = require('./routes/cursos_route');

// ✅ usa os nomes que já existem na tua pasta
const notificacoesRoute = require('./routes/notificacoes_route');
const propostasRoute = require('./routes/proposta_route');

const propostaCompetenciasRoute = require('./routes/proposta_competencias_route'); 
const remocao_estudanteRoute = require('./routes/remocao_estudante_route');
const roleRoutes = require('./routes/role_route');
const tipo_contrato = require('./routes/tipo_contrato_route');
const tipo_proposta = require('./routes/tipo_proposta_route');
const userRoute = require('./routes/user_route'); 

const anosCursoRoute = require('./routes/anos_curso_route'); 
const propostasFavoritasRoute = require('./routes/propostas_favoritas_route');
const departamentoRoute = require('./routes/departamento_route');
const propostasOcultasRoute = require("./routes/propostas_ocultas_route");
const propostasDesativadasRoutes = require("./routes/propostasDesativadas");
const dashboardRoute = require('./routes/dashboard_route');

app.set('port', process.env.PORT || 8000);

app.use(cors()); 
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header(
    'Access-Control-Allow-Headers',
    'Authorization, X-API-KEY, Origin, X-Requested-With, Content-Type, Accept, Access-Control-Allow-Request-Method'
  );
  // inclui PATCH para endpoints de notificações
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, PATCH, DELETE');
  next();
});

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Mount
app.use('/upload', uploadRoute);
app.use('/aluno_interesse', aluno_interesseRoute);
app.use('/aluno_competencias', aluno_competenciasRoute);
app.use('/aluno_curso', aluno_cursoRoute);
app.use('/anos_cursos', anos_cursosRoute);
app.use('/areas_interesse', areasInteresseRoute);
app.use('/candidatura', candidaturaRoute);
app.use('/competencias_soft_skills', competenciasSoftSkillsRoute);
app.use('/cursos', cursosRoute);

// ✅ montagens com os nomes que tens
app.use('/notificacoes', notificacoesRoute);
app.use('/propostas', propostasRoute);

app.use('/propostaCompetenciasRoute', propostaCompetenciasRoute);
app.use('/remocao_estudante', remocao_estudanteRoute);
app.use('/roles', roleRoutes);
app.use('/tipo_contrato', tipo_contrato);
app.use('/tipo_proposta', tipo_proposta);
app.use('/users', userRoute);
app.use('/anos_curso', anosCursoRoute);
app.use('/favoritos', propostasFavoritasRoute);
app.use('/propostas-ocultas', propostasOcultasRoute);
app.use('/propostas-desativadas', propostasDesativadasRoutes);
app.use('/dashboard', dashboardRoute);
app.use('/departamentos', departamentoRoute);

app.listen(app.get('port'), () => {
  console.log('Server started on port ' + app.get('port'));
});
