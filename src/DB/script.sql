/*==============================================================*/
/* DBMS name:      PostgreSQL 9.x                               */
/* Created on:     5/22/2025 6:22:13 PM                         */
/* Modified:       Added AUTO-INCREMENT to primary keys         */
/*==============================================================*/


drop index INHERITANCE_1_FK;

drop index ADMIN_PK;

drop table ADMIN;

drop index INHERITANCE_2_FK;

drop index ADMIN_GESTOR_DEPARTAMENTOS_PK;

drop table ADMIN_GESTOR_DEPARTAMENTOS;

drop index INHERITANCE_3_FK;

drop index ALUNO_EX_ALUNO_PK;

drop table ALUNO_EX_ALUNO;

drop index ANOS_CURSO_PK;

drop table ANOS_CURSO;

drop index AREAS_INTERESSE_PK;

drop table AREAS_INTERESSE;

drop index RELATIONSHIP_14_FK;

drop index RELATIONSHIP_13_FK;

drop index CANDIDATURA_PK;

drop table CANDIDATURA;

drop index COMPETENCIAS_SOFT_SKILLS_PK;

drop table COMPETENCIAS_SOFT_SKILLS;

drop index CURSOS_PK;

drop table CURSOS;

drop index EMPRESA_PK;

drop table EMPRESA;

drop index RELATIONSHIP_16_FK;

drop index NOTIFICACOES_PK;

drop table NOTIFICACOES;

drop index VALIDARPROPOSTA_FK;

drop index RELATIONSHIP_15_FK;

drop index RELATIONSHIP_12_FK;

drop index RELATIONSHIP_11_FK;

drop index PROPOSTA_PK;

drop table PROPOSTA;

drop index RELATIONSHIP_2_FK;

drop index RELATIONSHIP_1_FK;

drop index RELATIONSHIP_1_PK;

drop table RELATIONSHIP_1;

drop index RELATIONSHIP_4_FK;

drop index RELATIONSHIP_3_FK;

drop index RELATIONSHIP_2_PK;

drop table RELATIONSHIP_2;

drop index RELATIONSHIP_6_FK;

drop index RELATIONSHIP_5_FK;

drop index RELATIONSHIP_3_PK;

drop table RELATIONSHIP_3;

drop index RELATIONSHIP_8_FK;

drop index RELATIONSHIP_7_FK;

drop index RELATIONSHIP_4_PK;

drop table RELATIONSHIP_4;

drop index RELATIONSHIP_10_FK;

drop index RELATIONSHIP_9_FK;

drop index RELATIONSHIP_5_PK;

drop table RELATIONSHIP_5;

drop index VALIDA_REMOCAO_FK;

drop index PEDE_REMOCAO_FK;

drop index REMOCAO_ESTUDANTE_PK;

drop table REMOCAO_ESTUDANTE;

drop index TIPOCONTRATO_PK;

drop table TIPOCONTRATO;

drop index TIPOPROPOSTA_PK;

drop table TIPOPROPOSTA;

drop index USER_PK;

drop table "USER";

/*==============================================================*/
/* Table: "USER"                                                */
/*==============================================================*/
create table "USER" (
   USER_ID              SERIAL               not null,
   EMAIL                VARCHAR(255)         not null,
   PASSWORD_HASH        VARCHAR(255)         not null,
   NOME_USER            VARCHAR(255)         not null,
   constraint PK_USER primary key (USER_ID)
);

/*==============================================================*/
/* Index: USER_PK                                               */
/*==============================================================*/
create unique index USER_PK on "USER" (
USER_ID
);

/*==============================================================*/
/* Table: ADMIN                                                 */
/*==============================================================*/
create table ADMIN (
   USER_ID              INT4                 not null,
   ADMIN_ID             SERIAL               not null,
   EMAIL                VARCHAR(255)         not null,
   PASSWORD_HASH        VARCHAR(255)         not null,
   NOME_USER            VARCHAR(255)         not null,
   constraint PK_ADMIN primary key (USER_ID, ADMIN_ID)
);

