// 1
const arr = [1, 2, 3, 4, 5, 6];
function evenAverage(arr) {
  const evens = arr.filter(n => n % 2 === 0);
  const sum = evens.reduce((acc, n) => acc + n, 0);
  return sum / evens.length;
}

console.log(evenAverage(arr));


// 2
let sentence = "I love JavaScript";
function countWords(str) {
  return str.trim().split(" ").length;
}

console.log(countWords(sentence));


// 3
function isPrime(n) {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
      if (n % i === 0) return false;
    }
    return true;
  }
  
  console.log(isPrime(7));
  console.log(isPrime(10));


// 4
let words = ["dog", "elephant", "cat", "hippopotamus"];
function longestWord(arr) {
  return arr.reduce((longest, word) =>
    word.length > longest.length ? word : longest
  );
}

console.log(longestWord(words));

// 5
let arrow = [3, 5, 3, 2, 5, 5, 3, 5];
function mostFrequent(arr) {
  const count = {};
  arr.forEach(n => {
    count[n] = (count[n] || 0) + 1;
  });
  return Number(Object.keys(count).reduce((a, b) =>
    count[a] > count[b] ? a : b
  ));
}

console.log(mostFrequent(arrow));



// 6
let numbers = [1, 2, 3, 4, 5, 6, 7, 8];
function countEvenOdd(arr) {
  let even = 0, odd = 0;
  arr.forEach(n => {
    if (n % 2 === 0) even++;
    else odd++;
  });
  return {even : even, odd : odd};
}

console.log(countEvenOdd(numbers));


// 7
let number = [10, 2, 33, 5, 7];
function findMin(arr) {
  return Math.min(...arr);
}

console.log(findMin(number));