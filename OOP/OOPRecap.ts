
// create a class for wayfairHomePage 
// // add a variable = anything worth to store for later, can be a message, title, etc. 
// // add a method for searching 
// // it will take one argument searchText 
// // it will return the search results as string[] 
// // if the searchText is 'chair' then return something making sense 
// // else if the searchText is 'couch' then return something making sense


class WayfairHomePage {
    pageTitle: string = "Wayfair - Home of Furniture and Decor";

    search(searchText: string): string[] {
        if (searchText === "chair") {
            return ["Office Chair", "Gaming Chair", "Dining Chair"];
        } else if (searchText === "couch") {
            return ["Red Couch", "Black Couch", "White Couch"];
        } else {
            return ["No results found for: " + searchText];
        }
    }
    login(userName: string, password: string) : void{
        if(userName.length < 3){
            console.log("Bad username!")
        }else{
            console.log('Good username!')
        }
        if(password.length < 8){
            console.log('Bad password!')
        }else{
            console.log('Good password!')
        }
    }
}

// add another method for login
    // it will take 2 arguments username and password
    // it will return nothing
    // if the username length is less then 3 print 'Bad username!'
    // else 'Good username!'
    // if the password length is less then 8 'Bad password!'
    // else 'Good password!'