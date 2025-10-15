console.log("Task 1");

setTimeout(() => {
    console.log("Task 2 (after 2 seconds)");
}, 2000);

console.log("Task 3");

// realworld

console.log("Start");

setTimeout(() => {
    console.log("Data loaded");
}, 3000);

console.log("End");


// ---------------------------------------

function fetchData() {
    return new Promise((resolve) => {
        setTimeout(() => resolve("Data fetched!"), 2000);
    });
}

// Using async/await
async function showData() {
    console.log("Fetching...");
    const data = await fetchData();
    console.log(data);
}
showData();

