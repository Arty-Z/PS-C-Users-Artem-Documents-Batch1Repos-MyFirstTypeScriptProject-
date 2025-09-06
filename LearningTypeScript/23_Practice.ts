let commentData: string = 'Comment: [   Amazing work!!!   ] includes praise';


let start: number = commentData.indexOf("[") + 1;
let end: number = commentData.indexOf("]");
let cutComment: string = commentData.slice(start, end);

let cleanComment: string = cutComment.trim();

if (cleanComment.includes("!!!")) {
    if (commentData.includes("praise")) {
        console.log("Excited Praise");
    } else {
        console.log("Excited Comment");
    }
} else if (cleanComment.includes("good")) {
    if (cleanComment.includes("work")) {
        console.log("Positive Work Comment");
    } else {
        console.log("Positive Comment");
    }
} else {
    console.log("Neutral Comment");
}

// 22. File Size Analyzer (with Number conversion)
let fileData: string = 'File: [document.pdf] size: [2.5MB] includes backup';

let start1: number = fileData.lastIndexOf("[")+1;
let end1: number = fileData.lastIndexOf("]");

let num: string = fileData.slice(start1, end1);
let size: number = Number(num.replace("MB",""));

if (size > 1.0){
    if(size>5){
        console.log("Large File with Backup")
    }else{
        console.log("Medium File with Backup")
    }
}else if(size > 0.5){
    if(fileData.includes("backup")){
        console.log("Small File with Backup")
    }else{
        console.log("Small File")
    }

}else{
    console.log("Tiny File")
}

// 1. Extract file size (between second [ and ])
// 2. Use replace() to remove "MB" and convert to Number
// 3. If size > 1.0 →
//       if size > 5.0 → "Large File with Backup"
//       else → "Medium File with Backup"
//    Else if size > 0.5 →
//       if fileData includes "backup" → "Small File with Backup"
//       else → "Small File"
//    Else → "Tiny File"



console.log("=================================")



// 26. User Rating Analyzer (with parseFloat)
let ratingData: string = 'Rating: [4.8] reviews: [127] includes verified';

let rate: number = Number(ratingData.slice(ratingData.indexOf("[")+1,ratingData.indexOf("]")));
let reviews: number = Number(ratingData.slice(ratingData.lastIndexOf("[")+1, ratingData.lastIndexOf("]")));

    if(rate > 4.5){
        if(reviews > 100){
            console.log("Excellent High-Volume Rating")
        }else{
            console.log("Excellent Rating")
        }
    }else if(rate> 4){
            if(ratingData.includes("verified")){
                console.log("Good Verified Rating")
            }else{
                console.log("Good Rating")
            }
        }else{
            console.log("Average Rating")
        }


// 1. Extract rating (between first [ and ])
// 2. Extract review count (between second [ and ]) and convert both to parseFloat
// 3. If rating > 4.5 →
//       if reviews > 100 → "Excellent High-Volume Rating"
//       else → "Excellent Rating"
//    Else if rating > 4.0 →
//       if ratingData includes "verified" → "Good Verified Rating"
//       else → "Good Rating"
//    Else → "Average Rating"