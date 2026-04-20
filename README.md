# 📊 SGRH Dashboard - Sistema de Gestión de Recursos Humanos

Proyecto Full Stack desarrollado con **Node.js, Express y MySQL**, que permite la gestión de empleados, departamentos e incidencias desde una interfaz web tipo dashboard.

---

## 🚀 Tecnologías utilizadas

- Node.js
- Express
- MySQL
- HTML, CSS, JavaScript (Vanilla)
- Swagger (Documentación de API)

---

## 📁 Estructura del proyecto
/backend
app.js
db.js

/frontend
index.html
styles.css
layout.js


---

## ⚙️ Instalación

1. Clonar repositorio

bash
git clone <url-del-repo>
cd proyecto

2. Instalar dependencias
npm install

3. Configurar datos en db.js
const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'LOCAL_PASSWORD',
    database: 'employees'
});

4. Ejecutar servidor
nodemon app.js

🌐 Acceso

Frontend:
http://localhost:3000

Swagger:
http://localhost:3000/api-docs

📌 Endpoints principales
👤 Empleados

GET /api/empleados
Obtiene lista de empleados

🏢 Departamentos

GET /api/departamentos
Obtiene todos los departamentos

⚠️ Incidencias

GET /api/incidencias
Obtiene incidencias con información del empleado

POST /api/incidencias
Crea una nueva incidencia

Ejemplo JSON:

{
"emp_no": 10001,
"tipo": "Falta",
"fecha": "2026-04-20",
"descripcion": "No asistió",
"estatus": "Pendiente"
}

📊 Dashboard

GET /api/dashboard/resumen
Obtiene totales de empleados e incidencias

🧠 Funcionalidades
Visualización de empleados
Visualización de departamentos
Gestión de incidencias (crear y listar)
Dashboard con métricas
Navegación tipo SPA (sin recargar)
Integración con API externa (clima)

⚠️ Nota:
Es necesario configurar la conexión a MySQL en db.js con sus credenciales locales.