/*==============================================================*/
/* Index: ADMIN_PK                                              */
/*==============================================================*/
create unique index ADMIN_PK on ADMIN (
USER_ID,
ADMIN_ID
);

/*==============================================================*/
/* Index: INHERITANCE_1_FK                                      */
/*==============================================================*/
create  index INHERITANCE_1_FK on ADMIN (
USER_ID
);

/*==============================================================*/
/* Table: ADMIN_GESTOR_DEPARTAMENTOS                            */
/*==============================================================*/
create table ADMIN_GESTOR_DEPARTAMENTOS (
   USER_ID              INT4                 not null,
   ID_GESTOR_ADMIN      SERIAL               not null,
   EMAIL                VARCHAR(255)         not null,
   PASSWORD_HASH        VARCHAR(255)         not null,
   NOME_USER            VARCHAR(255)         not null,
   constraint PK_ADMIN_GESTOR_DEPARTAMENTOS primary key (USER_ID, ID_GESTOR_ADMIN)
);

/*==============================================================*/
/* Index: ADMIN_GESTOR_DEPARTAMENTOS_PK                         */
/*==============================================================*/
create unique index ADMIN_GESTOR_DEPARTAMENTOS_PK on ADMIN_GESTOR_DEPARTAMENTOS (
USER_ID,
ID_GESTOR_ADMIN
);

/*==============================================================*/
/* Index: INHERITANCE_2_FK                                      */
/*==============================================================*/
create  index INHERITANCE_2_FK on ADMIN_GESTOR_DEPARTAMENTOS (
USER_ID
);

/*==============================================================*/
/* Table: ALUNO_EX_ALUNO                                        */
/*==============================================================*/
create table ALUNO_EX_ALUNO (
   USER_ID              INT4                 not null,
   ID_ALUNO             SERIAL               not null,
   EMAIL                VARCHAR(255)         not null,
   PASSWORD_HASH        VARCHAR(255)         not null,
   NOME_USER            VARCHAR(255)         not null,
   CONCLUIDO            BOOL                 not null,
   CV_FILE_PATH         VARCHAR(300)         null,
   constraint PK_ALUNO_EX_ALUNO primary key (USER_ID, ID_ALUNO)
);

/*==============================================================*/
/* Index: ALUNO_EX_ALUNO_PK                                     */
/*==============================================================*/
create unique index ALUNO_EX_ALUNO_PK on ALUNO_EX_ALUNO (
USER_ID,
ID_ALUNO
);

/*==============================================================*/
/* Index: INHERITANCE_3_FK                                      */
/*==============================================================*/
create  index INHERITANCE_3_FK on ALUNO_EX_ALUNO (
USER_ID
);

/*==============================================================*/
/* Table: ANOS_CURSO                                            */
/*==============================================================*/
create table ANOS_CURSO (
   ID_ANOS              SERIAL               not null,
   ANO                  VARCHAR(20)          not null,
   constraint PK_ANOS_CURSO primary key (ID_ANOS)
);

/*==============================================================*/
/* Index: ANOS_CURSO_PK                                         */
/*==============================================================*/
create unique index ANOS_CURSO_PK on ANOS_CURSO (
ID_ANOS
);

/*==============================================================*/
/* Table: AREAS_INTERESSE                                       */
/*==============================================================*/
create table AREAS_INTERESSE (
   ID_AREAINTERESSE     SERIAL               not null,
   NOME_AREAINTERESSE   VARCHAR(100)         not null,
   constraint PK_AREAS_INTERESSE primary key (ID_AREAINTERESSE)
);

/*==============================================================*/
/* Index: AREAS_INTERESSE_PK                                    */
/*==============================================================*/
create unique index AREAS_INTERESSE_PK on AREAS_INTERESSE (
ID_AREAINTERESSE
);

