let myLowerCaseString: string = "hello this is lower case"
let myUpperCaseString: string = myLowerCaseString.toLocaleUpperCase();
console.log(myLowerCaseString)
console.log(myUpperCaseString)



let someTextLowerCase: string = "have a good day"
let someTextUpperCase: string = myLowerCaseString.toLocaleUpperCase();
console.log(someTextLowerCase)
console.log(someTextUpperCase)


let txt: string = "Today was a good day";
let word: string = "Today";
console.log(txt.startsWith(word))

let text: string = "It is raining outside";
let word1: string = "outside";
console.log(text.endsWith(word1))


console.log("===========================")

let txtLine: string = "I'm feeling good today";
let word2: string = "good";

if(txtLine.includes(word2) && txtLine.startsWith("I")&& txtLine.endsWith("today")){
    console.log("good job")
}else{
    console.log("try again")
}


console.log("===========================")

let someText: string = "      Good morning people         ";

if(someText.trim().startsWith("Good")){
    console.log("nice")
}else{
    console.log("bad")
}



let tvName: string = 'Phillips TV';
let customerSearch: string = 'TV';

if (tvName.includes(customerSearch)) {
    console.log("We have a match");
} else {
    console.log("There was no match");
}


let flightNumber: string = "UA345";
let airlineCode: string = "UA";

if (flightNumber.startsWith(airlineCode)) {
    console.log("This is a United Airlines flight");
} else {
    console.log("This is a different airline");
}








let documentName: string = "document.docx";

if (documentName.endsWith(".pdf")) {
    console.log("This is a PDF file");
} else if (documentName.endsWith(".docx") || documentName.endsWith(".doc")) {
    console.log("This is a Word document");
} else if (documentName.endsWith(".xlsx") || documentName.endsWith(".xls")) {
    console.log("This is an Excel file");
} else if (documentName.endsWith(".pptx") || documentName.endsWith(".ppt")) {
    console.log("This is a PowerPoint file");
} else if (documentName.endsWith(".txt")) {
    console.log("This is a Text file");
} else if (documentName.endsWith(".csv")) {
    console.log("This is a CSV file");
} else if (documentName.endsWith(".json")) {
    console.log("This is a JSON file");
} else {
    console.log("Unsupported file type");
}

let myFirstAndLastName = 'Artem Zhuria';

let myFirstName = myFirstAndLastName.slice(0, 5)
console.log(myFirstName)
console.log(myFirstAndLastName.charAt(6))