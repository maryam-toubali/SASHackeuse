//1
let carre = (input) => {
    const input = [1, 2, 3, 4, 5];
    const squared = input.map(num => Math.pow(num, 2)); // ou num ** 2
    console.log(squared);
}
carre();

//2
let pairs = (input) => {
    const input = [1, 2, 3, 4, 5, 6];
    const evenNumbers = input.filter(num => num % 2 === 0);
    console.log(evenNumbers);
}
pairs();

//3
let somme = (input) => {
    const input = [1, 2, 3, 4, 5, 6];
    const sum = input.reduce((acc, num) => acc + num, 0);
    console.log(sum);
}
somme();

//4
let res = () => {
const input = [1, 2, 3, 4, 5, 6];
const result = input
  .filter(n => n % 2 === 0)
  .map(n => n * n);
console.log(result);
}
res();

//5
let maximum = () => {
const input = [1, 5, 2, 8, 3];
const max = input.reduce((acc, val) => Math.max(acc, val));
console.log(max);
}
maximum()