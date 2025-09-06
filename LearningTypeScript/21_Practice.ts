let myMattressString: string = 'My dream mattress is &Purple Mattress&';
let firstChar : number = myMattressString.indexOf('&');

let lastChar: number = myMattressString.lastIndexOf('&');

let mattress = myMattressString.slice(firstChar + 1, lastChar);


console.log("Extracted Mattress:", mattress);



let myCity: string = 'Welcome to [New York City]!';

let firstBracket = myCity.indexOf('[');

let lastBracket = myCity.lastIndexOf(']');

let city = myCity.slice(firstBracket + 1, lastBracket);

let citySize = city.length;

console.log("Extracted City:" + city);
console.log("City leght = " + citySize)

console.log("-=============================")


let myEmail: string = 'Contact me at <hello@example.com>'

let firstChar1: number = myEmail.indexOf("<");
let lastChar1: number = myEmail.lastIndexOf(">");
let email: string = myEmail.slice(firstChar1+1, lastChar1);
console.log("My email: " + email)
// slice() => return a piece of string
// first index of <
// last index of >
// and these 2 indexes will go into my slice method.







// dealer
// we are on car.com
// and we see messages just like the example -> 'This car is Mercedes'
// if the car is Mercedes then 'we are going to dealer'
// otherwise 'we keep browsing'
// websiteMessage => 'This car is Mercedes'
// extract -> Mercedes
// check the car if it is Mercedes.


let websiteMessage: string = 'This car is Mercedes';

let lastSpace = websiteMessage.lastIndexOf(' ');

let car = websiteMessage.slice(lastSpace + 1);

if (car === "Mercedes") {
  console.log("we are going to dealer");
} else {
  console.log("we keep browsing");
}

//if the price is less than 35000 we are buying, otherwise we are out 

let webMessage: string = 'This car price is $20500';

let dollarChar = webMessage.indexOf("$");
let price1: number = Number(webMessage.slice(dollarChar+1))

let budget: number = 35000;

if (price1 < budget) {
  console.log("we are buying");
} else {
  console.log("we are out   ");
}






let websiteMessage1: string = 'This vacation is at -Jamaica-';

let firstDash = websiteMessage.indexOf('-');
let lastDash = websiteMessage.lastIndexOf('-');

let location1 = websiteMessage.slice(firstDash + 1, lastDash);

if (location1 === "Jamaica" || location1 === "Singapore") {
  console.log("we are going to travel");
} else {
  console.log("we keep browsing");
}



let websiteMessage2: string = 'Fresh apples at |$3.49| per lb';


let firstBar: number = websiteMessage2.indexOf('|');
let lastBar: number = websiteMessage2.lastIndexOf('|');

let priceWithDollar2: string = websiteMessage2.slice(firstBar + 1, lastBar);

let dollarIndex: number = priceWithDollar2.indexOf('$');
let price2: number = Number(priceWithDollar2.slice(dollarIndex + 1));

console.log(price2)

if (price2 <= 5) {
  console.log("buy the item");
} else {
  console.log("skip it");
}