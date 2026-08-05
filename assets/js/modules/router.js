// router.js

const params = new URLSearchParams(window.location.search);
const muscleId = params.get("muscle");

const title = document.getElementById("muscleTitle");

if (!muscleId) {
    title.textContent = "Muscle Not Found";
} else {
    loadMuscle();
}

async function loadMuscle() {

    const response = await fetch("../data/muscles.json");
    const muscles = await response.json();

    const muscle = muscles.find(m => m.id === muscleId);

    if (!muscle) {
        title.textContent = "Muscle Not Found";
        return;
    }

    title.textContent = muscle.name;

}