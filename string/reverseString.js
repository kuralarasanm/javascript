let str = "kural";
let reversed = "";

for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
}

console.log(reversed); // "laruk"

if (str === reversed) {
    console.log("true");

} else {
    console.log("false");

}

function reverseString(str) {
    return str.split('').reverse().join('');
}

console.log(reverseString("hello")); // "olleh"

