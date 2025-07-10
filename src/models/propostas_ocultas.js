module.exports = (sequelize, DataTypes) => {
    const PropostasOcultas = sequelize.define("propostas_ocultas", {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        id_proposta: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "proposta",
                key: "id_proposta",
            },
        },
        id_admin: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "USER",
                key: "user_id",
            },
        },
        data_ocultacao: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW,
        },
    }, {
        tableName: "propostas_ocultas",
        timestamps: false,
    });

    PropostasOcultas.associate = (models) => {
  PropostasOcultas.belongsTo(models.proposta, {
    foreignKey: 'id_proposta',
    as: 'proposta_ocultada',
  });
};

    return PropostasOcultas;
};
