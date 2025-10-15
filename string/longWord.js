let sentence = "JavaScript is an amazing programming language";

let longestWord = sentence.split(" ").reduce((longest, current) => longest.length < current.length ? current : longest)

console.log(longestWord);

// -----------------------------------------

let words = sentence.split(" ")

let longest = "";

for(let word of words){
    if(word.length > longest.length){
        longest = word;
    }
}

console.log(longest);

