let regularItems: string[] = ["milk", "bread", "eggs"];
let priorityItems: string[] = [];

let breadIndex = regularItems.indexOf("bread");
if (breadIndex !== -1) {
  let movedItem = regularItems.splice(breadIndex, 1)[0];
  priorityItems.push(movedItem);
}

regularItems.push("cheese");

priorityItems.splice(0, 0, "urgent-medicine");

regularItems.pop();
let indexDynamic = regularItems.length;
regularItems.splice(indexDynamic, 0, "organic-eggs");


console.log("Regular Items: " + regularItems);
console.log("Priority Items: " + priorityItems);
console.log("Combined length: " + regularItems.length + priorityItems.length);






let pending: string[] = ["app-v1", "api-v2"];
let deploying: string[] = [];
let deployed: string[] = [];


deployed.push(pending.slice(0,1)[0]);

for (let i = 0; i < pending.length; i++) {
  if(pending[i].includes("v1")){
    pending[i] = pending[i].replace("v1","v1.1")
  }
}
for (let i = 0; i < deploying.length; i++) {
    if (deploying[i].includes("v1")) {
        deploying[i] = deploying[i].replace("v1", "v1.1");
    }
}
for (let i = 0; i < deployed.length; i++) {
    if (deployed[i].includes("v1")) {
        deployed[i] = deployed[i].replace("v1", "v1.1");
    }
}

pending.push("database-v1");

if (deploying.length === 1) {
    let item = deploying.pop()!;
    deployed.push("SUCCESS-" + item);
}

deployed.splice(0, 0, "MONITOR");


console.log("Pending:", pending);
console.log("Deploying:", deploying);
console.log("Deployed:", deployed);






let lowBugs: string[] = ["ui-glitch", "typo-fix", "color-issue"];
let mediumBugs: string[] = ["login-slow"];
let criticalBugs: string[] = [];

if (lowBugs[0].includes("glitch")) {
    mediumBugs.push("urgent-" + lowBugs[0]); 
    lowBugs.splice(0, 1); 
}
if (lowBugs[0].includes("fix")) {
    lowBugs[0] = "patch-required";
}
if (lowBugs[1].includes("color")) {
    lowBugs[1] = "patch-required";
}
if (mediumBugs.length > 1) {
    criticalBugs.push(mediumBugs.splice(0, 1)[0]);
}

criticalBugs.splice(0, 0, "ESCALATED");

lowBugs.push("new-report");

criticalBugs.pop();

let totalBugs = lowBugs.length + mediumBugs.length + criticalBugs.length;

console.log("Low Bugs:", lowBugs);
console.log("Medium Bugs:", mediumBugs);
console.log("Critical Bugs:", criticalBugs);
console.log("Total Bugs:", totalBugs);