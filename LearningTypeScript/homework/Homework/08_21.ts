let firstErrorPos = '[INFO] Test started [ERROR] Login failed [INFO] Retrying [ERROR] Timeout'
  .indexOf('[ERROR]');

let lastErrorPos = '[INFO] Test started [ERROR] Login failed [INFO] Retrying [ERROR] Timeout'
  .lastIndexOf('[ERROR]');

let firstInfoPos = '[INFO] Test started [ERROR] Login failed [INFO] Retrying [ERROR] Timeout'
  .indexOf('[INFO]');

console.log("First [ERROR] at position:" + firstErrorPos);
console.log("Last [ERROR] at position:" + lastErrorPos);
console.log("First [INFO] at position:" + firstInfoPos);

let charsBetween = lastErrorPos - firstErrorPos;        
console.log("Characters between first and last [ERROR]:" + charsBetween);



let productCode: string = 'PROD-ELEC-2024-SMART-XL';

// 1. Position of first '-'
let firstDash: number = productCode.indexOf('-');

// 2. Position of last '-'
let lastDash: number = productCode.lastIndexOf('-');

// 3. Category (between first and second '-')
let secondDash: number = productCode.indexOf('-', firstDash + 1);
let category: string = productCode.slice(firstDash + 1, secondDash);

// 4. Size (after the last '-')
let size: string = productCode.slice(lastDash + 1);

// 5. Print extracted info
console.log("First '-' position:", firstDash);   // 4
console.log("Last '-' position:", lastDash);    // 21
console.log("Category:", category);             // ELEC
console.log("Size:", size);                     // XL