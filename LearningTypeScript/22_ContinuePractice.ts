let batteryInfo: string = 'Battery: [87%] Status: Charging';

let start = batteryInfo.indexOf("[") + 1;
let end = batteryInfo.indexOf("%");
let batteryStr: string = batteryInfo.slice(start, end);

let battery: number = Number(batteryStr);

if (battery >= 90) {
    console.log("Battery is healthy");
} else if (battery >= 70) {
    console.log("Battery is okay");
} else {
    console.log("Battery needs attention");
}



let shippingBox: string = 'Weight: [12.5kg] includes fragile items';

let start1 = shippingBox.indexOf("[") + 1;
let end1 = shippingBox.indexOf("kg");
let weightStr: string = shippingBox.slice(start, end);

let weight: number = Number(weightStr);

if (shippingBox.includes("fragile") && weight <= 15) {
    console.log("Handle with care");
} else if (weight > 20) {
    console.log("Heavy load, additional charges apply");
} else {
    console.log("Standard shipping");
}



let transactionLog: string = 'Transaction: [$1,250] Status: Completed';

let start2: number = transactionLog.indexOf("$") + 1;
let end2: number = transactionLog.indexOf("]");
let amountStr: string = transactionLog.slice(start2, end2);

amountStr = amountStr.replace(",", "");

let amount: number = Number(amountStr);

if (transactionLog.includes("Completed")) {

    console.log("Transaction completed")

    if (amount >= 1000 && amount <= 5000) {
        console.log("High Value Transaction");
    } else if (amount < 1000) {
        console.log("Standard Transaction");
    } else {
        console.log("Check Transaction");
    }
} else {
    console.log("bank account empty")
}



console.log("=======================================")


let jobDescription: string = 'Role: [Senior QA Automation Engineer] Location: Remote';

let start3: number = jobDescription.indexOf("[") + 1;
let end3: number = jobDescription.indexOf("]");
let role: string = jobDescription.slice(start3, end3);

if (role.startsWith("Senior") && role.includes("Automation")) {
    console.log("High-level Automation Role");
} else if (role.includes("QA")) {
    console.log("QA Role");
} else {
    console.log("Other Role");
}



let storageData: string = 'Storage: [92%] includes backups';

let start4: number = storageData.indexOf("[") + 1;
let end4: number = storageData.indexOf("%");
let usageStr: string = storageData.slice(start4, end4);

let usage: number = Number(usageStr);

if (usage >= 90) {
    if (storageData.includes("backups")) {
        console.log("Critical: Backups consuming space");
    } else {
        console.log("Critical: Free up space");
    }
} else if (usage >= 75) {
    console.log("Warning: High usage");
} else {
    console.log("Normal usage");
}

console.log("================================")


let labelData: string = 'Label: [  Express  -  Fragile  ] includes insurance';

let start5: number = labelData.indexOf("[")+1;
let end5: number = labelData.indexOf("]");
let cutData: string = labelData.slice(start5,end5);
let cleanData: string = cutData.trim();

cleanData = cleanData.replace("  ", " ");

if (cleanData.startsWith("Express")) {
    if (cleanData.includes("Fragile")) {
        console.log("Express Fragile Shipping");
    } else {
        console.log("Express Shipping");
    }
} else {
    if (labelData.includes("insurance")) {
        console.log("Standard Shipping with Insurance");
    } else {
        console.log("Standard Shipping");
    }
}

// 1. Extract label (between [ and ])
// 2. Use trim() to clean spaces
// 3. Use replace to normalize spacing
// 4. If startsWith "Express" →
// if includes "Fragile" → "Express Fragile Shipping"
// else → "Express Shipping"
// Else →
// if includes "insurance" → "Standard Shipping with Insurance"
// else → "Standard Shipping"