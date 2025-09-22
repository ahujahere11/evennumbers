const numbers = [12, 7, 5, 20, 33, 8, 15, 42, 3, 10];

function findEvenNumbers(arr) {
  return arr.filter(function(num) {
    return num % 2 === 0;
  });
}

const evenNumbers = findEvenNumbers(numbers);
const squaredNumbers = numbers.map(num => num * num);
const filteredNumbers = squaredNumbers.filter(num => num > 50);
const sumOfFiltered = filteredNumbers.reduce((acc, num) => acc + num, 0);

console.log(evenNumbers);
console.log(squaredNumbers);
console.log(filteredNumbers);
console.log(sumOfFiltered);