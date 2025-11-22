let canvas = document.getElementById('canvas');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
let ctx = canvas.getContext('2d');
let score = document.getElementById('score');


// Position de la route
let routeY = 0;
let routeX = 0;

// Vitesse de la route
let vitesseRoute = 2;



// Position du carreau
let carreauX = canvas.width / 2;
let carreauY = canvas.height - 100;

// Vitesse du carreau
let vitesseCarreau = 20;

// Vitesse du sol
let vitesseSol = 5;

//création des autres voitures
let voitures = [];
let voituresOpposees = [];
for(let i = 0; i < 10; i++){
voitures.push({
  x:   Math.random() * canvas.width,
  y:  canvas.height - 100
});
}
let vitesseVoit = 0;

// Dessiner la route
function dessinerRoute() {
  ctx.fillStyle = '#333';
  ctx.fillRect(300, 0, canvas.width/2, canvas.height);
  ctx.fillStyle = 'white';
  for (let i = 0; i < canvas.width; i += 100) {
    ctx.fillRect(300 + canvas.width/4, i - routeY, 10, 40);

}
}

  // let voituresOpposeesX = voituresOpposees[i].x;
  // let voituresOpposeesY = voituresOpposees[i].y;
// Dessiner le carreau
function dessinerCarreau() {
  ctx.fillStyle = 'red';
  ctx.fillRect(carreauX, carreauY, 50, 50);

    ctx.fillStyle = 'black';
  ctx.fillRect(carreauX + 10, carreauY + 10,30, 10 )
  ctx.fillRect(carreauX + 10, carreauY + 35,30, 5 )

}

// Dessiner les obstacles
// function dessinerObs() {
//  for(let i = 0; i < 5; i++){
//   voituresOpposees.push({
//     x:   Math.random () * canvas.width,
//     y:   Math.random () * canvas.height/2,
//     vitesseX:   Math.random () *2 - 1,
//     vitesseY: 2
//   });
//  }
// }

// Générer des voitures
for (let i = 0; i < 10; i++) {
  voitures.push({
    x: Math.random() * (canvas.width - 30),
    y: canvas.height * Math.random() - 1000
  });
}

// Générer des voitures opposees
for (let i = 0; i < 5; i++) {
  voituresOpposees.push({
    x: Math.random() * (canvas.width - 30),
    y: Math.random() * canvas.height / 2,
    vitesseX: Math.random() * 2 - 1,
    vitesseY: 2
  });



}
// Dessiner les voitures/ bleus
function dessinerVoitures() {
  for (let i = 0; i < voitures.length; i++) {
    ctx.fillStyle = 'blue';
    ctx.fillRect(voitures[i].x, voitures[i].y, 30, 20);
    ctx.fillStyle = 'black';
    ctx.fillRect(voitures[i].x + 5, voitures[i].y + 20, 5, 5);
    ctx.fillRect(voitures[i].x + 20, voitures[i].y + 20, 5, 5);
    ctx.fillStyle = 'white';
    ctx.fillRect(voitures[i].x + 10, voitures[i].y + 5, 10, 5);
  }
}

// Dessiner les voitures opposees/ rouges
function dessinerVoituresOpposees() {
  for (let i = 0; i < voituresOpposees.length; i++) {
    ctx.fillStyle = 'red';
    ctx.fillRect(voituresOpposees[i].x, voituresOpposees[i].y, 30, 20);
    ctx.fillStyle = 'black';
    ctx.fillRect(voituresOpposees[i].x + 5, voituresOpposees[i].y + 20, 5, 5);
    ctx.fillRect(voituresOpposees[i].x + 20, voituresOpposees[i].y + 20, 5, 5);
    ctx.fillStyle = 'white';
    ctx.fillRect(voituresOpposees[i].x + 10, voituresOpposees[i].y + 5, 10, 5);
  }
}