/*==============================================================*/
/* Table: CANDIDATURA                                           */
/*==============================================================*/
create table CANDIDATURA (
   ID_CANDIDATURA       SERIAL               not null,
   USER_ID              INT4                 not null,
   ID_ALUNO             INT4                 not null,
   ID_PROPOSTA          INT4                 not null,
   PRAZO_CANDIDATURA    DATE                 not null,
   constraint PK_CANDIDATURA primary key (ID_CANDIDATURA)
);

/*==============================================================*/
/* Index: CANDIDATURA_PK                                        */
/*==============================================================*/
create unique index CANDIDATURA_PK on CANDIDATURA (
ID_CANDIDATURA
);

/*==============================================================*/
/* Index: RELATIONSHIP_13_FK                                    */
/*==============================================================*/
create  index RELATIONSHIP_13_FK on CANDIDATURA (
ID_PROPOSTA
);

/*==============================================================*/
/* Index: RELATIONSHIP_14_FK                                    */
/*==============================================================*/
create  index RELATIONSHIP_14_FK on CANDIDATURA (
USER_ID,
ID_ALUNO
);

/*==============================================================*/
/* Table: COMPETENCIAS_SOFT_SKILLS                              */
/*==============================================================*/
create table COMPETENCIAS_SOFT_SKILLS (
   ID_COMPETENCIA_SKILL SERIAL               not null,
   COMPETENCIA_SKILL    BOOL                 not null,
   NOME_COMPETENCIA_SKILL VARCHAR(255)         not null,
   DESC_COMPETENCIA_SKILL VARCHAR(500)         null,
   constraint PK_COMPETENCIAS_SOFT_SKILLS primary key (ID_COMPETENCIA_SKILL)
);

/*==============================================================*/
/* Index: COMPETENCIAS_SOFT_SKILLS_PK                           */
/*==============================================================*/
create unique index COMPETENCIAS_SOFT_SKILLS_PK on COMPETENCIAS_SOFT_SKILLS (
ID_COMPETENCIA_SKILL
);

/*==============================================================*/
/* Table: CURSOS                                                */
/*==============================================================*/
create table CURSOS (
   ID_CURSO             SERIAL               not null,
   NOME_CURSO           VARCHAR(255)         not null,
   constraint PK_CURSOS primary key (ID_CURSO)
);

/*==============================================================*/
/* Index: CURSOS_PK                                             */
/*==============================================================*/
create unique index CURSOS_PK on CURSOS (
ID_CURSO
);

/*==============================================================*/
/* Table: EMPRESA                                               */
/*==============================================================*/
create table EMPRESA (
   ID_EMPRESA           SERIAL               not null,
   NOMEEMPRESA          VARCHAR(255)         not null,
   LOCALIZACAO          VARCHAR(255)         not null,
   NIPC_EMPRESA         VARCHAR(12)          not null,
   TELEFONEEMPRESA      VARCHAR(15)          not null,
   constraint PK_EMPRESA primary key (ID_EMPRESA)
);

/*==============================================================*/
/* Index: EMPRESA_PK                                            */
/*==============================================================*/
create unique index EMPRESA_PK on EMPRESA (
ID_EMPRESA
);

/*==============================================================*/
/* Table: NOTIFICACOES                                          */
/*==============================================================*/
create table NOTIFICACOES (
   ID_NOTIFICACAO       SERIAL               not null,
   USER_ID              INT4                 not null,
   ID_GESTOR_ADMIN      INT4                 not null,
   TITULONOTIFICACAO    VARCHAR(255)         not null,
   DESCRICAO            VARCHAR(500)         not null,
   ALVO_NOTIFICACAO     VARCHAR(100)         not null,
   constraint PK_NOTIFICACOES primary key (ID_NOTIFICACAO)
);

/*==============================================================*/
/* Index: NOTIFICACOES_PK                                       */
/*==============================================================*/
create unique index NOTIFICACOES_PK on NOTIFICACOES (
ID_NOTIFICACAO
);

/*==============================================================*/
/* Index: RELATIONSHIP_16_FK                                    */
/*==============================================================*/
create  index RELATIONSHIP_16_FK on NOTIFICACOES (
USER_ID,
ID_GESTOR_ADMIN
);

