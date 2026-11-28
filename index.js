const express = require('express');

const app = express();
app.disable('x-powered-by');

const PORT = process.env.PORT || 3000;
const TARGET_URL = 'https://ghostscreen.app/no-signal?present=1#s=eyJsb2dvIjoiTk8gU0lHTkFMIiwiYXV0b1N0YXJ0IjpmYWxzZSwibW9kZSI6InN0YXRpYyIsImlucHV0IjoiQVYtMSIsImNoYW5uZWwiOiJIQUNLIElOQ09NSU5HLi4uIiwic2hvd0JveCI6dHJ1ZSwic2hvd0Nsb2NrIjp0cnVlLCJhdXRvQWN0aW9uRnJlcSI6Mywic291bmRPbiI6ZmFsc2V9';

// Redirección directa desde la raíz
app.get('/', (req, res) => {
    res.redirect(302, TARGET_URL);
});

// Cualquier otra ruta responde sin contenido visible
app.use((req, res) => {
    res.status(404).end();
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
