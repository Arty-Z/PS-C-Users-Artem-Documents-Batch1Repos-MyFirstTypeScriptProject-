
/**
 * create a class for purple mattress page
 * store the below to texts with good naming
 * 
    'Sleep your pain away'
   ' Every Purple mattress uses our patented GelFlex Grid to 
    reduce your aches and pains by 40%.¹'
 * 
 * create 2 methods just like scroll
    
 */


class PurpleMattressPage {

    headline: string = "Sleep your pain away";
    description: string = "Every Purple mattress uses our patented GelFlex Grid to reduce your aches and pains by 40%.¹";

    
    scrollDown(): void {
        console.log("Scrolling down the page...");
    }

    scrollUp(): void {
        console.log("Scrolling up the page...");
    }
}


let purplePage = new PurpleMattressPage();
console.log(purplePage.headline);
console.log(purplePage.description);

purplePage.scrollDown();
purplePage.scrollUp();







