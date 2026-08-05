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
            card.classList.add("card");

card.classList.add("card");

card.innerHTML = `

<img src="assets/images/${m.image}" alt="${m.name}">

<div class="card-body">

<div class="card-header">

<div class="card-title">

${m.name}

</div>

<div class="arrow">

→

</div>

</div>

<div class="card-count">

${m.exerciseCount} Exercises

</div>

</div>

`;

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