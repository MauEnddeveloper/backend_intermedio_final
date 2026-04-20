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
├── app.js  
├── db.js  

/frontend  
├── index.html  
├── styles.css  
├── layout.js  

---

## ⚙️ Instalación

1. Clonar repositorio

```bash
git clone https://github.com/MauEnddeveloper/backend_intermedio_final.git
```
cd backend_intermedio_final
Instalar dependencias
npm install
Configurar base de datos en backend/db.js
```
const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'TU_PASSWORD',
    database: 'employees'
});
```
Ejecutar servidor
```nodemon app.js```

# 🌐 Acceso

Frontend:
http://localhost:3000

Swagger:
http://localhost:3000/api-docs

# 📌 Endpoints principales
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

# 📊 Dashboard

GET /api/dashboard/resumen
Obtiene totales de empleados e incidencias

# 🧠 Funcionalidades
Visualización de empleados
Visualización de departamentos
Gestión de incidencias (crear y listar)
Dashboard con métricas
Navegación tipo SPA (sin recargar)
Integración con API externa (clima)

# ⚠️ Configuración importante

Antes de ejecutar el proyecto, es necesario configurar la conexión a MySQL:

Abrir el archivo backend/db.js
Modificar las credenciales según tu entorno local
Asegurarse de tener la base de datos employees instalada

Ejemplo:

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'TU_PASSWORD',
    database: 'employees'
});


# 👨‍💻 Autor

Mauricio Verlon

