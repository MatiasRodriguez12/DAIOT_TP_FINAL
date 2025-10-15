// mqttClient.js
const mqtt = require('mqtt');
const fs = require('fs');
const path = require('path');
var pool = require('../mysql-connector')

const certsPath = path.resolve(__dirname, 'certs');
const KEY  = fs.readFileSync(path.join(certsPath, '2025-Mosquitto-DAIoT-privkey.pem'));
const CERT = fs.readFileSync(path.join(certsPath, '2025-Mosquitto-DAIoT-cert.pem'));
const CA   = fs.readFileSync(path.join(certsPath, '2025-Mosquitto-DAIoT-CA.pem'));

const client = mqtt.connect({
    host: 'mosquitto.daiot.com.ar',
    port: 8883,
    protocol: 'mqtts',
    key: KEY,
    cert: CERT,
    ca: CA,
    clientId: 'backend-docker-' + Math.random().toString(16).substr(2, 8),
    rejectUnauthorized: false
});

client.on('connect', () => {
    console.log('✅ Conectado al broker MQTT AWS');
    client.subscribe('/tp/matias_rodriguez', (err) => {
        if (!err) console.log('📡 Suscrito a /tp/matias_rodriguez');
    });
});

client.on('message', (topic, message) => {
    console.log(`[${client.options.clientId}] 📥 Mensaje recibido en ${topic}: ${message.toString()}`);

    let data;
    try {
        data = JSON.parse(message.toString());
    } catch (err) {
        console.error('❌ Error parseando JSON:', err);
        return;
    }

    // Validación de campos obligatorios
    if (!data.dispositivo_id || data.temperatura === undefined || data.humedad === undefined) {
        console.error('❌ Datos incompletos en el mensaje MQTT');
        return;
    }

    // Consulta SQL
    const sql = `
        INSERT INTO lecturas_esp32 (dispositivo_id, temperatura, humedad)
        VALUES (?, ?, ?)
    `;

    // Ejecutar query para almacenar los datos
    pool.query(sql, [data.dispositivo_id, data.temperatura, data.humedad], (err, result) => {
        if (err) {
            console.error('❌ Error insertando en DB:', err);
        } else {
            console.log(`✅ Insertado en DB (id: ${result.insertId})`);
        }
    });
});

client.on('error', (err) => console.error('⚠️ Error MQTT:', err));
client.on('close', () => console.log('🔌 Conexión MQTT cerrada'));

module.exports = client;