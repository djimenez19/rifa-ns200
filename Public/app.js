
const container = document.querySelector('#numbers');
const selection = document.querySelector('#selection');
const reserveButton = document.querySelector('#reserveButton');
const reserveMessage = document.querySelector('#reserveMessage');

const selected = new Set();

async function cargarNumeros() {
  container.innerHTML = 'Cargando números...';

  try {
    const response = await fetch('/api/numeros');

    if (!response.ok) {
      throw new Error('No se pudieron cargar los números.');
    }

    const numeros = await response.json();
    container.innerHTML = '';

    numeros.forEach(item => {
      const n = item.numero;
      const button = document.createElement('button');

      button.type = 'button';
      button.textContent = String(n).padStart(3, '0');
      button.classList.add(item.estado);

      if (item.estado !== 'disponible') {
        button.disabled = true;
      }

      button.addEventListener('click', () => {
        if (selected.has(n)) {
          selected.delete(n);
        } else {
          if (selected.size >= 20) {
            reserveMessage.textContent =
              'Puedes seleccionar máximo 20 números.';
            return;
          }

          selected.add(n);
        }

        button.classList.toggle('selected', selected.has(n));
        actualizarSeleccion();
      });

      container.appendChild(button);
    });

    actualizarSeleccion();

  } catch (error) {
    container.textContent = 'Error al cargar los números.';
    reserveMessage.textContent = error.message;
  }
}

function actualizarSeleccion() {
  const numbers = [...selected]
    .sort((a, b) => a - b)
    .map(n => String(n).padStart(3, '0'));

  selection.textContent = numbers.length
    ? 'Seleccionados: ' + numbers.join(', ')
    : 'Ningún número seleccionado.';
}

reserveButton.addEventListener('click', async () => {
  const numeros = [...selected].sort((a, b) => a - b);
  const nombre = document.querySelector('#nombre').value.trim();
  const telefono = document.querySelector('#telefono').value.trim();

  if (numeros.length === 0) {
    reserveMessage.textContent = 'Selecciona al menos un número.';
    return;
  }

  if (!nombre || !telefono) {
    reserveMessage.textContent = 'Completa nombre y teléfono.';
    return;
  }

  reserveButton.disabled = true;
  reserveMessage.textContent = 'Procesando prueba de reserva...';

  try {
    const response = await fetch('/api/reservar', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        numeros,
        nombre,
        telefono
      })
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || 'No se pudo reservar.');
    }

    selected.clear();

    reserveMessage.textContent =
      'Prueba correcta. Reserva temporal hasta: ' +
      new Date(result.reservado_hasta).toLocaleString('es-CL');

    await cargarNumeros();

  } catch (error) {
    reserveMessage.textContent = error.message;
  } finally {
    reserveButton.disabled = false;
  }
});

cargarNumeros();
