const multer = require('multer');


const storage = multer.diskStorage({
  destination: function(req, file, cb) {
    cb(null, './src/uploads/'); 
  },
  filename: function(req, file, cb) {
    cb(null, new Date().toISOString().replace(/:/g, '-') + file.originalname);
  }
});


const upload = multer({ storage: storage });

const upload_create = (req, res) => {
    if (req.file) {
        res.json({ message: 'Imagem carregada com sucesso!', file: req.file });
    } else {
        res.status(400).send('Erro no upload da imagem');
    }
};

module.exports = { upload_create, upload };
