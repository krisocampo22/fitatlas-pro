const muscles=[
{name:'Chest',count:247},{name:'Back',count:221},{name:'Biceps',count:58},{name:'Triceps',count:49},
{name:'Shoulders',count:97},{name:'Legs',count:180},{name:'Glutes',count:44},{name:'Core',count:73}
];
const grid=document.getElementById('grid');
function draw(list){grid.innerHTML='';list.forEach(m=>{let c=document.createElement('div');c.className='card';c.innerHTML=`<div class='img'>${m.name} Illustration</div><h3>${m.name}</h3><div class='count'>${m.count} Exercises</div><div class='explore'>Explore →</div>`;grid.appendChild(c);});}
draw(muscles);
search.oninput=e=>draw(muscles.filter(x=>x.name.toLowerCase().includes(e.target.value.toLowerCase())));
