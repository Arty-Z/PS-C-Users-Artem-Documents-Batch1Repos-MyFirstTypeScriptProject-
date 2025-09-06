let num: number = 23;
let numString: String = num.toString();

let num1: number = 11;
let numString1: String = "" + num1;

let num2: number = 33;
let numString2: String = String(num2);




let stringNumber: string = '499';
let numberVersion: number = Number(stringNumber)
// Method 2 parseInt() and parseFloat()
// parseInt() is a method converting string to number
// parseFloat() is a method and converting decimal string to number
// 14 whole number AND this is 14.2 a decimal number
let numberVersion2: number = parseInt(stringNumber)
let numberVersion3: number = parseFloat(stringNumber)
console.log(numberVersion)
console.log(numberVersion2)
console.log(numberVersion3)


let stringNum: String = "500";

let numVersion: number = Number(stringNum);



/*

let purpleMattress: string = '499';
let purplePillow: string = '59';
let webAppTotal: string = '999';

let mattressPrice: number = Number(purpleMattress);
let pillowPrice: number = Number(purplePillow);
let totalFromWeb: number = Number(webAppTotal);

let expectedTotal: number = mattressPrice + pillowPrice;


if (expectedTotal === totalFromWeb) {
    console.log('Total calculation is RIGHT.');
} else {
    console.log('Total calculation FAILED');
    console.log("Expected: " + expectedTotal + ", but WebApp shows: " + totalFromWeb);
}
    */

/*
let purpleMattress: string = 'Price: $499.99 USD';
let purplePillow: string = 'Cost: $59.99 USD';
let webAppTotal: string = 'Total Amount: $559.98 USD';

let mattressPrice: number = Number(purpleMattress.replace('Price: $', '').replace(' USD', ''));
let pillowPrice: number = Number(purplePillow.replace('Cost: $', '').replace(' USD', ''));
let totalFromWeb: number = Number(webAppTotal.replace('Total Amount: $', '').replace(' USD', ''));

let expectedTotal: number = mattressPrice + pillowPrice;

if (expectedTotal === totalFromWeb) {
    console.log('Total calculation is RIGHT.');
} else {
    console.log('Total calculation FAILED');
    console.log("Expected: " +expectedTotal+ ", but WebApp shows: "+totalFromWeb);
}
    */


let purpleMattress: string = 'Price: $499.99 USD';
let purplePillow: string = 'Cost: $59.99 USD';
let webAppTotal: string = 'Total Amount: $559.98 USD';


let mattressPrice: number = Number(purpleMattress.slice(8, -4));
let pillowPrice: number = Number(purplePillow.slice(7, -4));
let totalFromWeb: number = Number(webAppTotal.slice(14, -4));

let expectedTotal: number = mattressPrice + pillowPrice;

if (expectedTotal === totalFromWeb) {
    console.log('Total calculation is RIGHT.');
} else {
    console.log('Total calculation FAILED');
    console.log("Expected: " +expectedTotal+ ", but WebApp shows: "+ totalFromWeb);
}



let netflixCost: string = '13.99';
let disneyCost: string = '17.99';
let youtubePremium: string = '22.99';


let netflixPrice: number = Number(netflixCost);
let disneyPrice: number = Number(disneyCost);
let youtubePrice: number = Number(youtubePremium);


if (netflixPrice > 15) {
    console.log('Netflix we are canceling you.');
} else {
    console.log('Netflix we will keep it.');
}

if (disneyPrice > 15) {
    console.log('Disney we are canceling you.');
} else {
    console.log('Disney we will keep it.');
}

if (youtubePrice > 15) {
    console.log('YouTube Premium we are canceling you.');
} else {
    console.log('YouTube Premium we will keep it.');
}


let porsche1: string = '53999.99';
let porsche2: string = '52999.99';


if (Number(porsche1) < 55000.00) {
    console.log('Porsche 1 we are buying you');
} else {
    console.log('Porsche 1 deal is off');
}


if (Number(porsche2) < 55000.00) {
    console.log('Porsche 2 we are buying you');
} else {
    console.log('Porsche 2 deal is off');
}