const quotes = [
  "The only way to do great work is to love what you do.",
  "In the middle of difficulty lies opportunity.",
  "Success is not final, failure is not fatal: it is the courage to continue that counts.",
  "The future belongs to those who believe in the beauty of their dreams.",
  "Strive not to be a success, but rather to be of value.",
  "You miss 100% of the shots you don't take.",
  "It always seems impossible until it's done.",
  "The only limit to our realization of tomorrow will be our doubts of today.",
  "Do what you can, with what you have, where you are.",
  "Happiness is not something ready-made. It comes from your own actions.",
  "Whether you think you can or you think you can't, you're right.",
  "An unexamined life is not worth living.",
  "Keep your face always toward the sunshine—and shadows will fall behind you.",
  "What you get by achieving your goals is not as important as what you become by achieving your goals.",
  "To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment."
];




let buttons = document.querySelector("#but");

function change(){
    let num = Math.floor(Math.random()*15);
    console.log(num);
    let str = quotes[num];
    let heading = document.getElementById("heading");
    heading.textContent = str ;

}


buttons.addEventListener('click' , change);
