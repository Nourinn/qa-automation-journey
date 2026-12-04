// const because the base URL never changes during a test run
const baseURL= "https://google.com";
console.log("Base URL is", baseURL);
//const because the username never changes during a test run
const username= "Noureen";
console.log("Username is", username);
//const because the timeout never changes during a test run
const timeout= 1000;
console.log("Timeout is", timeout);
// let because the counter goes up by 1 every time a test is retried
let retryCounter= 0;
console.log("Retry Counter is", retryCounter);
retryCounter++;
console.log("Retry Counter is", retryCounter);
// let because the testStatus can change from "Pending" to "Pass" or "Fail" during a test run
let testStatus= "Pending";
console.log("Test Status is", testStatus);
testStatus= "Pass";
console.log("Test Status is", testStatus);

/* PS C:\GitHub\Personal\qa-automation-journey> node day1-variables.js
C:\GitHub\Personal\qa-automation-journey\day1-variables.js:12
timeout = 10000;
        ^

TypeError: Assignment to constant variable.
    at Object.<anonymous> (C:\GitHub\Personal\qa-automation-journey\day1-variables.js:12:9)
    at Module._compile (node:internal/modules/cjs/loader:1934:14)
    at Object..js (node:internal/modules/cjs/loader:2074:10)
    at Module.load (node:internal/modules/cjs/loader:1656:32)
    at Module._load (node:internal/modules/cjs/loader:1448:12)
    at wrapModuleLoad (node:internal/modules/cjs/loader:261:19)
    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)
    at node:internal/main/run_main_module:33:47

Node.js v26.5.0
PS C:\GitHub\Personal\qa-automation-journey> */