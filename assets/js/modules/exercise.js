const container = document.getElementById("exercise-page");

const params = new URLSearchParams(window.location.search);

const id = params.get("id");

loadExercise();

async function loadExercise() {

    const res = await fetch("../data/exercises.json");

    const exercises = await res.json();

    const ex = exercises.find(e => e.id === id);

    if(!ex){

        container.innerHTML="<h2>Exercise not found.</h2>";

        return;

    }

    renderExercise(ex);

}

function renderExercise(ex){

container.innerHTML=`

<div class="hero">

<div>

<img src="../assets/images/exercises/${ex.guide}" alt="${ex.name}">

</div>

<div>

<h1>${ex.name}</h1>

<div class="badges">

<div class="badge">🏋️ ${ex.equipment}</div>

<div class="badge">⭐ ${ex.difficulty}</div>

<div class="badge">💪 ${ex.primaryMuscle}</div>

</div>

<p>${ex.description}</p>

</div>

</div>

<section>

<h2>How to Perform</h2>

${ex.instructions.map((step,index)=>`

<div class="card">

<strong>Step ${index+1}</strong>

<p>${step}</p>

</div>

`).join("")}

</section>

<section>

<h2>Tips</h2>

${ex.tips.map(t=>`

<div class="card">

${t}

</div>

`).join("")}

</section>

<section>

<h2>Common Mistakes</h2>

${ex.mistakes.map(t=>`

<div class="card">

${t}

</div>

`).join("")}

</section>

`;

}