//règles du jeu / règles concernant les collisions
  let sco = 0;

  // Collision with voituresOpposees (red cars)
 function detecterCollision() {

    // Collision avec voitures BLEUES → Game Over
    for (let i = 0; i < voitures.length; i++) {

        if (
            carreauX < voitures[i].x + 30 &&
            carreauX + 50 > voitures[i].x &&
            carreauY < voitures[i].y + 20 &&
            carreauY + 50 > voitures[i].y
        ) {
            alert("Game Over ! Votre score est de : " + sco);
            document.location.reload();
        }
    }

    // Collision avec voitures ROUGES → +1
    for (let i = 0; i < voituresOpposees.length; i++) {

        if (
            carreauX < voituresOpposees[i].x + 30 &&
            carreauX + 50 > voituresOpposees[i].x &&
            carreauY < voituresOpposees[i].y + 20 &&
            carreauY + 50 > voituresOpposees[i].y
        ) {
            // +1 point
            sco++;
            score.innerText = "Score : " + sco;

            // repositionner la voiture rouge touchée
            voituresOpposees[i].y = -20;
            voituresOpposees[i].x = Math.random() * (canvas.width / 2) + 300;
        }
    }
}

// pour que les voitures bleus aient des trajectoires distinctes
  function genererVoitures() {
    voitures = [];
    let dernierePositionY = -100; // moins d'espacement vertical

    for (let i = 0; i < 10; i++) { // augmenter de 5 → 8 voitures bleues
        voitures.push({
            x: 300 + Math.random() * (canvas.width/2 - 30),
            y: dernierePositionY
        });

        // espacement vertical plus petit
        dernierePositionY -= 150 + Math.random() * 100;
    }
}


  // pour que les voitures rouges aient des trajectoires distinctes
   function genererVoituresOpposees() {
    voituresOpposees = [];
    let dernierePositionY = -150;

    for (let i = 0; i < 4; i++) {
        voituresOpposees.push({
          x: 300 + Math.random() * (canvas.width/2 - 30),
          y: dernierePositionY
        });

        // espacement différent pour éviter les motifs répétitifs
        dernierePositionY -= 250 + Math.random() * 200;
    }
}


// Animer le jeu
function animer() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  dessinerRoute();
  dessinerCarreau();
  dessinerVoitures();
  dessinerVoituresOpposees();
  detecterCollision();

  

  // Déplacer les voitures bleues
for (let i = 0; i < voitures.length; i++) {
    voitures[i].y += vitesseRoute + 1; // bleues un peu plus rapides
    if (voitures[i].y > canvas.height) {
        voitures[i].y = -20;
        voitures[i].x = 20 + Math.random() * (canvas.width  - 30);
    }
}

// Déplacer les voitures rouges
for (let i = 0; i < voituresOpposees.length; i++) {
    voituresOpposees[i].y += vitesseRoute;
    if (voituresOpposees[i].y > canvas.height) {
        voituresOpposees[i].y = -20;
        voituresOpposees[i].x = 20 + Math.random() * (canvas.width - 30);
    }
}



  //Pour le déplacement de la ligne blanche
  routeY -= vitesseRoute;
  if(routeY < -100){
    routeY = 0;
  }

  vitesseVoit -= vitesseRoute;
  if(vitesseVoit < -1000){
    vitesseVoit = 0;
  }

  tempsJeu++;

// Augmenter la vitesse toutes les 300 frames (~5 secondes à 60fps)
if (tempsJeu % 1000 === 0) {
    vitesseRoute += 0.4;        // vitesse de la route et des voitures
    vitesseCarreau += 0.4;      // vitesse de déplacement du joueur
}


 
  requestAnimationFrame(animer);
}

// Gérer les événements clavier
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') {
    carreauX -= vitesseCarreau;
    if (carreauX < 0) {
      carreauX = 0;
    }
  } else if (e.key === 'ArrowRight') {
    carreauX += vitesseCarreau;
    if (carreauX >= (canvas.width - 50)) {
      carreauX = canvas.width - 50;
    }
  }else if (e.key === 'ArrowUp'){
    routeY -= 2 * vitesseRoute;
  }
 
  
});
genererVoitures();
genererVoituresOpposees();
let tempsJeu = 0; // compteur de frames
animer();