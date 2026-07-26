/* Task 4.1 — Three Reversal Methods
Write a function reverseString(str) three different ways:
Using .split(""), .reverse(), and .join("")
Using a for loop that builds the reversed string character by character


Test all three with "JavaScript" → should return "tpircSavaJ".
*/

const str = 'JavaScript';

str.split();
console.log(str.split('').reverse().join(''));
const reverseString = (str) => {


    let reverseStr = '';

    for (const w of str) {
        reverseStr = w + reverseStr;
    }
    return reverseStr;
}

console.log(reverseString('Saad'));

/* The split().reverse().join() method is usually the fastest because these are built-in JavaScript methods that are highly optimized by JavaScript engines.

The for loop is also efficient and uses less memory since it doesn't create an intermediate array.

For most real-world programs, the performance difference is very small, so readability is usually more important than speed. */