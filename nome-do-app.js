const express = require('express'); 
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Servidor Express funcionando! observe que a rota é definida como o endpoint raiz.');
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
