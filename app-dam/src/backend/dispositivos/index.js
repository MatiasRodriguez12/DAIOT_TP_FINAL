const express = require('express')

const routerDispositivos = express.Router()

var pool = require('../mysql-connector')

routerDispositivos.get('/datos', function (req, res) {
  pool.query('SELECT * FROM lecturas_esp32 ORDER BY id DESC', function (err, result, fields) {
    if (err) {
      console.error('Error en la consulta:', err)
      return res.status(400).send(err)
    }

    res.status(200).json(result)
  })
})


module.exports = routerDispositivos
