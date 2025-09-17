document.addEventListener("DOMContentLoaded", () => {
    // ===============================
    // 🚀 SECCIÓN TEST (test.html)
    // ===============================
    const startBtn = document.getElementById("start-btn");

    if (startBtn) {
        console.log("✅ Estoy en test.html");

        startBtn.addEventListener("click", () => {
            document.querySelector(".container-start").style.display = "none";
            document.querySelector(".card-block").style.display = "block";
        });

        // Preguntas
        var preguntas = [
            "¿Qué buscas en un compañero?",
            "¿Cómo es tu espacio en casa?",
            "¿Qué tanta energía tienes para pasear?",
            "¿Qué te emociona más al ver un perrito en el refugio?"
        ];

        var opciones = [
            ["Amor y compañía constante 💕", "Alegría y juego 🎾", "Aventura y protección 🛡️"],
            ["Pequeño, como un depa 🏢", "Normal, una casita cómoda 🏠", "Grande, con patio o campo 🌳"],
            ["Caminatas cortas 🚶", "Paseos medianos diarios 🚶‍♂️🐕", "Largos recorridos y correr 🏃"],
            ["Que me mire con ojitos tiernos 🥺", "Que mueva la cola y quiera jugar 🐶", "Que se vea fuerte pero dulce 🐺"]
        ];

        let puntajePorOpcion = [
            [4, 5, 2],
            [4, 5, 2],
            [4, 5, 2],
            [4, 5, 2]
        ];

        // Resultados
        let resultados = [
            { rango: [8, 12], texto: "Tu perrito ideal es un Chihuahua 🐶, pequeño y cariñoso." },
            { rango: [13, 16], texto: "Tu perrito ideal es un Beagle 🐕, alegre y juguetón." },
            { rango: [17, 20], texto: "Tu perrito ideal es un Labrador 🦮, activo y protector." }
        ];

        var puntaje = 0;
        var i = 0;

        function actualizarPuntaje(indiceOpcion) {
            puntaje = puntaje + puntajePorOpcion[i][indiceOpcion];
            i = i + 1;

            if (i < preguntas.length) {
                siguientePregunta();
            } else {
                // Resultado final
                let mensaje = "No encontramos resultado.";

                for (let r of resultados) {
                    if (puntaje >= r.rango[0] && puntaje <= r.rango[1]) {
                        mensaje = r.texto;
                        break;
                    }
                }

                alert(mensaje + " (Tu puntaje fue: " + puntaje + ")");

                // Ocultar preguntas y botones
                document.getElementById("pregunta").innerHTML = "";
                document.getElementById("op1").style.display = "none";
                document.getElementById("op2").style.display = "none";
                document.getElementById("op3").style.display = "none";

                // Mostrar botón de volver a intentarlo
                mostrarBotonReintentar();
            }
        }

        function siguientePregunta() {
            document.getElementById("pregunta").innerHTML = preguntas[i];
            document.getElementById("op1").innerHTML = opciones[i][0];
            document.getElementById("op2").innerHTML = opciones[i][1];
            document.getElementById("op3").innerHTML = opciones[i][2];
        }

        function mostrarBotonReintentar() {
            const btnReintentar = document.createElement("button");
            btnReintentar.textContent = "Volver a intentarlo 🔄";
            btnReintentar.classList.add("btn-reintentar");

            // Estilo centrado directo
            btnReintentar.style.display = "block";
            btnReintentar.style.margin = "20px auto";

            btnReintentar.addEventListener("click", reiniciarTest);

            document.querySelector(".card-block").appendChild(btnReintentar);
        }

        function reiniciarTest() {
            puntaje = 0;
            i = 0;

            // Quitar botón si ya existe
            const btn = document.querySelector(".btn-reintentar");
            if (btn) btn.remove();

            // Mostrar opciones otra vez
            document.getElementById("op1").style.display = "block";
            document.getElementById("op2").style.display = "block";
            document.getElementById("op3").style.display = "block";

            // Reiniciar preguntas
            siguientePregunta();
        }

        siguientePregunta();

        document.getElementById("op1").addEventListener("click", function () {
            actualizarPuntaje(0);
        });
        document.getElementById("op2").addEventListener("click", function () {
            actualizarPuntaje(1);
        });
        document.getElementById("op3").addEventListener("click", function () {
            actualizarPuntaje(2);
        });
    }

    if (document.body.id === "contacto") {
        console.log(" Estoy en contacto.html, mostrando mensaje...");

        const message = document.createElement("div");
        message.className = "floating-message";
        message.textContent = "¡Hola! 👋 Completa el formulario y contáctanos";

        document.body.appendChild(message);

        setTimeout(() => {
            message.style.opacity = "0";
            message.style.transform = "translateY(-10px)";
        }, 6000);
    }
});












