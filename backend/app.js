const express = require('express');
const cors = require('cors');
const db = require('./db');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, '../frontend')));

/* =========================
TEST SERVER
========================= */
app.get('/ping', (req, res) => {
    res.send('Servidor funcionando');
});

/* =========================
EMPLEADOS (SIMPLE)
========================= */
app.get('/api/empleados', (req, res) => {
    const sql = `
        SELECT emp_no, first_name, last_name
        FROM employees
        LIMIT 20
    `;

    db.query(sql, (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error en empleados');
        }
        res.json(results);
    });
});

/* =========================
INCIDENCIAS
========================= */
app.get('/api/incidencias', (req, res) => {
    const sql = `
        SELECT i.*, e.first_name
        FROM incidencias_rrhh i
        JOIN employees e ON i.emp_no = e.emp_no
        LIMIT 20
    `;

    db.query(sql, (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error incidencias');
        }
        res.json(results);
    });
});

/* =========================
RESUMEN
========================= */
app.get('/api/dashboard/resumen', (req, res) => {
    const sql = `
        SELECT 
        (SELECT COUNT(*) FROM employees) AS total_empleados,
        (SELECT COUNT(*) FROM incidencias_rrhh) AS total_incidencias
    `;

    db.query(sql, (err, result) => {
        if (err) return res.status(500).send(err);
        res.json(result[0]);
    });
});

/* =========================
DEPARTAMENTOS
========================= */
app.get('/api/departamentos', (req, res) => {
    const sql = `
        SELECT * FROM departments
    `;

    db.query(sql, (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error departamentos');
        }
        res.json(results);
    });
});

/* =========================
CREAR INCIDENCIA
========================= */
app.post('/api/incidencias', (req, res) => {
    const { emp_no, tipo, fecha, descripcion, estatus } = req.body;

    const sql = `
        INSERT INTO incidencias_rrhh
        (emp_no, tipo, fecha, descripcion, estatus)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(sql, [emp_no, tipo, fecha, descripcion, estatus], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error al crear incidencia');
        }

        res.json({
            message: 'Incidencia creada correctamente',
            id: result.insertId
        });
    });
});

/* =========================
SERVER
========================= */
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});
app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});