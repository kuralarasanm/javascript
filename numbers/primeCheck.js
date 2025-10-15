
function isPrime(num) {
    if (num < 2) return false; // 0 and 1 are not prime
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false; // divisible by something
    }
    return true;
}

function firstNPrimes(n) {
    let primes = [];
    let num = 2;

    while (primes.length < n) {
        if (isPrime(num)) {
            primes.push(num);
        }
        num++;
    }

    return primes;
}

console.log(firstNPrimes(10));


// --------------------------------------------
{
    function isPrime(num) {
        if (num < 2) return false; // 0 and 1 are not prime
        for (let i = 2; i <= num / 2; i++) {
            if (num % i === 0) return false; // divisible by something
        }
        return true;
    }

    console.log(isPrime(5));
    
}