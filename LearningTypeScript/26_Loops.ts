 let daysOfTheWeek = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];

for (let i = 0; i < daysOfTheWeek.length; i++) {
    if (daysOfTheWeek[i] === "tuesday") {
        console.log(daysOfTheWeek[i]);
    } else {
        console.log("sorry it's not tuesday");
    }
}




let inventory = ['Porsche Taycan', 'GTR', 'Camry', 'Genesis', 'GT3 RS', 'Audi', 'Porsche Carrera'];

for (let i = 0; i < inventory.length; i++) {
    if (inventory[i].startsWith("Porsche")) {
        console.log("This is what I am looking for", inventory[i]);
    }
}



let age = [15, 16, 77, 99, 29, 18, 21];

for (let i = 0; i < age.length; i++) {
    if (age[i] >= 21) {
        console.log("WELCOME");
    } else if (age[i] >= 18) {
        console.log("WELCOME, but you can't drink");
    } else {
        console.log("Bugger off, get out!");
    }
}

let fruits = 'cherry,orange,mango,banana';
let fruitArray = fruits.split(",");

for (let i = 0; i < fruitArray.length; i++) {
    if (fruitArray[i].includes("a")) {
        console.log("We are eating", fruitArray[i]);
    } else {
        console.log("We are throwing", fruitArray[i], "to trash");
    }
}