class LinkedInNetworkPage {
    pageTitle: string = "LinkedIn - Professional Networking Platform";
    maxRequestsPerDay: number = 100;
    minCompletionPercent: number = 85.5;

    findProfilesWithStartingLetter(profileNames: string[], startingLetter: string): string[] {
        let matches: string[] = [];

        for (let i = 0; i < profileNames.length; i++) {
            let firstLetter = profileNames[i][0]; 
            let firstLetterUpper = firstLetter.toUpperCase();

            if (firstLetterUpper === startingLetter.toUpperCase()) {
                matches.push(profileNames[i]);
            }
        }

        return matches;
    }
}

let linkedInTest = new LinkedInNetworkPage();

console.log("Page Title:", linkedInTest.pageTitle);
console.log("Max Requests Per Day:", linkedInTest.maxRequestsPerDay);
console.log("Min Completion %:", linkedInTest.minCompletionPercent);

let result = linkedInTest.findProfilesWithStartingLetter(
    ["Alice Johnson", "Bob Smith", "Charlie Brown", "Anna Davis", "Edward Norton"],
    "A"
);

console.log("Profiles starting with 'A':", result);
