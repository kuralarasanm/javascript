function isPalindrome(str) {
    const reversed = str.split('').reverse().join('');
    return str === reversed;
}

console.log(isPalindrome("madam")); // true
// -------------------------------------------------
function isPalindrome(str) {
  // Step 1: Convert to lowercase and remove spaces (optional)
  str = str.toLowerCase().replace(/\s+/g, '');

  // Step 2: Loop from start to middle
  for (let i = 0; i < str.length / 2; i++) {
    // Compare characters from both ends
    if (str[i] !== str[str.length - 1 - i]) {
      return false; // Not a palindrome
    }
  }

  return true; // All characters matched
}

// Test cases
console.log(isPalindrome("madam"));     // true
console.log(isPalindrome("racecar"));   // true
console.log(isPalindrome("hello"));     // false
// -----------------------------------------------------------

const str = "kural";
let reversed = "";

for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
}
console.log(reversed === str);

// ------------------------------------------
function isPalindrome(str) {
  str = str.toLowerCase().replace(/\s+/g, '');
  let left = 0;
  let right = str.length - 1;

  while (left < right) {
    if (str[left] !== str[right]) {
      return false;
    }
    left++;
    right--;
  }

  return true;
}

// Example
console.log(isPalindrome("madam")); // true
console.log(isPalindrome("world")); // false


