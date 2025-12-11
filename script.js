
document.addEventListener("DOMContentLoaded", () => {
    // Desplazamiento suave para enlaces internos (si hubiera)
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", e => {
            const targetId = link.getAttribute("href");
            if (!targetId || targetId === "#") return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    });

    // Lógica del test AMAS-C
    const amasForm = document.getElementById("amas-form");
    const amasResultado = document.getElementById("amas-resultado");

    if (amasForm) {
        amasForm.addEventListener("submit", e => {
            e.preventDefault();

            const formData = new FormData(amasForm);
            let totalSi = 0;
            let totalNo = 0;

            for (const [key, value] of formData.entries()) {
                if (value === "si") totalSi++;
                else if (value === "no") totalNo++;
            }

            const total = totalSi + totalNo;
            if (total === 0) return;

            let nivel = "";
            let mensajeExtra = "";

            // Rango orientativo (no clínico)
            if (totalSi <= 15) {
                nivel = "bajo";
                mensajeExtra = "Tus respuestas sugieren un nivel bajo de ansiedad en este momento. Aun así, es válido buscar apoyo si algo te preocupa.";
            } else if (totalSi <= 30) {
                nivel = "moderado";
                mensajeExtra = "Tus respuestas reflejan un nivel moderado de ansiedad. Podría ser útil hablar con alguien de confianza o con un profesional de salud mental.";
            } else {
                nivel = "alto";
                mensajeExtra = "Tus respuestas indican un nivel alto de ansiedad. Te recomendamos buscar apoyo profesional para recibir orientación personalizada.";
            }

            amasResultado.innerHTML = `
                <strong>Resultado orientativo:</strong><br>
                Marcaste <strong>${totalSi}</strong> respuestas "Sí" de ${total}.<br>
                Esto sugiere un nivel <strong>${nivel}</strong> de ansiedad académica.<br><br>
                ${mensajeExtra}
                <br><br>
                <em>Este resultado es solo una guía y no sustituye una evaluación profesional.</em>
            `;
            amasResultado.classList.add("visible");
            amasResultado.scrollIntoView({ behavior: "smooth", block: "center" });
        });
    }

    // Lógica del Pulso Emocional
    const pulsoForm = document.getElementById("pulso-form");
    const pulsoResultado = document.getElementById("pulso-resultado");

    if (pulsoForm) {
        pulsoForm.addEventListener("submit", e => {
            e.preventDefault();

            const formData = new FormData(pulsoForm);
            let si = 0;
            let no = 0;

            for (const [, value] of formData.entries()) {
                if (value === "si") si++;
                else if (value === "no") no++;
            }

            let mensaje = "";

            if (si > no) {
                mensaje = "Nos alegra haber aportado un rayo de luz a tu día. Seguiremos trabajando para ti.";
            } else if (si === no) {
                mensaje = "Gracias por compartir tu experiencia. Aún hay cosas que debemos mejorar, y tus respuestas nos ayudan a seguir creciendo contigo.";
            } else {
                mensaje = "Gracias por tu sinceridad. Nos comprometemos a mejorar para que esta página sea un espacio que realmente te acompañe.";
            }

            pulsoResultado.textContent = mensaje;
            pulsoResultado.classList.add("visible");
            pulsoResultado.scrollIntoView({ behavior: "smooth", block: "center" });
        });
    }
});
