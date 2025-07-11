const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: function(req, file, cb) {
    cb(null, './src/uploads/');
  },
  filename: function(req, file, cb) {
    const sanitizedFilename = new Date().toISOString().replace(/:/g, '-') + file.originalname.normalize("NFD").replace(/[\u0300-\u036f]/g, '');
    cb(null, sanitizedFilename);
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
