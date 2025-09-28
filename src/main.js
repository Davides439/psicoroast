 // Mostrar preguntas extra después de elegir estado de ánimo
        const estadoSelect = document.getElementById('estado');
        const preguntasExtra = document.getElementById('preguntas-extra');
        const form = document.getElementById('support-form');
        const formSection = document.getElementById('form-section');
        const roastSection = document.getElementById('roast-section');
        const roastText = document.getElementById('roast-text');
        const memeImg = document.getElementById('meme-img');
        const continuarBtn = document.getElementById('continuar-btn');

        estadoSelect.addEventListener('change', function() {
            preguntasExtra.classList.remove('hidden');
        });

        // Memes por estado de ánimo
        const memes = {
            triste: {
                url: "https://i.imgflip.com/4/30b1gx.jpg", // "Sad Pablo Escobar"
                alt: "Pablo Escobar triste solo"
            },
            feliz: {
                url: "https://i.imgflip.com/5w3b1g.jpg", // "This is fine"
                alt: "Perro en llamas diciendo 'This is fine'"
            },
            estresado: {
                url: "https://i.imgflip.com/1ur9b0.jpg", // "Distracted boyfriend"
                alt: "Novio distraído con el estrés"
            },
            aburrido: {
                url: "https://i.imgflip.com/2fm6x.jpg", // "Grumpy Cat"
                alt: "Gato gruñón aburrido"
            }
        };

        // Roasts por estado de ánimo
        function generarRoast(nombre, edad, estado, estres, sueno, tiempo) {
            let roast = "";
            switch (estado) {
                case "triste":
                    roast += `Vaya, ${nombre}, con ${edad} años y ya tan dramático. Si llorar fuera deporte olímpico, seguro ya tendrías medalla. `;
                    roast += "Pero tranquilo, siempre puedes escribir poesía oscura en tu cuaderno invisible. ";
                    break;
                case "feliz":
                    roast += `¡Qué bien, ${nombre}! Ser feliz en estos tiempos es como decir que te gusta el brócoli: nadie te cree. `;
                    roast += "Sigue negando la realidad, la negación es el primer paso para... bueno, para nada realmente.";
                    break;
                case "estresado":
                    roast += `¿Estresado, ${nombre}? No te preocupes, hay gente que nunca cumple plazos y aún así respira. `;
                    roast += "Tu nivel de estrés solo es superado por el WiFi de la biblioteca.";
                    break;
                case "aburrido":
                    roast += `¿Aburrido a los ${edad}? Tu vida debe ser tan emocionante como un PowerPoint sin transiciones. `;
                    roast += "Pero hey, al menos no tienes que fingir interés en tus propios hobbies.";
                    break;
                default:
                    roast += "Wow, ni tú sabes cómo te sientes. Eso sí es un plot twist.";
            }
            // Añadir detalles sarcásticos según respuestas
            if (estres === "ignoro") {
                roast += " Ignorar el estrés es una gran estrategia... hasta que te explota el ojo.";
            } else if (estres === "lloro") {
                roast += " Llorar en silencio: clásico, digno de telenovela de las 3pm.";
            } else if (estres === "memes") {
                roast += " Ver memes para manejar el estrés: el psicólogo de nuestra generación.";
            } else if (estres === "ejercicio") {
                roast += " Hacer ejercicio... seguro, y yo soy el hada de los dientes.";
            }
            if (sueno === "menos5") {
                roast += " Dormir menos de 5 horas: ¿acaso eres un murciélago o solo te gusta sufrir?";
            } else if (sueno === "5a7") {
                roast += " Entre 5 y 7 horas... lo justo para sobrevivir, pero no para tener dignidad.";
            } else if (sueno === "8mas") {
                roast += " 8 horas o más... ¿y todavía te quejas? Algunos ni en dos vidas.";
            }
            if (tiempo) {
                roast += ` Tiempo libre: "${tiempo.trim()}". Wow, ni Netflix te aguanta tanto.`;
            }
            roast += "<br><br><b>Gracias por confiar en nuestro 'apoyo'. ¡No olvides recomendarnos a tus enemigos!</b>";
            return roast;
        }

        form.addEventListener('submit', function(e) {
            e.preventDefault();
            // Validar campos
            const nombre = document.getElementById('nombre').value.trim() || "Anónimo";
            const edad = document.getElementById('edad').value.trim() || "¿?";
            const estado = document.getElementById('estado').value;
            const estres = document.getElementById('estres').value;
            const sueno = document.getElementById('sueno').value;
            const tiempo = document.getElementById('tiempo').value.trim();

            // Mostrar roast
            formSection.classList.add('hidden');
            roastSection.classList.remove('hidden');
            roastText.innerHTML = generarRoast(nombre, edad, estado, estres, sueno, tiempo);

            // Mostrar meme
            if (memes[estado]) {
                memeImg.src = memes[estado].url;
                memeImg.alt = memes[estado].alt;
                memeImg.style.display = "block";
            } else {
                memeImg.style.display = "none";
            }
        });