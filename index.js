const express = require('express');

const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hola desde mi contenedor\n');
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Escuchando en el puerto ${port}`);
});