/*==============================================================*/
/* Table: PROPOSTA                                              */
/*==============================================================*/
create table PROPOSTA (
   ID_PROPOSTA          SERIAL               not null,
   USER_ID              INT4                 not null,
   ID_GESTOR_ADMIN      INT4                 not null,
   ID_EMPRESA           INT4                 not null,
   ID_TIPOPROPOSTA      INT4                 not null,
   ID_TIPOCONTRATO      INT4                 not null,
   TITULO               VARCHAR(255)         not null,
   LOCALTRABALHO        VARCHAR(100)         not null,
   DESCRICAO            VARCHAR(500)         not null,
   CONTACTOENTREVISTA   VARCHAR(100)         not null,
   VALIDADA             BOOL                 not null,
   constraint PK_PROPOSTA primary key (ID_PROPOSTA)
);

/*==============================================================*/
/* Index: PROPOSTA_PK                                           */
/*==============================================================*/
create unique index PROPOSTA_PK on PROPOSTA (
ID_PROPOSTA
);

/*==============================================================*/
/* Index: RELATIONSHIP_11_FK                                    */
/*==============================================================*/
create  index RELATIONSHIP_11_FK on PROPOSTA (
ID_TIPOPROPOSTA
);

/*==============================================================*/
/* Index: RELATIONSHIP_12_FK                                    */
/*==============================================================*/
create  index RELATIONSHIP_12_FK on PROPOSTA (
ID_TIPOCONTRATO
);

/*==============================================================*/
/* Index: RELATIONSHIP_15_FK                                    */
/*==============================================================*/
create  index RELATIONSHIP_15_FK on PROPOSTA (
ID_EMPRESA
);

/*==============================================================*/
/* Index: VALIDARPROPOSTA_FK                                    */
/*==============================================================*/
create  index VALIDARPROPOSTA_FK on PROPOSTA (
USER_ID,
ID_GESTOR_ADMIN
);

/*==============================================================*/
/* Table: RELATIONSHIP_1                                        */
/*==============================================================*/
create table RELATIONSHIP_1 (
   ID_CURSO             INT4                 not null,
   USER_ID              INT4                 not null,
   ID_ALUNO             INT4                 not null,
   constraint PK_RELATIONSHIP_1 primary key (ID_CURSO, USER_ID, ID_ALUNO)
);

/*==============================================================*/
/* Index: RELATIONSHIP_1_PK                                     */
/*==============================================================*/
create unique index RELATIONSHIP_1_PK on RELATIONSHIP_1 (
ID_CURSO,
USER_ID,
ID_ALUNO
);

/*==============================================================*/
/* Index: RELATIONSHIP_1_FK                                     */
/*==============================================================*/
create  index RELATIONSHIP_1_FK on RELATIONSHIP_1 (
ID_CURSO
);

/*==============================================================*/
/* Index: RELATIONSHIP_2_FK                                     */
/*==============================================================*/
create  index RELATIONSHIP_2_FK on RELATIONSHIP_1 (
USER_ID,
ID_ALUNO
);

/*==============================================================*/
/* Table: RELATIONSHIP_2                                        */
/*==============================================================*/
create table RELATIONSHIP_2 (
   ID_CURSO             INT4                 not null,
   ID_ANOS              INT4                 not null,
   constraint PK_RELATIONSHIP_2 primary key (ID_CURSO, ID_ANOS)
);

/*==============================================================*/
/* Index: RELATIONSHIP_2_PK                                     */
/*==============================================================*/
create unique index RELATIONSHIP_2_PK on RELATIONSHIP_2 (
ID_CURSO,
ID_ANOS
);

/*==============================================================*/
/* Index: RELATIONSHIP_3_FK                                     */
/*==============================================================*/
create  index RELATIONSHIP_3_FK on RELATIONSHIP_2 (
ID_CURSO
);

/*==============================================================*/
/* Index: RELATIONSHIP_4_FK                                     */
/*==============================================================*/
create  index RELATIONSHIP_4_FK on RELATIONSHIP_2 (
ID_ANOS
);

