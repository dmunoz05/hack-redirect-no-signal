const express = require('express');

const app = express();
app.disable('x-powered-by');

const PORT = process.env.PORT || 3000;
const TARGET_URL = 'https://ghostscreen.app/no-signal';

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
