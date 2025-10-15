console.log("Task 1");
console.log("Task 2");
console.log("Task 3");

// realworld

function getData() {
    // Imagine this takes 5 seconds
    for (let i = 0; i < 1e9; i++) { }
    console.log("Data loaded");
}
console.log("Start");
getData();
console.log("End");