/*==============================================================*/
/* Table: RELATIONSHIP_3                                        */
/*==============================================================*/
create table RELATIONSHIP_3 (
   USER_ID              INT4                 not null,
   ID_ALUNO             INT4                 not null,
   ID_AREAINTERESSE     INT4                 not null,
   constraint PK_RELATIONSHIP_3 primary key (USER_ID, ID_ALUNO, ID_AREAINTERESSE)
);

/*==============================================================*/
/* Index: RELATIONSHIP_3_PK                                     */
/*==============================================================*/
create unique index RELATIONSHIP_3_PK on RELATIONSHIP_3 (
USER_ID,
ID_ALUNO,
ID_AREAINTERESSE
);

/*==============================================================*/
/* Index: RELATIONSHIP_5_FK                                     */
/*==============================================================*/
create  index RELATIONSHIP_5_FK on RELATIONSHIP_3 (
USER_ID,
ID_ALUNO
);

/*==============================================================*/
/* Index: RELATIONSHIP_6_FK                                     */
/*==============================================================*/
create  index RELATIONSHIP_6_FK on RELATIONSHIP_3 (
ID_AREAINTERESSE
);

/*==============================================================*/
/* Table: RELATIONSHIP_4                                        */
/*==============================================================*/
create table RELATIONSHIP_4 (
   USER_ID              INT4                 not null,
   ID_ALUNO             INT4                 not null,
   ID_COMPETENCIA_SKILL INT4                 not null,
   constraint PK_RELATIONSHIP_4 primary key (USER_ID, ID_ALUNO, ID_COMPETENCIA_SKILL)
);

/*==============================================================*/
/* Index: RELATIONSHIP_4_PK                                     */
/*==============================================================*/
create unique index RELATIONSHIP_4_PK on RELATIONSHIP_4 (
USER_ID,
ID_ALUNO,
ID_COMPETENCIA_SKILL
);

/*==============================================================*/
/* Index: RELATIONSHIP_7_FK                                     */
/*==============================================================*/
create  index RELATIONSHIP_7_FK on RELATIONSHIP_4 (
USER_ID,
ID_ALUNO
);

/*==============================================================*/
/* Index: RELATIONSHIP_8_FK                                     */
/*==============================================================*/
create  index RELATIONSHIP_8_FK on RELATIONSHIP_4 (
ID_COMPETENCIA_SKILL
);

/*==============================================================*/
/* Table: RELATIONSHIP_5                                        */
/*==============================================================*/
create table RELATIONSHIP_5 (
   ID_COMPETENCIA_SKILL INT4                 not null,
   ID_PROPOSTA          INT4                 not null,
   constraint PK_RELATIONSHIP_5 primary key (ID_COMPETENCIA_SKILL, ID_PROPOSTA)
);

/*==============================================================*/
/* Index: RELATIONSHIP_5_PK                                     */
/*==============================================================*/
create unique index RELATIONSHIP_5_PK on RELATIONSHIP_5 (
ID_COMPETENCIA_SKILL,
ID_PROPOSTA
);

/*==============================================================*/
/* Index: RELATIONSHIP_9_FK                                     */
/*==============================================================*/
create  index RELATIONSHIP_9_FK on RELATIONSHIP_5 (
ID_COMPETENCIA_SKILL
);

/*==============================================================*/
/* Index: RELATIONSHIP_10_FK                                    */
/*==============================================================*/
create  index RELATIONSHIP_10_FK on RELATIONSHIP_5 (
ID_PROPOSTA
);

/*==============================================================*/
/* Table: REMOCAO_ESTUDANTE                                     */
/*==============================================================*/
create table REMOCAO_ESTUDANTE (
   ID_REMOCAO           SERIAL               not null,
   ADM_USER_ID          INT4                 not null,
   ID_GESTOR_ADMIN      INT4                 not null,
   USER_ID              INT4                 not null,
   ID_ALUNO             INT4                 not null,
   VALIDACAO_REMOCAO    BOOL                 not null,
   constraint PK_REMOCAO_ESTUDANTE primary key (ID_REMOCAO)
);

