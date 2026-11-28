const express = require('express');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3000;
const TARGET_URL = 'https://ghostscreen.app/no-signal?present=1#s=eyJsb2dvIjoiTk8gU0lHTkFMIiwiYXV0b1N0YXJ0IjpmYWxzZSwibW9kZSI6InN0YXRpYyIsImlucHV0IjoiQVYtMSIsImNoYW5uZWwiOiJIQUNLIElOQ09NSU5HLi4uIiwic2hvd0JveCI6dHJ1ZSwic2hvd0Nsb2NrIjp0cnVlLCJhdXRvQWN0aW9uRnJlcSI6Mywic291bmRPbiI6ZmFsc2V9';

// 1. Endpoint para consumir la web (obtener su contenido)
app.get('/consumir', async (req, res) => {
    try {
        console.log(`Consumiendo contenido de: ${TARGET_URL}`);
        const response = await axios.get(TARGET_URL);

        // Enviamos el contenido HTML obtenido como respuesta
        res.send(response.data);
    } catch (error) {
        console.error('Error al consumir la web:', error.message);
        res.status(500).json({ error: 'Hubo un error al intentar consumir la web.' });
    }
});

// 2. Endpoint para redireccionar a la web
app.get('/redireccionar', (req, res) => {
    console.log(`Redireccionando a: ${TARGET_URL}`);
    res.redirect(301, TARGET_URL);
});

// 3. Endpoint raíz para tener una vista general
app.get('/', (req, res) => {
    res.send(`
        <h1>API Node.js - Soluciones LYD</h1>
        <p>Esta es una API sencilla con las siguientes rutas:</p>
        <ul>
            <li><a href="/consumir">/consumir</a> - Obtiene el código fuente de ${TARGET_URL} y lo muestra.</li>
            <li><a href="/redireccionar">/redireccionar</a> - Te redirige automáticamente a ${TARGET_URL}.</li>
        </ul>
    `);
});

app.listen(PORT, () => {
    console.log(`Servidor API ejecutándose en http://localhost:${PORT}`);
});
