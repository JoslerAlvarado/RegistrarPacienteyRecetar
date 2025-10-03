let consultas = [];
let farmacia = [];
let editIndexConsulta = null;
let editIndexFarmacia = null;

// === CONSULTAS MÉDICAS ===
function registrarConsulta() {
  const nombre = document.getElementById('nombreConsulta').value.trim();
  const dni = document.getElementById('dniConsulta').value.trim();
  const motivo = document.getElementById('motivoConsulta').value.trim();

  if (!validarCampos(nombre, dni, motivo)) return;

  if (editIndexConsulta !== null) {
    // modo edición
    consultas[editIndexConsulta] = { nombre, dni, motivo };
    editIndexConsulta = null;
  } else {
    // modo registro nuevo
    if (consultas.find(c => c.dni === dni)) {
      alert("Este DNI ya está registrado.");
      return;
    }
    consultas.push({ nombre, dni, motivo });
  }

  mostrarConsultas();
  actualizarListaPacientesFarmacia();
  limpiarCampos(['nombreConsulta', 'dniConsulta', 'motivoConsulta']);
}

function mostrarConsultas() {
  const tabla = document.getElementById('tablaConsulta');
  tabla.innerHTML = '';
  consultas.forEach((c, i) => {
    tabla.innerHTML += `<tr>
      <td>${c.nombre}</td>
      <td>${c.dni}</td>
      <td>${c.motivo}</td>
      <td>
        <button class="btn btn-primary btn-sm" onclick="editarConsulta(${i})">Editar</button>
        <button class="btn btn-danger btn-sm" onclick="eliminarConsulta(${i})">Eliminar</button>
      </td>
    </tr>`;
  });
}

function editarConsulta(index) {
  const c = consultas[index];
  document.getElementById('nombreConsulta').value = c.nombre;
  document.getElementById('dniConsulta').value = c.dni;
  document.getElementById('motivoConsulta').value = c.motivo;
  editIndexConsulta = index;
}

function eliminarConsulta(index) {
  if (confirm("¿Estás seguro de eliminar esta consulta?")) {
    consultas.splice(index, 1);
    mostrarConsultas();
    actualizarListaPacientesFarmacia();
  }
}

// === FARMACIA ===
function registrarFarmacia() {
  const nombre = document.getElementById('nombreFarmacia').value;
  const dni = document.getElementById('dniFarmacia').value.trim();
  const medicamento = document.getElementById('medicamento').value;

  if (!validarCampos(nombre, dni, medicamento)) return;

  if (editIndexFarmacia !== null) {
    farmacia[editIndexFarmacia] = { nombre, dni, medicamento };
    editIndexFarmacia = null;
  } else {
    farmacia.push({ nombre, dni, medicamento });
  }

  mostrarFarmacia();
  limpiarCampos(['nombreFarmacia', 'dniFarmacia', 'medicamento']);
  actualizarListaPacientesFarmacia();
}

function mostrarFarmacia() {
  const tabla = document.getElementById('tablaFarmacia');
  tabla.innerHTML = '';
  farmacia.forEach((f, i) => {
    tabla.innerHTML += `<tr>
      <td>${f.nombre}</td>
      <td>${f.dni}</td>
      <td>${f.medicamento}</td>
      <td>
        <button class="btn btn-primary btn-sm" onclick="editarFarmacia(${i})">Editar</button>
        <button class="btn btn-danger btn-sm" onclick="eliminarFarmacia(${i})">Eliminar</button>
      </td>
    </tr>`;
  });
}

function editarFarmacia(index) {
  const f = farmacia[index];
  document.getElementById('nombreFarmacia').value = f.nombre;
  document.getElementById('dniFarmacia').value = f.dni;
  document.getElementById('medicamento').value = f.medicamento;
  editIndexFarmacia = index;
}

function eliminarFarmacia(index) {
  if (confirm("¿Seguro que deseas eliminar esta entrega de medicamento?")) {
    farmacia.splice(index, 1);
    mostrarFarmacia();
  }
}

// === FUNCIONES GENERALES ===
function validarCampos(nombre, dni, campoExtra) {
  if (nombre === '' || dni === '' || campoExtra === '') {
    alert("Todos los campos son obligatorios.");
    return false;
  }
  if (dni.length !== 8 || isNaN(dni)) {
    alert("DNI inválido. Debe tener 8 dígitos numéricos.");
    return false;
  }
  return true;
}

function limpiarCampos(ids) {
  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el.tagName === 'SELECT') {
      el.selectedIndex = 0;
    } else {
      el.value = '';
    }
  });
}

function actualizarListaPacientesFarmacia() {
  const select = document.getElementById('nombreFarmacia');
  select.innerHTML = '<option value="">Seleccione un paciente</option>';
  consultas.forEach(c => {
    const option = document.createElement('option');
    option.value = c.nombre;
    option.textContent = c.nombre;
    select.appendChild(option);
  });
}

function actualizarDniFarmacia() {
  const nombreSeleccionado = document.getElementById('nombreFarmacia').value;
  const paciente = consultas.find(c => c.nombre === nombreSeleccionado);
  document.getElementById('dniFarmacia').value = paciente ? paciente.dni : '';
}

// Inicializar
mostrarConsultas();
mostrarFarmacia();
