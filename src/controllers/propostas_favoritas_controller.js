const db = require('../models');

// Buscar favoritos de um aluno
exports.getFavoritosByAluno = async (req, res) => {
    try {
        const { userId } = req.params;

        const favoritos = await db.propostas_favoritas.findAll({
            where: { use_user_id: userId },
            include: [
                {
                    model: db.proposta,
                    as: 'proposta',
                    required: true
                }
            ]
        });

        const propostas = [];
        const vistos = new Set();

        favoritos.forEach(fav => {
            if (fav.proposta && !vistos.has(fav.proposta.id_proposta)) {
                vistos.add(fav.proposta.id_proposta);
                propostas.push(fav.proposta);
            }
        });

        res.json(propostas)
    } catch (err) {
        console.error("Erro ao buscar favoritos:", err);
        res.status(500).json({ erro: 'Erro ao buscar favoritos' });
    }
};

// Adicionar proposta aos favoritos
exports.adicionarFavorito = async (req, res) => {
    try {
        const { userId, propostaId } = req.body;

        const [favorito, created] = await db.propostas_favoritas.findOrCreate({
            where: {
                use_user_id: userId,
                id_proposta: propostaId
            }
        });

        res.json({ sucesso: created, favorito });
    } catch (err) {
        res.status(500).json({ erro: 'Erro ao adicionar favorito' });
    }
};

// Remover proposta dos favoritos
exports.removerFavorito = async (req, res) => {
    try {
        const { userId, propostaId } = req.body;

        const apagado = await db.propostas_favoritas.destroy({
            where: {
                use_user_id: userId,
                id_proposta: propostaId
            }
        });

        res.json({ sucesso: apagado > 0 });
    } catch (err) {
        res.status(500).json({ erro: 'Erro ao remover favorito' });
    }
};
