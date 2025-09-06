// Create a class for BookingComHomePage
class BookingComHomePage{

     expectedHomePageTitle = ("Booking.com - Official Site - The Best Hotels & Accommodations");
     maximumReservationAllowed = 3;
     minReviewScore = 8.1;

    navigateToHotelSearchDashboard(): void {
        console.log("Loading Booking.com hotel search dashboard...");
        console.log("Accommodation booking platform loaded successfully!");
    }
    calculateTotalStayCost(roomRate: number, nights: number): number {
        let baseCost = roomRate * nights;
        let tax = baseCost * 0.12;
        let resortFee = 25;
        let totalCost = baseCost + tax + resortFee;
        return totalCost;
    }
    filterHotelsByStarAndPrice(minStars: number, maxPrice: number): string[] {

    let hotels: string[] = [
        "4-Grand Plaza Hotel-180",
        "3-City Center Inn-120",
        "5-Luxury Resort Spa-250",
        "3-Budget Comfort Lodge-95",
        "4-Business Executive Suite-160",
        "5-Premium Ocean View-220",
        "2-Economy Travel Motel-75",
        "4-Historic Boutique Hotel-140"
    ];

    let matchingHotels: string[] = [];

    for (let i = 0; i < hotels.length; i++) {
        let parts = hotels[i].split("-");
        let stars = Number(parts[0]);
        let name = parts[1];
        let price = Number(parts[2]);

        if (stars >= minStars && price <= maxPrice) {
            matchingHotels.push(name);
        }
    }
    return matchingHotels;
}
   findPropertiesByAmenities_Cancellation(requiredAmenity: string, cancellationFlexibility: string): string[] {

    let properties: string[] = [
        "wifi-Downtown Business Hotel-free",
        "pool-Resort Paradise-partial",
        "gym-Fitness Center Lodge-free",
        "wifi-Tech Hub Hotel-strict",
        "pool-Tropical Getaway-free",
        "gym-Active Lifestyle Inn-partial",
        "wifi-Digital Nomad Suite-free",
        "pool-Family Fun Resort-strict"
    ];

    let matchingProperties: string[] = [];


    for (let i = 0; i < properties.length; i++) {
        let parts = properties[i].split("-");
        let amenity = parts[0];
        let name = parts[1];
        let cancellation = parts[2];

        if (amenity === requiredAmenity) {
          
            let acceptable = false;

            if (cancellationFlexibility === "strict") {
                acceptable = true; 
            } else if (cancellationFlexibility === "partial") {
                acceptable = (cancellation === "free" || cancellation === "partial");
            } else if (cancellationFlexibility === "free") {
                acceptable = (cancellation === "free");
            }

            if (acceptable) {
                matchingProperties.push(name);
            }
        }
    }

    return matchingProperties;
}
}


// Method 4: Find properties by amenities and cancellation policy
    // This method takes two arguments: required amenity as text ("wifi", "pool", "gym"), and cancellation flexibility as text ("free", "partial", "strict")
    // This method gives back a list of matching property names (multiple pieces of text)
    // STEP 1: Inside the method, create an array with at least 8 different properties with amenity, property name, and cancellation policy
    //         Examples: "wifi-Downtown Business Hotel-free", "pool-Resort Paradise-partial", "gym-Fitness Center Lodge-free", "wifi-Tech Hub Hotel-strict", "pool-Tropical Getaway-free", "gym-Active Lifestyle Inn-partial", "wifi-Digital Nomad Suite-free", "pool-Family Fun Resort-strict"
    // STEP 2: Create an empty array to store properties that match both criteria
    // STEP 3: Write a for loop that goes through each property in the array
    // STEP 4: Inside the loop, split the current property by "-" to get parts: [amenity, name, cancellation]
    // STEP 5: Check if the amenity part equals the required amenity
    // STEP 6: Check the cancellation flexibility priority: if cancellation flexibility is "strict" accept all, if "partial" accept only "free" and "partial", if "free" accept only "free"
    // STEP 7: If BOTH the amenity matches AND the cancellation policy is acceptable, add the property name to your matching array
    // STEP 8: After the loop finishes, give back the array of matching property names
// Method 5: Analyze deals by discount percentage and availability
    // This method takes two arguments: minimum discount percentage as a whole number, and maximum days until check-in as a whole number
    // This method gives back a list of matching deal descriptions (multiple pieces of text)
    // STEP 1: Inside the method, create an array with at least 8 different deals with discount percentage, deal description, and days until check-in
    //         Examples: "25-Early Bird Special-14", "15-Last Minute Deal-3", "30-Weekend Getaway Package-7", "20-Extended Stay Discount-21", "35-Flash Sale Limited Time-1", "10-Loyalty Member Bonus-10", "40-Off-Season Special-30", "18-Group Booking Deal-5"
    // STEP 2: Create an empty array to store deals that match both criteria
    // STEP 3: Write a for loop that goes through each deal in the array
    // STEP 4: Inside the loop, split the current deal by "-" to get parts: [discount, description, days]
    // STEP 5: Convert the discount part to a number and check if it's >= minimum discount percentage
    // STEP 6: Convert the days part to a number and check if it's <= maximum days until check-in
    // STEP 7: If BOTH the discount percentage meets requirement AND the availability timeframe is acceptable, add the deal description to your matching array
    // STEP 8: After the loop finishes, give back the array of matching deal descriptions
// After creating your class:
// Create a copy of your class using the 'new' keyword
// Print all 3 variables from your class copy
// Call all 5 methods from your class copy with these specific test cases:
// 1. Call navigateToHotelSearchDashboard()
// 2. Call calculateTotalStayCost(150, 4) and print the result
// 3. Call filterHotelsByStarAndPrice(4, 200) and print the result
// 4. Call findPropertiesByAmenitiesAndCancellation("wifi", "partial") and print the result
// 5. Call analyzeDealsbyDiscountAndAvailability(20, 10) and print the result