// Create a class for AmazonSearchPage
// This class will help us test Amazon's product search platform functionality
// Add 3 variables to store important testing data:
// Variable 1: Store the expected homepage title as text (like "Amazon - Online Shopping for Electronics, Apparel, Computers, Books")
// Variable 2: Store the maximum items allowed in shopping cart as a whole number (like 50 or 100)
// Variable 3: Store the minimum product rating for recommendations as a decimal number (like 4.2 or 4.5)
// Add 1 method that performs Amazon search testing:
// Method 1: Find products with names ending with a specific word
    // This method takes two arguments: product names array like ["Gaming Laptop", "Wireless Mouse", "Bluetooth Headset"], and ending word as text (like "Mouse")
    // This method gives back a list of matching product names like ["Wireless Mouse"]
    // STEP 1: Create an empty array to store matching products
    // STEP 2: Use a for loop to go through each product name in the provided array
    // STEP 3: Inside the loop, use the split(" ") string method to separate the product name into words
    // STEP 4: Get the last word by using [words.length - 1] on the split result
    // STEP 5: Use the toLowerCase() string method on this last word
    // STEP 6: Check if this last word equals the ending word parameter (also convert ending word to lowercase)
    // STEP 7: If they match, add the original product name to your matching array
    // STEP 8: After the loop, give back the array of matching product names
// After creating your class:
// Create a copy of your class using the 'new' keyword
// Print all 3 variables from your class copy
// Call the method from your class copy with this specific test case:
// Call findProductsEndingWithWord(["Gaming Laptop", "Wireless Mouse", "Bluetooth Headset", "Computer Mouse", "Smart Watch"], "Mouse") and print the result

class AmazonSearchPage{
        expectedHomePageTitle = "Amazon - Online Shopping for Electronics, Apparel, Computers, Books";
        maxItemsAllowed = 50;
        minProductrating = 4.5;

    productSearch (productName : string, endingName : string) : string[]{


        let MatchingProducts : string[] = [];

        for (let i = 0; i<productName.length; i++) {

            let splitedProduct = productName[i].split(" ");
            let LastWord = splitedProduct[splitedProduct.length -1 ]


            if (LastWord.toLocaleLowerCase()===   productName.toLocaleLowerCase()) {
                MatchingProducts.push(productName)
                
            }
        }


        return MatchingProducts;
    }

}



// Create a class for InstagramProfilePage
// This class will help us test Instagram's profile management platform functionality
// Add 3 variables to store important testing data:
// Variable 1: Store the expected homepage title as text (like "Instagram - Share Your Story")
// Variable 2: Store the maximum posts allowed per hour as a whole number (like 10 or 15)
// Variable 3: Store the minimum follower engagement rate as a decimal number (like 2.8 or 4.1)
// Add 1 method that performs Instagram profile testing:
// Method 1: Find hashtags with specific length requirements
    // This method takes two arguments: hashtags array like ["#travel", "#photography", "#food"], and minimum length as a whole number (like 6)
    // This method gives back a list of matching hashtags like ["#photography"]
    // STEP 1: Create an empty array to store matching hashtags
    // STEP 2: Use a for loop to go through each hashtag in the provided array
    // STEP 3: Inside the loop, use the length property to get the total character count of the current hashtag
    // STEP 4: Check if this length is greater than or equal to the minimum length parameter
    // STEP 5: If the length requirement is met, use the toUpperCase() string method on the hashtag
    // STEP 6: Add the uppercase hashtag to your matching array
    // STEP 7: After the loop, give back the array of matching uppercase hashtags
// After creating your class:
// Create a copy of your class using the 'new' keyword
// Print all 3 variables from your class copy
// Call the method from your class copy with this specific test case:
// Call findHashtagsWithMinLength(["#art", "#photography", "#food", "#lifestyle", "#tech"], 6) and print the result

class InstagramProfilePage {
    
    pageTitle: string = "Instagram - Share Your Story";
    maxPostsPerHour: number = 15;
    minEngagementRate: number = 3.2;

    findHashtagsWithMinLength(hashtags: string[], minLength: number): string[] {
        let matchingTags: string[] = [];

        for (let i = 0; i < hashtags.length; i++) {
            let tag = hashtags[i];
            let tagLength = tag.length;

            if (tagLength >= minLength) {
                matchingTags.push(tag.toUpperCase());
            }
        }

        return matchingTags;
    }
}


let instaTest = new InstagramProfilePage();

console.log("Page Title:" + instaTest.pageTitle);
console.log("Max Posts Per Hour:" + instaTest.maxPostsPerHour);
console.log("Min Engagement Rate:" + instaTest.minEngagementRate);

let result = instaTest.findHashtagsWithMinLength( ["#art", "#photography", "#food", "#lifestyle", "#tech"], 6);

console.log("Matching Hashtags:", result);