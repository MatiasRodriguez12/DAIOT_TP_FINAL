//=======[ Settings, Imports & Data ]==========================================
const PORT = 3000;

const express = require('express');
const cors = require('cors');

const routerDispositivos = require('./dispositivos/index');
const client = require('./mqttclient/mqttclient');

//=======[ Express setup ]======================================================
const app = express();

const corsOptions = {
    origin: '*', // Solo para desarrollo
};

// Parse application/json
app.use(express.json());

// Servir archivos estáticos (si los tenés)
app.use(express.static('/home/node/app/static/'));

// Configurar CORS
app.use(cors(corsOptions));



// Router de dispositivos
app.use(routerDispositivos);



//=======[ Iniciar servidor ]==================================================
app.listen(PORT, () => {
    console.log(`🌐 NodeJS API corriendo en puerto ${PORT}`);
});