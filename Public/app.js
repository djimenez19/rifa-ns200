
const container = document.querySelector('#numbers');
const selection = document.querySelector('#selection');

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

    const disponibles = numeros.filter(n => n.estado === 'disponible').length;
    const reservados = numeros.filter(n => n.estado === 'reservado').length;
    const pagados = numeros.filter(n => n.estado === 'pagado').length;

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
          selected.add(n);
        }

        button.classList.toggle('selected', selected.has(n));
        actualizarSeleccion();
      });

      container.appendChild(button);
    });

    selection.textContent =
      `Disponibles: ${disponibles} | Reservados: ${reservados} | Pagados: ${pagados}. Ningún número seleccionado.`;

  } catch (error) {
    container.innerHTML = 'Error al cargar los números.';
    selection.textContent = error.message;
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

cargarNumeros();
