let drinks: string = 'cola,water,tea,juice,milk';
let drinkList = drinks.split(",");

for (let i = 0; i < drinkList.length; i++) {
    let drink = drinkList[i];

    if (drink.includes("a")) {
        console.log("DRINKING:", drink);
    }
    else if (drink.startsWith("t")) {
        console.log("TASTING:", drink);
    }
    else {
        console.log("SKIPPING:", drink);
    }
}


let carsOnline: string[] = ['Porsche Taycan', 'GTR', 'Camry', 'Genesis', 'GT3 RS', 'Audi', 'Porsche Carrera'];
let savedCars: string[] = [];

for (let i = 0; i < carsOnline.length; i++) {
    let currentCar = carsOnline[i];

    if (currentCar.includes("Porsche")) {
        savedCars.push(currentCar);
    }
}


console.log("What I saved =", savedCars);
console.log("How many cars I saved =", savedCars.length);



let vacationPlaces: string[] = ['Hawaii', 'Porte rico', 'Ukraine', 'Poland'];
let mySavedPlaces: string[] = [];

let i = 0;
while (i < vacationPlaces.length) {
    let currentPlace = vacationPlaces[i];

    if (currentPlace === "Ukraine") {
        mySavedPlaces.push(currentPlace); 
    }

    i++;
}

console.log("My saved places =", mySavedPlaces);


let toys: string[] = ['car', 'doll', 'puzzle', 'ball', 'robot'];

while (toys.length > 0) {
    let toy = toys.pop();
    
    if (toy && toy.startsWith("p")) {
        console.log("SAVING: " + toy);
    } else {
        console.log("GIVING AWAY: " + toy);
    }
}