/*==============================================================*/
/* Index: REMOCAO_ESTUDANTE_PK                                  */
/*==============================================================*/
create unique index REMOCAO_ESTUDANTE_PK on REMOCAO_ESTUDANTE (
ID_REMOCAO
);

/*==============================================================*/
/* Index: PEDE_REMOCAO_FK                                       */
/*==============================================================*/
create  index PEDE_REMOCAO_FK on REMOCAO_ESTUDANTE (
USER_ID,
ID_ALUNO
);

/*==============================================================*/
/* Index: VALIDA_REMOCAO_FK                                     */
/*==============================================================*/
create  index VALIDA_REMOCAO_FK on REMOCAO_ESTUDANTE (
ADM_USER_ID,
ID_GESTOR_ADMIN
);

/*==============================================================*/
/* Table: TIPOCONTRATO                                          */
/*==============================================================*/
create table TIPOCONTRATO (
   ID_TIPOCONTRATO      SERIAL               not null,
   TIPOCONTRATO         VARCHAR(100)         not null,
   constraint PK_TIPOCONTRATO primary key (ID_TIPOCONTRATO)
);

/*==============================================================*/
/* Index: TIPOCONTRATO_PK                                       */
/*==============================================================*/
create unique index TIPOCONTRATO_PK on TIPOCONTRATO (
ID_TIPOCONTRATO
);

/*==============================================================*/
/* Table: TIPOPROPOSTA                                          */
/*==============================================================*/
create table TIPOPROPOSTA (
   ID_TIPOPROPOSTA      SERIAL               not null,
   NOMETIPOPROPOSTA     VARCHAR(100)         not null,
   constraint PK_TIPOPROPOSTA primary key (ID_TIPOPROPOSTA)
);

/*==============================================================*/
/* Index: TIPOPROPOSTA_PK                                       */
/*==============================================================*/
create unique index TIPOPROPOSTA_PK on TIPOPROPOSTA (
ID_TIPOPROPOSTA
);

alter table ADMIN
   add constraint FK_ADMIN_INHERITAN_USER foreign key (USER_ID)
      references "USER" (USER_ID)
      on delete restrict on update restrict;

alter table ADMIN_GESTOR_DEPARTAMENTOS
   add constraint FK_ADMIN_GE_INHERITAN_USER foreign key (USER_ID)
      references "USER" (USER_ID)
      on delete restrict on update restrict;

alter table ALUNO_EX_ALUNO
   add constraint FK_ALUNO_EX_INHERITAN_USER foreign key (USER_ID)
      references "USER" (USER_ID)
      on delete restrict on update restrict;

alter table CANDIDATURA
   add constraint FK_CANDIDAT_RELATIONS_PROPOSTA foreign key (ID_PROPOSTA)
      references PROPOSTA (ID_PROPOSTA)
      on delete restrict on update restrict;

alter table CANDIDATURA
   add constraint FK_CANDIDAT_RELATIONS_ALUNO_EX foreign key (USER_ID, ID_ALUNO)
      references ALUNO_EX_ALUNO (USER_ID, ID_ALUNO)
      on delete restrict on update restrict;

alter table NOTIFICACOES
   add constraint FK_NOTIFICA_RELATIONS_ADMIN_GE foreign key (USER_ID, ID_GESTOR_ADMIN)
      references ADMIN_GESTOR_DEPARTAMENTOS (USER_ID, ID_GESTOR_ADMIN)
      on delete restrict on update restrict;

alter table PROPOSTA
   add constraint FK_PROPOSTA_RELATIONS_TIPOPROP foreign key (ID_TIPOPROPOSTA)
      references TIPOPROPOSTA (ID_TIPOPROPOSTA)
      on delete restrict on update restrict;

