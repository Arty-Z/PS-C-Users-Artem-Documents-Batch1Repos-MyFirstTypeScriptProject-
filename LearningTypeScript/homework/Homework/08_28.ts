// Task: Create connections: ["mysql-prod", "redis-cache", "mongo-dev"]
// and activeConnections: empty. Check the first connection (index 0) -
// if it includes "mysql", move it to activeConnections and add "SECURED-"
// prefix. Check the second connection (index 1) - if it includes "redis",
// replace it with "redis-cluster". Add "postgres-test" to connections.
// Insert "monitor-connection" at the beginning of activeConnections.
// Remove the last connection from activeConnections and add "BACKUP-"
// prefix to it. Calculate total connections.


let connections: string[] = ["mysql-prod", "redis-cache", "mongo-dev"];
let activeConnections: string[] = [];

if (connections[0].includes("mysql")) {
    activeConnections.push("SECURED-" + connections[0]);
    connections.splice(0, 1);
}

if (connections[0].includes("redis")) {
    connections[0] = "redis-cluster"; 
}

connections.push("postgres-test");

activeConnections.splice(0, 0, "monitor-connection");

let removed = activeConnections.pop();
if (removed !== undefined) {
    activeConnections.push("BACKUP-" + removed);
}

let totalConnections = connections.length + activeConnections.length;

console.log("Connections:", connections);
console.log("Active Connections:", activeConnections);
console.log("Total Connections:", totalConnections);



console.log("===========================================")


let rawData: string[] = ["valid-email", "invalid-phone", "valid-address", "corrupt-data"];
let cleanData: string[] = [];

if (rawData[0].includes("valid")) {
    let moved = rawData.splice(0, 1)[0]; 
    cleanData.push(moved.replace("valid", "verified"));
}

if (rawData[0].includes("valid")) {
    let moved = rawData.splice(0, 1)[0];
    cleanData.push(moved.replace("valid", "verified"));
}

if (rawData[1].includes("valid")) {
    let moved = rawData.splice(1, 1)[0];
    cleanData.push(moved.replace("valid", "verified"));
}


cleanData.splice(0, 0, "data-header");

let removed1 = rawData.pop();
if (removed1 !== undefined) {
    cleanData.push("processed-" + removed1); 
}

console.log("Raw Data:", rawData);
console.log("Clean Data:", cleanData);




let me = 'Artem ,23, Porsche 911 GT3 RS';
let details = me.split(",");

console.log("My name is " + details[0]);
console.log("I am " + details[1] + " years old");
console.log("My favorite car is " + details[2]);