const API = "http://localhost:3000/api";

/* =========================
RESUMEN
========================= */
fetch(`${API}/dashboard/resumen`)
.then(res => res.json())
.then(data => {
    document.getElementById('resumen').innerHTML = `
    <h3>Total Empleados</h3>
    <p style="font-size:24px; font-weight:bold;">
        ${data.total_empleados}
    </p>

    <h3>Incidencias</h3>
    <p style="font-size:20px;">
        ${data.total_incidencias}
    </p>
`;
})
.catch(err => console.error("Error resumen:", err));

/* =========================
EMPLEADOS
========================= */
fetch(`${API}/empleados`)
.then(res => res.json())
.then(data => {
    const tabla = document.getElementById('tablaEmpleados');
    tabla.innerHTML = '';

    data.forEach(emp => {
        tabla.innerHTML += `
            <tr>
                <td>${emp.emp_no}</td>
                <td>${emp.first_name}</td>
                <td>${emp.last_name}</td>
            </tr>
        `;
    });
})
.catch(err => console.error("Error empleados:", err));

/* =========================
INCIDENCIAS
========================= */
const tabla = document.getElementById('tablaIncidencias');
tabla.innerHTML = "<tr><td colspan='3'>Cargando...</td></tr>";

fetch(`${API}/incidencias`)
.then(res => res.json())
.then(data => {
    tabla.innerHTML = '';

    data.forEach(i => {
    tabla.innerHTML += `
        <tr>
            <td>${i.id_incidencia}</td>
            <td>${i.first_name}</td>
            <td>${i.tipo}</td>
            <td>${new Date(i.fecha).toLocaleDateString()}</td>
            <td>${i.descripcion}</td>
            <td style="color:${i.estatus === 'Pendiente' ? 'red' : 'green'}">
                ${i.estatus}
            </td>
        </tr>
    `;
});
})
.catch(err => console.error("Error incidencias:", err));

/* =========================
DEPARTAMENTOS
========================= */
fetch(`${API}/departamentos`)
.then(res => res.json())
.then(data => {
    const tabla = document.getElementById('tablaDepartamentos');
    tabla.innerHTML = '';

    data.forEach(d => {
        tabla.innerHTML += `
            <tr>
                <td>${d.dept_no}</td>
                <td>${d.dept_name}</td>
            </tr>
        `;
    });
});

/* =========================
CLIMA
========================= */
fetch('https://api.openweathermap.org/data/2.5/weather?q=Mexico City&appid=ee2d07c409d4b21b4b7818ce49c0764c&units=metric')
.then(res => res.json())
.then(data => {
    document.getElementById('clima').innerHTML = `
        <strong>CDMX</strong><br>
        ${new Date().toLocaleDateString()}<br>
        ${data.main.temp}°C
    `;
})
.catch(err => console.error("Error clima:", err));

const vistaDashboard = document.getElementById('vistaDashboard');
const vistaIncidencias = document.getElementById('vistaIncidencias');

const btnDashboard = document.getElementById('btnDashboard');
const btnIncidencias = document.getElementById('btnIncidencias');

// Dashboard
btnDashboard.addEventListener('click', () => {
    vistaDashboard.style.display = 'block';
    vistaIncidencias.style.display = 'none';
});

// Incidencias
btnIncidencias.addEventListener('click', () => {
    vistaDashboard.style.display = 'none';
    vistaIncidencias.style.display = 'block';
});

function crearIncidencia() {
    const data = {
        emp_no: document.getElementById('emp_no').value,
        tipo: document.getElementById('tipo').value,
        fecha: document.getElementById('fecha').value,
        descripcion: document.getElementById('descripcion').value,
        estatus: document.getElementById('estatus').value
    };

    fetch('http://localhost:3000/api/incidencias', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(response => {
        alert('Incidencia creada ✅');

        // limpiar campos
        document.getElementById('emp_no').value = '';
        document.getElementById('tipo').value = '';
        document.getElementById('fecha').value = '';
        document.getElementById('descripcion').value = '';

        // recargar tabla
        cargarIncidencias();
    })
    .catch(err => console.error(err));
}

function cargarIncidencias() {
    const tabla = document.getElementById('tablaIncidencias');
    tabla.innerHTML = '';

    fetch('http://localhost:3000/api/incidencias')
    .then(res => res.json())
    .then(data => {
        data.forEach(i => {
    tabla.innerHTML += `
        <tr>
            <td>${i.id_incidencia}</td>
            <td>${i.emp_no}</td>
            <td>${i.first_name}</td>
            <td>${i.tipo}</td>
            <td>${new Date(i.fecha).toLocaleDateString()}</td>
            <td>${i.descripcion}</td>
            <td style="color:${i.estatus === 'Pendiente' ? 'red' : 'green'}">
                ${i.estatus}
            </td>
        </tr>
    `;
});
    });
}

btnIncidencias.addEventListener('click', () => {
    vistaDashboard.style.display = 'none';
    vistaIncidencias.style.display = 'block';

    cargarIncidencias(); // 👈 esto es clave
});