alter table PROPOSTA
   add constraint FK_PROPOSTA_RELATIONS_TIPOCONT foreign key (ID_TIPOCONTRATO)
      references TIPOCONTRATO (ID_TIPOCONTRATO)
      on delete restrict on update restrict;

alter table PROPOSTA
   add constraint FK_PROPOSTA_RELATIONS_EMPRESA foreign key (ID_EMPRESA)
      references EMPRESA (ID_EMPRESA)
      on delete restrict on update restrict;

alter table PROPOSTA
   add constraint FK_PROPOSTA_VALIDARPR_ADMIN_GE foreign key (USER_ID, ID_GESTOR_ADMIN)
      references ADMIN_GESTOR_DEPARTAMENTOS (USER_ID, ID_GESTOR_ADMIN)
      on delete restrict on update restrict;

alter table RELATIONSHIP_1
   add constraint FK_RELATION_RELATIONS_CURSOS foreign key (ID_CURSO)
      references CURSOS (ID_CURSO)
      on delete restrict on update restrict;

alter table RELATIONSHIP_1
   add constraint FK_RELATION_RELATIONS_ALUNO_EX foreign key (USER_ID, ID_ALUNO)
      references ALUNO_EX_ALUNO (USER_ID, ID_ALUNO)
      on delete restrict on update restrict;

alter table RELATIONSHIP_2
   add constraint FK_RELATION_RELATIONS_CURSOS foreign key (ID_CURSO)
      references CURSOS (ID_CURSO)
      on delete restrict on update restrict;

alter table RELATIONSHIP_2
   add constraint FK_RELATION_RELATIONS_ANOS_CUR foreign key (ID_ANOS)
      references ANOS_CURSO (ID_ANOS)
      on delete restrict on update restrict;

alter table RELATIONSHIP_3
   add constraint FK_RELATION_RELATIONS_ALUNO_EX foreign key (USER_ID, ID_ALUNO)
      references ALUNO_EX_ALUNO (USER_ID, ID_ALUNO)
      on delete restrict on update restrict;

alter table RELATIONSHIP_3
   add constraint FK_RELATION_RELATIONS_AREAS_IN foreign key (ID_AREAINTERESSE)
      references AREAS_INTERESSE (ID_AREAINTERESSE)
      on delete restrict on update restrict;

alter table RELATIONSHIP_4
   add constraint FK_RELATION_RELATIONS_ALUNO_EX foreign key (USER_ID, ID_ALUNO)
      references ALUNO_EX_ALUNO (USER_ID, ID_ALUNO)
      on delete restrict on update restrict;

alter table RELATIONSHIP_4
   add constraint FK_RELATION_RELATIONS_COMPETEN foreign key (ID_COMPETENCIA_SKILL)
      references COMPETENCIAS_SOFT_SKILLS (ID_COMPETENCIA_SKILL)
      on delete restrict on update restrict;

alter table RELATIONSHIP_5
   add constraint FK_RELATION_RELATIONS_PROPOSTA foreign key (ID_PROPOSTA)
      references PROPOSTA (ID_PROPOSTA)
      on delete restrict on update restrict;

alter table RELATIONSHIP_5
   add constraint FK_RELATION_RELATIONS_COMPETEN foreign key (ID_COMPETENCIA_SKILL)
      references COMPETENCIAS_SOFT_SKILLS (ID_COMPETENCIA_SKILL)
      on delete restrict on update restrict;

alter table REMOCAO_ESTUDANTE
   add constraint FK_REMOCAO__PEDE_REMO_ALUNO_EX foreign key (USER_ID, ID_ALUNO)
      references ALUNO_EX_ALUNO (USER_ID, ID_ALUNO)
      on delete restrict on update restrict;

alter table REMOCAO_ESTUDANTE
   add constraint FK_REMOCAO__VALIDA_RE_ADMIN_GE foreign key (ADM_USER_ID, ID_GESTOR_ADMIN)
      references ADMIN_GESTOR_DEPARTAMENTOS (USER_ID, ID_GESTOR_ADMIN)
      on delete restrict on update restrict;