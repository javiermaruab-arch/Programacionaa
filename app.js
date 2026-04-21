let listaInscripciones = []

const campoNombrePersona = document.getElementById('nombrePersona')
const campoActividadSeleccionada = document.getElementById('actividadSeleccionada')
const botonGuardar = document.getElementById('botonGuardar')
const cuerpoTablaInscripciones = document.getElementById('cuerpoTablaInscripciones')

botonGuardar.addEventListener('click', guardarInscripcion)

function guardarInscripcion() {
    const nombrePersona = campoNombrePersona.value.trim()
    const actividadSeleccionada = campoActividadSeleccionada.value
    const turnoMarcado = document.querySelector("input[name='turnoActividad']:checked")

    if (nombrePersona === "" || actividadSeleccionada === "" || !turnoMarcado) {
        alert('Todos los campos son obligatorios')
        return
    }

    const nuevaInscripcion = {
        nombre: nombrePersona,
        actividad: actividadSeleccionada,
        turno: turnoMarcado.value
    }

    listaInscripciones.push(nuevaInscripcion)

    limpiarFormulario()
    mostrarInscripciones()
}

function mostrarInscripciones() {
    cuerpoTablaInscripciones.innerHTML = ""

    listaInscripciones.forEach((inscripcion, indice) => {
        cuerpoTablaInscripciones.innerHTML += `
            <tr>
                <td>${inscripcion.nombre}</td>
                <td>${inscripcion.actividad}</td>
                <td>${inscripcion.turno}</td>
                <td>
                    <button class="btn btn-warning btn-sm me-2">Editar</button>
                    <button class="btn btn-danger btn-sm" onclick="borrarInscripcion(${indice})">
                        Borrar
                    </button>
                </td>
            </tr>
        `
    })
}

function limpiarFormulario() {
    campoNombrePersona.value = ""
    campoActividadSeleccionada.value = ""
    document.querySelectorAll("input[name='turnoActividad']").forEach(radio => radio.checked = false)
}

function borrarInscripcion(indice) {
    listaInscripciones.splice(indice, 1)
    mostrarInscripciones()
}