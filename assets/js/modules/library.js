const params = new URLSearchParams(window.location.search);
const muscleId = params.get("muscle");

const title = document.getElementById("muscleTitle");
const container = document.getElementById("exerciseContainer");

async function loadLibrary() {
    try {
        const muscleResponse = await fetch("../data/muscles.json");
        const muscles = await muscleResponse.json();

        const exerciseResponse = await fetch("../data/exercises.json");
        const exercises = await exerciseResponse.json();

        const muscle = muscles.find(m => m.id === muscleId);

        if (!muscle) {
            title.textContent = "Muscle Not Found";
            return;
        }

        title.textContent = muscle.name;

        const filtered = exercises.filter(e => e.muscle === muscleId);

        container.innerHTML = "";

        filtered.forEach(exercise => {

            const card = document.createElement("div");

            card.className = "exercise-card";

            card.innerHTML = `
                <h3>${exercise.name}</h3>

                <p>${exercise.equipment}</p>

                <span>${exercise.type}</span>

                <small>${exercise.difficulty}</small>
            `;

            container.appendChild(card);

        });

    } catch (error) {

        console.error(error);

        title.textContent = "Error Loading Data";

    }
}

loadLibrary();