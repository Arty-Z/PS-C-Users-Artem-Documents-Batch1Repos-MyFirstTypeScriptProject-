let items = 'apple,chips,carrot,ice cream,spinach';
let healthyItems = ['apple', 'carrot', 'spinach'];

let healthyFound: string[] = [];

let itemsArray = items.split(',');


for (let i = 0; i < itemsArray.length; i++) {
  let current = itemsArray[i];

  if (healthyItems.includes(current)) {
    healthyFound.push(current);
  }
}

console.log("Healthy foods found:", healthyFound);


let currentStudents = ['Vova', 'Dima', 'Anna', 'Tania', 'Art', 'Katya', 'Arty'];
let onlineStudentsBatch1 = ['Anna', 'Art', 'Katya', 'Arty', 'Alina'];
let currentOnlineStudents: string[] = [];


for (let i = 0; i < currentStudents.length; i++) {
    let student = currentStudents[i];


    if (onlineStudentsBatch1.includes(student)) {

        currentOnlineStudents.push(student);
    }
}

console.log("Current online students:", currentOnlineStudents);




let currentStudents1 = ['Vova', 'Dima', 'Anna', 'Tania', 'Art', 'Katya', 'Arty'];
let onlineStudentsBatch11 = ['Anna', 'Art', 'Katya', 'Arty', 'Alina'];
let currentOnlineStudents1: string[] = [];

let i = 0;


while (i < currentStudents1.length) {
    let student1 = currentStudents1[i];


    if (onlineStudentsBatch11.includes(student1)) {
        currentOnlineStudents1.push(student1);
    }

    i++; 
}

console.log("Current online students:", currentOnlineStudents1);





// we are starting a trucking company
// we have truckInventory
// we have reliable trucks
// we have saved trucks
let truckInventory = ['RAM', 'Chevy', 'Ford', 'Suzuki', 'Freightliner', 'International']
let reliableTruck = ['RAM', 'Ford', 'Freightliner']
// if it is a reliable truck then we are saving
let savedTrucks: string[] = []

for (let i = 0; i<truckInventory.length;i++) {
    let truck = truckInventory[i];

    if (reliableTruck.includes(truck)) {
        savedTrucks.push(truck)
        
    }
}

console.log("Saved Trucks:", savedTrucks);
console.log("How many saved:", savedTrucks.length);





let gameItems = ['sword', 'shield', 'potion', 'armor', 'bow'];
let weapons = ['sword', 'bow'];
let defenseItems = ['shield', 'armor'];

for (let i = 0; i < gameItems.length; i++) {
    let item = gameItems[i];

    if (weapons.includes(item)) {
        console.log("WEAPON: " + item);
    } else if (defenseItems.includes(item)) {
        console.log("DEFENSE: " + item);
    } else {
        console.log("OTHER: " + item);
    }
}

let guestList = ['Sam', 'John', 'Sophie', 'Mike', 'Steve', 'Emma'];
let guestCount = 0;

let i = 0;
while (i < guestList.length) {
    let guest = guestList[i];

    if (guest.startsWith("S")) {
        guestCount++;
    }

    i++;
}

console.log("Guests starting with S:", guestCount);
