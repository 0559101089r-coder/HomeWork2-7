let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
let sum = 0;
let count = 0;

for (const num of arr) {
  if (num % 2 === 0) {
    sum += num;   
    count++;     
  }
}

let average = sum / count;
console.log("Среднее арифметическое чётных чисел:", average);