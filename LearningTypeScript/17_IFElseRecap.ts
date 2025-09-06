let userName: String = "Arnold123";
let goodUserName: Boolean = true;

let password: String = "qwe123";
let goodPassword = true;

if (userName === "Arnold123" && goodUserName) {
    console.log("You have good user name")

    if (password === "qwe123" && goodPassword) {
        console.log("You logged in")
    } else {
        console.log("You have wrong password")
    }

} else {
    console.log("You don't have a good user name")
}




console.log("-----------------------------")


let carAvailable: Boolean = true;
let creditScore: number = 200;

if (carAvailable) {
    console.log("Great! WE have that car in stock")

    if (creditScore >= 650) {
        console.log("Your credit is approved! You can finance the car.")

    } else if (creditScore >= 550 && creditScore < 650) {
        console.log("You qualify but need a co-signer or higher down payment.")
    } else if (creditScore >= 450 && creditScore < 550) {
        console.log("We can offer a high-interest loan with 50% down payment.")
    } else {
        console.log("Sorry we cant finance ")
    }

} else {
    console.log("Sorry, that car is not available.")
}



console.log("======================")

let restaurantOpen: boolean = true;
let money: number = 11;


if (restaurantOpen) {
    console.log("Welcome! We are open for business.")

    if (money >= 25)
        console.log("You can order our premium meals!")
    else if ((money < 25) && (money >= 15)) {
        console.log("You can get our regular combo meals.")
    }
    else if ((money < 15) && (money >= 8)) {
        console.log("You can afford our budget menu items.")
    }
    else {
        console.log("Sorry, you need at least $8 for our cheapest item.")
    }

} else {
    console.log("Sorry, we are currently closed.")
}



// first checking restaurantOpen === true -> then 'Welcome! We are open for business.'
//     second check money >= 25 -> true then 'You can order our premium meals!'
//     else if money >= 15 -> true then 'You can get our regular combo meals.'
//     else if money >= 8 -> true then 'You can afford our budget menu items.'
//     otherwise -> 'Sorry, you need at least $8 for our cheapest item.'
// otherwise -> 'Sorry, we are currently closed.'




let restaurantOpen: boolean = true;
let money: number = 97;

if (restaurantOpen) {
    console.log("Welcome! We are open for business");

    if (money >= 100) {
        console.log("Enjoy our exclusive VIP menu!");
    } else if (money >= 50) {
        console.log("Enjoy our premium variety!");
    } else if (money >= 25) {
        console.log("You can order our premium meals!");
    } else if (money >= 15) {
        console.log("You can get our regular combo meals.");
    } else if (money >= 8) {
        console.log("You can afford our budget menu items");
    } else {
        console.log("Sorry, you need at least $8 for our cheapest item");
    }
} else {
    console.log("Sorry, we are currently closed.");
}





let vacationDaysAvailable: number = 10;
let budget: number = 12000;

if (vacationDaysAvailable >= 7) {
    console.log("Perfect! You have enough time for a luxury trip.");

    if (budget >= 15000) {
        console.log("Ultimate luxury package with private jet!");
    } else if (budget >= 8000) {
        console.log("Premium luxury with first-class flights!");
    } else if (budget >= 5000) {
        console.log("Standard luxury with business-class flights!");
    } else {
        console.log("Basic luxury package with economy plus flights.");
    }
} else {
    console.log("You need at least 7 days for our luxury vacation packages.");
}