var DataTypes = require("sequelize").DataTypes;
var _USER = require("./USER");
var _aluno_areasinteresse = require("./aluno_areasinteresse");
var _aluno_competencias = require("./aluno_competencias");
var _aluno_cursos = require("./aluno_cursos");
var _anos_curso = require("./anos_curso");
var _areas_interesse = require("./areas_interesse");
var _candidatura = require("./candidatura");
var _competencias_soft_skills = require("./competencias_soft_skills");
var _cursos = require("./cursos");
var _cursos_anos = require("./cursos_anos");
var _notificacoes = require("./notificacoes");
var _proposta = require("./proposta");
var _proposta_competencias = require("./proposta_competencias");
var _remocao_estudante = require("./remocao_estudante");
var _roles = require("./roles");
var _tipocontrato = require("./tipocontrato");
var _tipoproposta = require("./tipoproposta");
var _propostas_favoritas = require("./propostas_favoritas");
var _departamentos = require("./departamentos");
var _propostas_ocultas = require("./propostas_ocultas");
var _propostas_desativadas = require("./propostas_desativadas");

function initModels(sequelize) {
  const USER = _USER(sequelize, DataTypes);
  const aluno_areasinteresse = _aluno_areasinteresse(sequelize, DataTypes);
  const aluno_competencias = _aluno_competencias(sequelize, DataTypes);
  const aluno_cursos = _aluno_cursos(sequelize, DataTypes);
  const anos_curso = _anos_curso(sequelize, DataTypes);
  const areas_interesse = _areas_interesse(sequelize, DataTypes);
  const candidatura = _candidatura(sequelize, DataTypes);
  const competencias_soft_skills = _competencias_soft_skills(sequelize, DataTypes);
  const cursos = _cursos(sequelize, DataTypes);
  const cursos_anos = _cursos_anos(sequelize, DataTypes);
  const notificacoes = _notificacoes(sequelize, DataTypes);
  const proposta = _proposta(sequelize, DataTypes);
  const proposta_competencias = _proposta_competencias(sequelize, DataTypes);
  const remocao_estudante = _remocao_estudante(sequelize, DataTypes);
  const roles = _roles(sequelize, DataTypes);
  const tipocontrato = _tipocontrato(sequelize, DataTypes);
  const tipoproposta = _tipoproposta(sequelize, DataTypes);
  const propostas_favoritas = _propostas_favoritas(sequelize, DataTypes);
  const departamentos = _departamentos(sequelize, DataTypes);
  const propostas_ocultas = _propostas_ocultas(sequelize, DataTypes);
  const propostas_desativadas = _propostas_desativadas(sequelize, DataTypes);

  // ---------- Many-to-Many ----------
  USER.belongsToMany(areas_interesse, {
    as: 'interesses',
    through: aluno_areasinteresse,
    foreignKey: "user_id",
    otherKey: "id_areainteresse"
  });
  areas_interesse.belongsToMany(USER, {
    as: 'usuarios_interesses',
    through: aluno_areasinteresse,
    foreignKey: "id_areainteresse",
    otherKey: "user_id"
  });

  USER.belongsToMany(competencias_soft_skills, {
    as: 'competencias',
    through: aluno_competencias,
    foreignKey: "user_id",
    otherKey: "id_competencia_skill"
  });
  competencias_soft_skills.belongsToMany(USER, {
    as: 'usuarios_competencias',
    through: aluno_competencias,
    foreignKey: "id_competencia_skill",
    otherKey: "user_id"
  });

  USER.belongsToMany(cursos, {
    as: 'cursos',
    through: aluno_cursos,
    foreignKey: "user_id",
    otherKey: "id_curso"
  });
  cursos.belongsToMany(USER, {
    as: 'alunos_curso',
    through: aluno_cursos,
    foreignKey: "id_curso",
    otherKey: "user_id"
  });

  cursos.belongsToMany(anos_curso, {
    as: 'anos',
    through: cursos_anos,
    foreignKey: "id_curso",
    otherKey: "id_anos"
  });
  anos_curso.belongsToMany(cursos, {
    as: 'cursos_ano',
    through: cursos_anos,
    foreignKey: "id_anos",
    otherKey: "id_curso"
  });

  proposta.belongsToMany(competencias_soft_skills, {
    as: 'competencias',
    through: proposta_competencias,
    foreignKey: "id_proposta",
    otherKey: "id_competencia_skill"
  });
  competencias_soft_skills.belongsToMany(proposta, {
    as: 'propostas_softskills',
    through: proposta_competencias,
    foreignKey: "id_competencia_skill",
    otherKey: "id_proposta"
  });

  // ---------- One-to-Many / BelongsTo ----------
  aluno_areasinteresse.belongsTo(USER, { as: "user", foreignKey: "user_id" });
  USER.hasMany(aluno_areasinteresse, { as: "aluno_areasinteresses", foreignKey: "user_id" });

  aluno_competencias.belongsTo(USER, { as: "user", foreignKey: "user_id" });
  USER.hasMany(aluno_competencias, { as: "aluno_competencias", foreignKey: "user_id" });

  aluno_cursos.belongsTo(USER, { as: "user", foreignKey: "user_id" });
  USER.hasMany(aluno_cursos, { as: "aluno_cursos", foreignKey: "user_id" });

  candidatura.belongsTo(USER, { as: "user", foreignKey: "user_id" });
  USER.hasMany(candidatura, { as: "candidaturas", foreignKey: "user_id" });

  notificacoes.belongsTo(USER, { as: "user", foreignKey: "user_id" });
  USER.hasMany(notificacoes, { as: "notificacoes", foreignKey: "user_id" });

  proposta.belongsTo(USER, { as: "criador", foreignKey: "use_user_id" });
  USER.hasMany(proposta, { as: "propostas_criadas", foreignKey: "use_user_id" });

  proposta.belongsTo(USER, { as: "aluno", foreignKey: "user_id" });
  USER.hasMany(proposta, { as: "propostas_aluno", foreignKey: "user_id" });

  remocao_estudante.belongsTo(USER, { as: "criador", foreignKey: "use_user_id" });
  USER.hasMany(remocao_estudante, { as: "remocoes_criadas", foreignKey: "use_user_id" });

  remocao_estudante.belongsTo(USER, { as: "aluno", foreignKey: "user_id" });
  USER.hasMany(remocao_estudante, { as: "remocoes_aluno", foreignKey: "user_id" });

  cursos_anos.belongsTo(anos_curso, { as: "ano", foreignKey: "id_anos" });
  anos_curso.hasMany(cursos_anos, { as: "cursos_anos", foreignKey: "id_anos" });

  // <-- Estes DOIS aliases são os usados pelos endpoints /pretty
  aluno_areasinteresse.belongsTo(areas_interesse, { as: "interesse", foreignKey: "id_areainteresse" });
  areas_interesse.hasMany(aluno_areasinteresse, { as: "aluno_areasinteresses", foreignKey: "id_areainteresse" });

  aluno_competencias.belongsTo(competencias_soft_skills, { as: "competencia", foreignKey: "id_competencia_skill" });
  competencias_soft_skills.hasMany(aluno_competencias, { as: "aluno_competencias", foreignKey: "id_competencia_skill" });

  proposta_competencias.belongsTo(competencias_soft_skills, { as: "competencia", foreignKey: "id_competencia_skill" });
  competencias_soft_skills.hasMany(proposta_competencias, { as: "ligacoes_propostas", foreignKey: "id_competencia_skill" });

  aluno_cursos.belongsTo(cursos, { as: "curso", foreignKey: "id_curso" });
  cursos.hasMany(aluno_cursos, { as: "aluno_cursos", foreignKey: "id_curso" });

  cursos_anos.belongsTo(cursos, { as: "curso", foreignKey: "id_curso" });
  cursos.hasMany(cursos_anos, { as: "cursos_anos", foreignKey: "id_curso" });

  candidatura.belongsTo(proposta, { as: "proposta", foreignKey: "id_proposta" });
  proposta.hasMany(candidatura, { as: "candidaturas", foreignKey: "id_proposta" });

  proposta_competencias.belongsTo(proposta, { as: "proposta", foreignKey: "id_proposta" });
  proposta.hasMany(proposta_competencias, { as: "ligacoes_softskills", foreignKey: "id_proposta" });

  USER.belongsTo(roles, { as: "role", foreignKey: "roleid" });
  roles.hasMany(USER, { as: "usuarios", foreignKey: "roleid" });

  proposta.belongsTo(tipocontrato, { as: "tipocontrato", foreignKey: "id_tipocontrato" });
  tipocontrato.hasMany(proposta, { as: "propostas_tipocontrato", foreignKey: "id_tipocontrato" });

  proposta.belongsTo(tipoproposta, { as: "tipoproposta", foreignKey: "id_tipoproposta" });
  tipoproposta.hasMany(proposta, { as: "propostas_tipoproposta", foreignKey: "id_tipoproposta" });

  propostas_favoritas.belongsTo(proposta, { as: "proposta", foreignKey: "id_proposta" });
  propostas_favoritas.belongsTo(USER, { as: "aluno", foreignKey: "use_user_id" });

  propostas_ocultas.belongsTo(USER, { as: "admin", foreignKey: "id_admin" });

  proposta.hasMany(propostas_ocultas, { as: "ocultamentos", foreignKey: "id_proposta" });
  USER.hasMany(propostas_ocultas, { as: "ocultadas", foreignKey: "id_admin" });

  proposta.hasMany(propostas_favoritas, { as: "favoritos", foreignKey: "id_proposta" });
  USER.hasMany(propostas_favoritas, { as: "meus_favoritos", foreignKey: "use_user_id" });

  proposta.belongsTo(departamentos, { as: "departamento", foreignKey: "id_departamento" });
  departamentos.hasMany(proposta, { as: "propostas_departamento", foreignKey: "id_departamento" });

  propostas_desativadas.belongsTo(proposta, { as: "proposta", foreignKey: "id_proposta" });
  proposta.hasMany(propostas_desativadas, { as: "desativacoes", foreignKey: "id_proposta" });

  propostas_desativadas.belongsTo(USER, { as: "empresa", foreignKey: "id_empresa" });
  USER.hasMany(propostas_desativadas, { as: "propostas_desativadas", foreignKey: "id_empresa" });

  return {
    USER,
    aluno_areasinteresse,
    aluno_competencias,
    aluno_cursos,
    anos_curso,
    areas_interesse,
    candidatura,
    competencias_soft_skills,
    cursos,
    cursos_anos,
    notificacoes,
    proposta,
    proposta_competencias,
    remocao_estudante,
    roles,
    tipocontrato,
    tipoproposta,
    propostas_favoritas,
    departamentos,
    propostas_ocultas,
    propostas_desativadas,
  };
}

module.exports = initModels;
