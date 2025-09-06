class AmazonLoginPage {
   
    typeUsername(username: string): void {
        console.log("Typing the username: " + username);
    }

   
    typePassword(password: string): void {
        console.log("Typing the password: " + password);
    }
}


let amazonPage = new AmazonLoginPage();
amazonPage.typeUsername("ArtyUser");
amazonPage.typePassword("Secret123");



class SearchChecker {
    checkSearchLength(searchText: string): boolean {
        if (searchText.length > 8) {
            return true;
        } else {
            return false;
        }
    }
}


let checker = new SearchChecker();
console.log(checker.checkSearchLength("short"));     
console.log(checker.checkSearchLength("longerSearch"));



class UserValidator {
    isValidUserName(userName: string): boolean {
        if (!userName.includes("!")) {
            return true;
        } else {
            return false;
        }
    }
}


let validator = new UserValidator();
console.log(validator.isValidUserName("JoeBiden"));   
console.log(validator.isValidUserName("JoeBiden!Doe"));