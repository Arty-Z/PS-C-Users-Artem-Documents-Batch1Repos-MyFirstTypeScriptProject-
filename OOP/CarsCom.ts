// Create a class called CarsLoginTestPage
// Add three properties for validation:
// - yourNameHere : string = 'Sign In to Cars.com'
// - yourNameHere : string = 'Invalid username or password'
// - yourNameHere : string = 'Welcome to Cars.com!'
// 1. navigateToLoginPage(): void - prints 'Navigating to Cars.com login page...'
// 2. enterCredentials(username: string, password: string): void
//    - prints 'Entering username: ' + username
//    - prints 'Entering password: ' + password
// create a copy of the class and store it
// call methods and print the variables

class CarsLoginTestPage {
   
    pageTitle: string = 'Sign In to Cars.com';
    errorMessage: string = 'Invalid username or password';
    successMessage: string = 'Welcome to Cars.com!';

    navigateToLoginPage(): void {
        console.log('Navigating to Cars.com login page...');
    }

    
    enterCredentials(username: string, password: string): void {
        console.log('Entering username: ' + username);
        console.log('Entering password: ' + password);
    }
}


let carsLogin = new CarsLoginTestPage();


carsLogin.navigateToLoginPage();
carsLogin.enterCredentials('ArtyUser', 'password123');


console.log(carsLogin.pageTitle);
console.log(carsLogin.errorMessage);
console.log(carsLogin.successMessage);








class ChickFilALoginPage {
    expectedTitle: string = "Sign in to Chick-fil-A";
    loginFailMessage: string = "Invalid username or password";
    loginSuccessMessage: string = "Welcome back to Chick-fil-A!";

    navigateToLogin(): void {
        console.log("Navigating to Chick-fil-A login page...");
    }

    enterCredentials(username: string, password: string): void {
        console.log("Typing username: " + username);
        console.log("Typing password: " + password);
    }
}

let chickfilaLogin = new ChickFilALoginPage();

console.log(chickfilaLogin.expectedTitle);
console.log(chickfilaLogin.loginFailMessage);
console.log(chickfilaLogin.loginSuccessMessage);

chickfilaLogin.navigateToLogin();
chickfilaLogin.enterCredentials("CFAuser", "mySecretPass");


// Create a class for YouTubeTestPage
// This class will help us test YouTube's website functionality
// Add 3 variables to store important testing data:
// Variable 1: Store the expected page title that should appear when YouTube loads (as text)
// Variable 2: Store the default video quality setting as a whole number (like 720 or 1080)
// Variable 3: Store an error message that appears when something goes wrong (as text)
// Add 3 methods that perform different YouTube testing actions:
// Method 1: Navigate to YouTube homepage
    // This method takes no arguments (nothing gets passed into it)
    // This method doesn't give anything back when it finishes
    // When called, it should print a message saying 'it's going to YouTube'
// Method 2: Search for videos by category
    // This method takes one argument: the search category as text (like "music" or "gaming")
    // This method gives back a list of video titles (multiple pieces of text)
    // If the category is "music" give back a list with 3 music video titles
    // If the category is "tutorial" give back a list with 3 tutorial video titles
    // If the category is anything else, give back an empty list
// Method 3: Change video playback speed
    // This method takes two arguments: current speed as a decimal number, and desired speed as a decimal number
    // This method gives back either true or false
    // If the desired speed is between 0.25 and 2.0, give back true
    // If the desired speed is outside that range, give back false
// After creating your class:
// Create a copy of your class using the 'new' keyword
// Print all 3 variables from your class copy
// Call all 3 methods from your class copy
// For methods that give something back, print what they return
// For the method that doesn't give anything back, just call it



class YouTubeTestPage {
    
    expectedTitle: string = "YouTube";
    defaultQuality: number = 1080;
    errorMessage: string = "An error occurred while loading the video";

    
    navigateToHome(): void {
        console.log("It's going to YouTube");
    }

    
    searchByCategory(category: string): string[] {
        if (category === "music") {
            return ["Music Video 1", "Music Video 2", "Music Video 3"];
        } else if (category === "tutorial") {
            return ["Tutorial 1", "Tutorial 2", "Tutorial 3"];
        } else {
             return [];
        }
    }

    changePlaybackSpeed(currentSpeed: number, desiredSpeed: number): boolean {
        if (desiredSpeed >= 0.25 && desiredSpeed <= 2.0) {
            return true;
        } else {
            return false;
        }
    }
}

let ytTest = new YouTubeTestPage();

console.log("Expected Title:" + ytTest.expectedTitle);
console.log("Default Quality:" + ytTest.defaultQuality);
console.log("Error Message:" + ytTest.errorMessage);


ytTest.navigateToHome();


let musicResults = ytTest.searchByCategory("music");
console.log("Music Search Results:" + musicResults);

let tutorialResults = ytTest.searchByCategory("tutorial");
console.log("Tutorial Search Results:" + tutorialResults);

let otherResults = ytTest.searchByCategory("gaming");
console.log("Gaming Search Results:" + otherResults);

