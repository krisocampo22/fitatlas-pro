// ===============================
// FitAtlas Pro
// Homepage Loader
// ===============================

const muscleGrid = document.getElementById("muscleGrid");

async function loadMuscles() {

    try {

        const response = await fetch("data/muscles.json");

        if (!response.ok) {
            throw new Error("Unable to load muscles.json");
        }

        const muscles = await response.json();

        muscleGrid.innerHTML = "";

        muscles.forEach(m => {

            const card = document.createElement("div");
            card.className = "muscle-card";

            card.innerHTML = `
                <div class="img">
                    ${m.name} Illustration
                </div>

                <h3>${m.name}</h3>

                <div class="count">
                    ${m.exerciseCount} Exercises
                </div>

                <div class="explore">
                    Explore →
                </div>
            `;

            card.addEventListener("click", () => {

                window.location.href =
                    `pages/muscle.html?muscle=${m.id}`;

            });

            muscleGrid.appendChild(card);

        });

    }

    catch (error) {

        console.error(error);

        muscleGrid.innerHTML = `
            <p style="color:red;">
                Failed to load muscle data.
            </p>
        `;

    }

}

loadMuscles();