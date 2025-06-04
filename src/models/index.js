const sequelize = require("../DB/db"); // your Sequelize instance

const DataTypes = require("sequelize").DataTypes;
const _USER = require("./USER");
const _admin = require("./admin");
const _admin_gestor_departamentos = require("./admin_gestor_departamentos");
const _aluno_ex_aluno = require("./aluno_ex_aluno");
const _anos_curso = require("./anos_curso");
const _areas_interesse = require("./areas_interesse");
const _candidatura = require("./candidatura");
const _competencias_soft_skills = require("./competencias_soft_skills");
const _cursos = require("./cursos");
const _empresa = require("./empresa");
const _notificacoes = require("./notificacoes");
const _proposta = require("./proposta");
const _relationship_1 = require("./relationship_1");
const _relationship_2 = require("./relationship_2");
const _relationship_3 = require("./relationship_3");
const _relationship_4 = require("./relationship_4");
const _relationship_5 = require("./relationship_5");
const _remocao_estudante = require("./remocao_estudante");
const _tipocontrato = require("./tipocontrato");
const _tipoproposta = require("./tipoproposta");

function initModels(sequelize) {
  const USER = _USER(sequelize, DataTypes);
  const admin = _admin(sequelize, DataTypes);
  const admin_gestor_departamentos = _admin_gestor_departamentos(sequelize, DataTypes);
  const aluno_ex_aluno = _aluno_ex_aluno(sequelize, DataTypes);
  const anos_curso = _anos_curso(sequelize, DataTypes);
  const areas_interesse = _areas_interesse(sequelize, DataTypes);
  const candidatura = _candidatura(sequelize, DataTypes);
  const competencias_soft_skills = _competencias_soft_skills(sequelize, DataTypes);
  const cursos = _cursos(sequelize, DataTypes);
  const empresa = _empresa(sequelize, DataTypes);
  const notificacoes = _notificacoes(sequelize, DataTypes);
  const proposta = _proposta(sequelize, DataTypes);
  const relationship_1 = _relationship_1(sequelize, DataTypes);
  const relationship_2 = _relationship_2(sequelize, DataTypes);
  const relationship_3 = _relationship_3(sequelize, DataTypes);
  const relationship_4 = _relationship_4(sequelize, DataTypes);
  const relationship_5 = _relationship_5(sequelize, DataTypes);
  const remocao_estudante = _remocao_estudante(sequelize, DataTypes);
  const tipocontrato = _tipocontrato(sequelize, DataTypes);
  const tipoproposta = _tipoproposta(sequelize, DataTypes);

  anos_curso.belongsToMany(cursos, { as: 'id_curso_cursos', through: relationship_2, foreignKey: "id_anos", otherKey: "id_curso" });
  competencias_soft_skills.belongsToMany(proposta, { as: 'id_proposta_proposta', through: relationship_5, foreignKey: "id_competencia_skill", otherKey: "id_proposta" });
  cursos.belongsToMany(anos_curso, { as: 'id_anos_anos_cursos', through: relationship_2, foreignKey: "id_curso", otherKey: "id_anos" });
  proposta.belongsToMany(competencias_soft_skills, { as: 'id_competencia_skill_competencias_soft_skills', through: relationship_5, foreignKey: "id_proposta", otherKey: "id_competencia_skill" });
  
  admin.belongsTo(USER, { as: "user", foreignKey: "user_id"});
  USER.hasMany(admin, { as: "admins", foreignKey: "user_id"});
  admin_gestor_departamentos.belongsTo(USER, { as: "user", foreignKey: "user_id"});
  USER.hasMany(admin_gestor_departamentos, { as: "admin_gestor_departamentos", foreignKey: "user_id"});
  aluno_ex_aluno.belongsTo(USER, { as: "user", foreignKey: "user_id"});
  USER.hasMany(aluno_ex_aluno, { as: "aluno_ex_alunos", foreignKey: "user_id"});
  
  notificacoes.belongsTo(admin_gestor_departamentos, { as: "id_gestor_admin_admin_gestor_departamento", foreignKey: "id_gestor_admin"});
  admin_gestor_departamentos.hasMany(notificacoes, { as: "notificacoes", foreignKey: "id_gestor_admin"});
  notificacoes.belongsTo(admin_gestor_departamentos, { as: "user", foreignKey: "user_id"});
  admin_gestor_departamentos.hasMany(notificacoes, { as: "user_notificacoes", foreignKey: "user_id"});
  
  proposta.belongsTo(admin_gestor_departamentos, { as: "id_gestor_admin_admin_gestor_departamento", foreignKey: "id_gestor_admin"});
  admin_gestor_departamentos.hasMany(proposta, { as: "propostas", foreignKey: "id_gestor_admin"});
  proposta.belongsTo(admin_gestor_departamentos, { as: "user", foreignKey: "user_id"});
  admin_gestor_departamentos.hasMany(proposta, { as: "user_propostas", foreignKey: "user_id"});
  
  remocao_estudante.belongsTo(admin_gestor_departamentos, { as: "adm_user", foreignKey: "adm_user_id"});
  admin_gestor_departamentos.hasMany(remocao_estudante, { as: "remocao_estudantes", foreignKey: "adm_user_id"});
  remocao_estudante.belongsTo(admin_gestor_departamentos, { as: "id_gestor_admin_admin_gestor_departamento", foreignKey: "id_gestor_admin"});
  admin_gestor_departamentos.hasMany(remocao_estudante, { as: "id_gestor_admin_remocao_estudantes", foreignKey: "id_gestor_admin"});
  
  candidatura.belongsTo(aluno_ex_aluno, { as: "id_aluno_aluno_ex_aluno", foreignKey: "id_aluno"});
  aluno_ex_aluno.hasMany(candidatura, { as: "candidaturas", foreignKey: "id_aluno"});
  candidatura.belongsTo(aluno_ex_aluno, { as: "user", foreignKey: "user_id"});
  aluno_ex_aluno.hasMany(candidatura, { as: "user_candidaturas", foreignKey: "user_id"});
  
  relationship_1.belongsTo(aluno_ex_aluno, { as: "id_aluno_aluno_ex_aluno", foreignKey: "id_aluno"});
  aluno_ex_aluno.hasMany(relationship_1, { as: "relationship_1s", foreignKey: "id_aluno"});
  relationship_1.belongsTo(aluno_ex_aluno, { as: "user", foreignKey: "user_id"});
  aluno_ex_aluno.hasMany(relationship_1, { as: "user_relationship_1s", foreignKey: "user_id"});
  
  relationship_3.belongsTo(aluno_ex_aluno, { as: "id_aluno_aluno_ex_aluno", foreignKey: "id_aluno"});
  aluno_ex_aluno.hasMany(relationship_3, { as: "relationship_3s", foreignKey: "id_aluno"});
  relationship_3.belongsTo(aluno_ex_aluno, { as: "user", foreignKey: "user_id"});
  aluno_ex_aluno.hasMany(relationship_3, { as: "user_relationship_3s", foreignKey: "user_id"});
  
  relationship_4.belongsTo(aluno_ex_aluno, { as: "id_aluno_aluno_ex_aluno", foreignKey: "id_aluno"});
  aluno_ex_aluno.hasMany(relationship_4, { as: "relationship_4s", foreignKey: "id_aluno"});
  relationship_4.belongsTo(aluno_ex_aluno, { as: "user", foreignKey: "user_id"});
  aluno_ex_aluno.hasMany(relationship_4, { as: "user_relationship_4s", foreignKey: "user_id"});
  
  remocao_estudante.belongsTo(aluno_ex_aluno, { as: "id_aluno_aluno_ex_aluno", foreignKey: "id_aluno"});
  aluno_ex_aluno.hasMany(remocao_estudante, { as: "remocao_estudantes", foreignKey: "id_aluno"});
  remocao_estudante.belongsTo(aluno_ex_aluno, { as: "user", foreignKey: "user_id"});
  aluno_ex_aluno.hasMany(remocao_estudante, { as: "user_remocao_estudantes", foreignKey: "user_id"});
  
  relationship_2.belongsTo(anos_curso, { as: "id_anos_anos_curso", foreignKey: "id_anos"});
  anos_curso.hasMany(relationship_2, { as: "relationship_2s", foreignKey: "id_anos"});
  
  relationship_3.belongsTo(areas_interesse, { as: "id_areainteresse_areas_interesse", foreignKey: "id_areainteresse"});
  areas_interesse.hasMany(relationship_3, { as: "relationship_3s", foreignKey: "id_areainteresse"});
  
  relationship_4.belongsTo(competencias_soft_skills, { as: "id_competencia_skill_competencias_soft_skill", foreignKey: "id_competencia_skill"});
  competencias_soft_skills.hasMany(relationship_4, { as: "relationship_4s", foreignKey: "id_competencia_skill"});
  relationship_5.belongsTo(competencias_soft_skills, { as: "id_competencia_skill_competencias_soft_skill", foreignKey: "id_competencia_skill"});
  competencias_soft_skills.hasMany(relationship_5, { as: "relationship_5s", foreignKey: "id_competencia_skill"});
  
  relationship_1.belongsTo(cursos, { as: "id_curso_curso", foreignKey: "id_curso"});
  cursos.hasMany(relationship_1, { as: "relationship_1s", foreignKey: "id_curso"});
  relationship_2.belongsTo(cursos, { as: "id_curso_curso", foreignKey: "id_curso"});
  cursos.hasMany(relationship_2, { as: "relationship_2s", foreignKey: "id_curso"});
  
  proposta.belongsTo(empresa, { as: "id_empresa_empresa", foreignKey: "id_empresa"});
  empresa.hasMany(proposta, { as: "propostas", foreignKey: "id_empresa"});
  
  candidatura.belongsTo(proposta, { as: "id_proposta_proposta", foreignKey: "id_proposta"});
  proposta.hasMany(candidatura, { as: "candidaturas", foreignKey: "id_proposta"});
  relationship_5.belongsTo(proposta, { as: "id_proposta_proposta", foreignKey: "id_proposta"});
  proposta.hasMany(relationship_5, { as: "relationship_5s", foreignKey: "id_proposta"});
  
  proposta.belongsTo(tipocontrato, { as: "id_tipocontrato_tipocontrato", foreignKey: "id_tipocontrato"});
  tipocontrato.hasMany(proposta, { as: "propostas", foreignKey: "id_tipocontrato"});
  
  proposta.belongsTo(tipoproposta, { as: "id_tipoproposta_tipoproposta", foreignKey: "id_tipoproposta"});
  tipoproposta.hasMany(proposta, { as: "propostas", foreignKey: "id_tipoproposta"});

  return {
    USER,
    admin,
    admin_gestor_departamentos,
    aluno_ex_aluno,
    anos_curso,
    areas_interesse,
    candidatura,
    competencias_soft_skills,
    cursos,
    empresa,
    notificacoes,
    proposta,
    relationship_1,
    relationship_2,
    relationship_3,
    relationship_4,
    relationship_5,
    remocao_estudante,
    tipocontrato,
    tipoproposta,
  };
}

const models = initModels(sequelize);
module.exports = models;