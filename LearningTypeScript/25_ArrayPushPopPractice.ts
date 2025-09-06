let pets: string[] = [];

console.log("New count:" + pets.push("Knopa"));

console.log("New count:" + pets.push("Escobar"));

console.log("Pets:" + pets);

let removedPet = pets.pop();

console.log("Removed pet:" + removedPet);

console.log("Pets now:" + pets);

console.log("Final count:" + pets.length);









let mixedData: any[] = [];

mixedData.push("Arty");    
mixedData.push(23);        
mixedData.push(true);     
mixedData.push("student"); 
mixedData.push(100);  

console.log("Mixed Data " + mixedData);

console.log("My name is " + mixedData[0]);

console.log("I am " + mixedData[1] + " years old");

console.log("i like coding " +  mixedData[2]);

console.log("My role is " + mixedData[3]);

console.log("My score is " + mixedData[4]);

console.log("first item " + mixedData[0]);
console.log("Last item " + mixedData[mixedData.length - 1]);

console.log("Array has " + mixedData.length + " different pieces of information");

console.log("Removed item " + mixedData.pop());




let students = ["Alice", "Bob", "Charlie", "David", "Eva", "Frank"];
console.log("Original:", students);

students.splice(0, 3); 
console.log("After removing first 3 ", students);

students.splice(0); 
console.log("After removing everyone else ", students);

console.log("should be empty ", students);







let players = ["ronaldo", "messi", "neymar", "mbappe", "lewandowski", "salah"];

let originalPlayers = [players]; 

let removed = players.splice(3, 2);
console.log("removed players " + removed);

let left = players.splice(0, 1);
console.log("left" + left[0]);

console.log("Original team " + originalPlayers);




let browsers = ["Chrome", "Firefox", "Safari", "Edge"];

browsers.splice(browsers.indexOf("Safari"), 1);
console.log(browsers);

browsers.splice(browsers.indexOf("Firefox"), 1);
console.log(browsers);

browsers.splice(browsers.indexOf("Chrome"), 1);
console.log(browsers);



let pets2 = ["dog", "cat", "bird", "fish"];

pets2.splice(pets2.indexOf("bird"), 1);

pets2.splice(2, 0, "hamster");

pets2.splice(pets2.indexOf("fish") + 1, 0, "turtle");

console.log(pets2);




let movies = ["Action Movie", "Old Comedy", "Drama"];

movies.splice(1, 1, "New Comedy");

movies.splice(movies.indexOf("Drama"), 1, "No Drama Lama");

movies.splice(movies.indexOf("Action Movie"), 1, "Comedy");

movies.splice(0, movies.length, "Homework");

console.log(movies);

