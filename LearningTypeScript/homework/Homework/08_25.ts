let fruits: string[] = [];

let count1: number = fruits.push("apple");

console.log("Now I have " + count1 + " fruits");

let count2: number = fruits.push("banana");

console.log("Now I have " + count2 + " fruits");

let removedFruit: string | undefined = fruits.pop();

console.log("I removed " + removedFruit);


let aboutMe: (string | number | boolean)[] = [];

let count5 = aboutMe.push("Arty");

console.log("My list has " + count5 + " things");

let count6 = aboutMe.push(25);

console.log("My list has " + count6 + " things");

aboutMe.push(true);

let removed = aboutMe.pop();

console.log("I removed " + removed);


let colors: string[] = [];

let count3 = colors.push("red");

console.log("I have " + count3 + " colors");

colors.push("blue");

let count4 = colors.push("green");

console.log("I have " + count4 + " colors");

let removedColor = colors.pop();

console.log("I removed " + removedColor);








let numbers: number[] = [];

let len1 = numbers.push(1);

console.log("Array length is now " + len1);

let len2 = numbers.push(2);

console.log("Array length is now " + len2);

numbers.push(3);

let removedNum = numbers.pop();

console.log("I removed the number " + removedNum);










let pets: string[] = [];

let petTotal1 = pets.push("dog");

console.log("I have " + petTotal1 + " pets");

let petTotal2 = pets.push("cat");

console.log("I have " + petTotal2 + " pets");

let petTotal3 = pets.push("fish");

console.log("I have " + petTotal3 + " pets");

let removedPet = pets.pop();

console.log("I removed my " + removedPet);
