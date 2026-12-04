// Type Of "name" will print string
const name = 'Nourin';
console.log(`Type of Name is ${typeof name}`);
// Type Of "age" will print number
const age = 25;
console.log(`Type of Age is ${typeof age}`);
// Type Of "isStudent" will print boolean
const isStudent = false;
console.log(`Type of Is Student is ${typeof isStudent}`);
// Type Of "Married" will print object
const married = null;
console.log(`Type of Married is ${typeof married}`);
// Type Of "address" will print undefined
let address = undefined;
console.log(`Type of Address is ${typeof address}`);
// Type Of "hobbies" will print object
const hobbies = ['Travelling', 'Reading', 'Watching Movies'];
console.log(`Type of Hobbies is ${typeof hobbies}`);

/* 
if(true)
{
    let insideBlock =5;
}
console.log(insideBlock);

PS C:\GitHub\Personal\qa-automation-journey> node day2-types.js
Type of Name is string
Type of Age is number
Type of Is Student is boolean
Type of Married is object
Type of Address is undefined
Type of Hobbies is object
C:\GitHub\Personal\qa-automation-journey\day2-types.js:30
console.log(insideBlock);
            ^

ReferenceError: insideBlock is not defined
    at Object.<anonymous> (C:\GitHub\Personal\qa-automation-journey\day2-types.js:30:13)
    at Module._compile (node:internal/modules/cjs/loader:1934:14)
    at Object..js (node:internal/modules/cjs/loader:2074:10)
    at Module.load (node:internal/modules/cjs/loader:1656:32)
    at Module._load (node:internal/modules/cjs/loader:1448:12)
    at wrapModuleLoad (node:internal/modules/cjs/loader:261:19)
    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)
    at node:internal/main/run_main_module:33:47

Node.js v26.5.0 */ 

// Type Of "testCase" will print object
const testCase = {
    id: 101,
    title: 'Login with valid credentials',
    status: 'Passed',
    passed: true
};
console.log (testCase.id, typeof testCase.id);
console.log (testCase.title, typeof testCase.title);
console.log (testCase.status, typeof testCase.status);
console.log (testCase.passed, typeof testCase.passed);