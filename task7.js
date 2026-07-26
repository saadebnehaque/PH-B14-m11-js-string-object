/* Task 7.1 — Keys and Values
let book = { title: "The Hobbit", author: "Tolkien", pages: 310 };
Get an array of all keys 
Get an array of all 
Delete the pages property using delete.
*/
let book = { title: "The Hobbit", author: "Tolkien", pages: 310 };

// console.log('All keys:',Object.keys(book));
// console.log("all values:",Object.values(book));
// console.log('all entries:', Object.entries(book));

delete book.pages;

// console.log(book);


/* Task 7.2 — Nested Objects
let user = {
  username: "coder123",
  address: {
    city: "Austin",
    zip: "78701"
  }
}
Log the city using dot notation chaining.
Add a country property inside the address.
Delete the zip property from the nested object.
*/


let user = {
  username: "coder123",
  address: {
    city: "Austin",
    zip: "78701"
  }
}

console.log('city:',user.address.city);
user.address['country']='bangladesh';
delete user['address'].zip;
console.log(user);