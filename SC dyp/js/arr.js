let arr = [1, 2, 3, 4, 5];

console.log("Original:", arr);


arr.push(6);                
console.log("push:", arr);

arr.pop();                  
console.log("pop:", arr);

arr.unshift(0);             
console.log("unshift:", arr);

arr.shift();               
console.log("shift:", arr);



arr.forEach(x => console.log("forEach:", x));

let squares = arr.map(x => x * x);
console.log("map (squares):", squares);

let even = arr.filter(x => x % 2 === 0);
console.log("filter (even):", even);

let sum = arr.reduce((a, b) => a + b, 0);
console.log("reduce (sum):", sum);

