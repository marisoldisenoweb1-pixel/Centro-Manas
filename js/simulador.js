document.addEventListener('DOMContentLoaded', () => {

    // ----------------------------------------------------------------------
    // 1. FUNCIÓN CENTRAL DE INICIALIZACIÓN (Maneja un ÚNICO Simulador)
    // ----------------------------------------------------------------------

    /**
     * Inicializa toda la lógica del simulador para un contenedor específico.
     * @param {HTMLElement} simuladorCard - El elemento DIV con la clase .simulador-card
     */
    const inicializarSimulador = (simuladorCard) => {
        // --- Selectores del DOM: Buscamos dentro del contenedor (simuladorCard) ---
        // Usamos querySelector en lugar de getElementById
        const simuladorTitulo = simuladorCard.querySelector('.titulo-simulador');
        const escenarioTexto = simuladorCard.querySelector('.escenario-texto');
        const imagenEscenario = simuladorCard.querySelector('.imagen-escenario-container img');
        const opcionesContainer = simuladorCard.querySelector('.opciones-container');
        const feedbackMensaje = simuladorCard.querySelector('.feedback-mensaje');
        const siguienteEscenarioBtn = simuladorCard.querySelector('.btn-siguiente-escenario');

        let escenarios = []; // Array de escenarios para ESTA INSTANCIA
        let escenarioActualIndex = 0; // Índice de escenario para ESTA INSTANCIA

        // --- Función para cargar los escenarios desde un archivo JSON ---
        const cargarScenariosDesdeJSON = async (jsonFilePath) => {
            try {
                const response = await fetch(jsonFilePath);
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                escenarios = await response.json();
                if (escenarios.length === 0) {
                    simuladorCard.innerHTML = "<p>No hay escenarios disponibles para este simulador.</p>";
                    return;
                }
                cargarEscenario(); // Carga el primer escenario una vez que los datos estén listos.
            } catch (error) {
                console.error(`Error al cargar los escenarios del JSON (${jsonFilePath}):`, error);
                simuladorCard.innerHTML = "<p>Error al cargar el simulador. Por favor, revisa la ruta del JSON.</p>";
            }
        };

        // --- Función para cargar un escenario en el DOM ---
        const cargarEscenario = () => {
            if (escenarios.length === 0) return; // Salir si no hay datos

            const data = escenarios[escenarioActualIndex];

            // Resetear elementos visuales a su estado inicial.
            opcionesContainer.innerHTML = '';
            feedbackMensaje.style.display = 'none';
            feedbackMensaje.classList.remove('feedback-correcto', 'feedback-incorrecto');
            siguienteEscenarioBtn.style.display = 'none';
            
            // Actualizar el contenido del simulador con los datos del escenario actual.
            simuladorTitulo.textContent = data.titulo;
            escenarioTexto.textContent = data.escenario;
            imagenEscenario.src = data.imagen;
            imagenEscenario.alt = "Imagen del escenario: " + data.escenario;

            // Crear los botones de opciones dinámicamente.
            data.opciones.forEach(opcion => {
                const button = document.createElement('button');
                button.classList.add('opcion-btn', opcion.clase);
                button.dataset.esCorrecta = opcion.esCorrecta;
                button.innerHTML = opcion.texto;
                opcionesContainer.appendChild(button);
            });

            // Asegurarse de que las opciones estén visibles y habilitadas.
            opcionesContainer.style.display = 'flex';
            Array.from(opcionesContainer.children).forEach(btn => {
                btn.disabled = false;
                btn.classList.remove('correcta-respuesta', 'incorrecta-respuesta');
            });
        };

        // --- Función para manejar la respuesta del usuario ---
        const manejarRespuesta = (opcionSeleccionada) => {
            // Deshabilitar todos los botones de ESTE simulador
            Array.from(opcionesContainer.children).forEach(btn => {
                btn.disabled = true;
            });

            const esCorrecta = opcionSeleccionada.dataset.esCorrecta === 'true';

            // Actualizar el mensaje de feedback y aplicar estilos.
            if (esCorrecta) {
                opcionSeleccionada.classList.add('correcta-respuesta');
                feedbackMensaje.textContent = escenarios[escenarioActualIndex].feedbackCorrecto;
                feedbackMensaje.classList.add('feedback-correcto');
            } else {
                opcionSeleccionada.classList.add('incorrecta-respuesta');
                feedbackMensaje.textContent = escenarios[escenarioActualIndex].feedbackIncorrecto;
                feedbackMensaje.classList.add('feedback-incorrecto');
                // Marcar la correcta para que el usuario la vea
                const correctaBtn = opcionesContainer.querySelector('[data-es-correcta="true"]');
                if (correctaBtn) correctaBtn.classList.add('correcta-respuesta');
            }

            feedbackMensaje.style.display = 'block';
            opcionesContainer.style.display = 'none';

            // Configurar un temporizador para ocultar el feedback y mostrar el botón de siguiente escenario.
            setTimeout(() => {
                feedbackMensaje.style.display = 'none';
                siguienteEscenarioBtn.style.display = 'block';
            }, 7000); // El feedback se muestra durante 7 segundos.
        };

        // --- Event Listener para el contenedor de opciones (delegación de eventos) ---
        opcionesContainer.addEventListener('click', (event) => {
            const botonClickeado = event.target.closest('.opcion-btn');
            if (botonClickeado) {
                manejarRespuesta(botonClickeado);
            }
        });

        // --- Event Listener para el botón "Siguiente Escenario" ---
        siguienteEscenarioBtn.addEventListener('click', () => {
            escenarioActualIndex++; // Avanza al siguiente escenario.
            // Si ya se mostraron todos los escenarios, vuelve al primero para ciclar.
            if (escenarioActualIndex >= escenarios.length) {
                escenarioActualIndex = 0;
            }
            cargarEscenario(); // Carga el nuevo escenario.
        });

        // --- INICIO: Cargar los escenarios usando el atributo data-json ---
        const jsonFilePath = simuladorCard.dataset.json;
        if (jsonFilePath) {
            cargarScenariosDesdeJSON(jsonFilePath);
        } else {
             simuladorCard.innerHTML = "<p>ERROR: Falta el atributo 'data-json' en el contenedor del simulador.</p>";
        }

    }; // FIN de la función inicializarSimulador

    // ----------------------------------------------------------------------
    // 2. LÓGICA DE INICIO (Busca y Carga TODOS los Simuladores)
    // ----------------------------------------------------------------------

    // Busca todos los contenedores que tienen la clase 'simulador-card'.
    const todosLosSimuladores = document.querySelectorAll('.simulador-card');

    if (todosLosSimuladores.length > 0) {
        // Itera sobre cada uno y ejecuta la función de inicialización.
        todosLosSimuladores.forEach(simulador => {
            inicializarSimulador(simulador);
        });
    } else {
        console.warn("No se encontraron elementos con la clase .simulador-card en la página.");
    }


    // --- Lógica del menú de hamburguesa (se mantiene fuera del encapsulamiento del simulador) ---
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const mainNav = document.querySelector('.main-nav');
    const body = document.body;

    if (hamburgerMenu && mainNav) {
        hamburgerMenu.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            hamburgerMenu.classList.toggle('active');
            body.classList.toggle('nav-open');
        });
    }
});