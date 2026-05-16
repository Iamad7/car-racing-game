const car = document.querySelector(".car");

const enemy1 = document.querySelector(".enemy1");
const enemy2 = document.querySelector(".enemy2");

const scoreText = document.getElementById("score");

const leftBtn = document.getElementById("leftBtn");
const rightBtn = document.getElementById("rightBtn");



let score = 0;

let speed = 5;

let carLeft = 175;



document.addEventListener("keydown", function(e){

  if(e.key === "ArrowLeft"){

    carLeft -= speed * 4;

    if(carLeft < 0){
      carLeft = 0;
    }

    car.style.left = carLeft + "px";
  }



  if(e.key === "ArrowRight"){

    carLeft += speed * 4;

    if(carLeft > 350){
      carLeft = 350;
    }

    car.style.left = carLeft + "px";
  }



  if(e.key === "Shift"){

  speed = 12;

  car.classList.add("nitro");

}

});



document.addEventListener("keyup", function(e){

  if(e.key === "Shift"){

  speed = 5;

  car.classList.remove("nitro");

}
});



leftBtn.addEventListener("click", function(){

  carLeft -= 40;

  if(carLeft < 0){
    carLeft = 0;
  }

  car.style.left = carLeft + "px";

});



rightBtn.addEventListener("click", function(){

  carLeft += 40;

  if(carLeft > 350){
    carLeft = 350;
  }

  car.style.left = carLeft + "px";

});



const line1 = document.querySelector(".line1");
const line2 = document.querySelector(".line2");
const line3 = document.querySelector(".line3");



let line1Top = 0;
let line2Top = 200;
let line3Top = 400;



function moveLines(){

  line1Top += speed;
  line2Top += speed;
  line3Top += speed;



  if(line1Top >= 700){
    line1Top = -100;
  }

  if(line2Top >= 700){
    line2Top = -100;
  }

  if(line3Top >= 700){
    line3Top = -100;
  }



  line1.style.top = line1Top + "px";
  line2.style.top = line2Top + "px";
  line3.style.top = line3Top + "px";

}



setInterval(moveLines, 20);




let enemyTop1 = -120;
let enemyTop2 = -500;



function moveEnemies(){

  enemyTop1 += speed;
  enemyTop2 += speed + 2;



  if(enemyTop1 > 700){

    enemyTop1 = -120;

    let randomLeft1 = Math.floor(Math.random() * 350);

    enemy1.style.left = randomLeft1 + "px";
  }



  if(enemyTop2 > 700){

    enemyTop2 = -500;

    let randomLeft2 = Math.floor(Math.random() * 350);

    enemy2.style.left = randomLeft2 + "px";
  }



  enemy1.style.top = enemyTop1 + "px";
  enemy2.style.top = enemyTop2 + "px";



  checkCollision(enemy1);
  checkCollision(enemy2);

}



setInterval(moveEnemies, 20);




function checkCollision(enemy){

  let carRect = car.getBoundingClientRect();

  let enemyRect = enemy.getBoundingClientRect();



  if(

    carRect.left < enemyRect.right &&
    carRect.right > enemyRect.left &&
    carRect.top < enemyRect.bottom &&
    carRect.bottom > enemyRect.top

  ){

    alert("Game Over 😢");

    location.reload();

  }

}




function increaseScore(){

  score++;

  scoreText.innerText = score;



  if(score % 100 === 0){

    speed++;

  }

}



setInterval(increaseScore, 100);