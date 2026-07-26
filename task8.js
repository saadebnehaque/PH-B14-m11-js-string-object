/* Task 8.1 — Loop Through Properties
let scores = { math: 90, science: 85, art: 95 };
Use a for...in loop to log each key and value like: math: 90.
Calculate the average of all values in the loop.
*/
let scores = { math: 90, science: 85, art: 95,bangla:80, ICT:99};

let sumScores = 0;
for (const key in scores) {
    console.log(`${key}: ${scores[key]}`);
    sumScores += scores[key];
}

console.log('Sum of scores: ' + sumScores);
console.log('Avarage of scores: ' + sumScores / Object.values(scores).length);