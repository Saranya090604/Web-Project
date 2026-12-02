// callback --> a function that is passed as an argument to another function

// 1. reading a document
// 2. network request

// function morning(callback) {
//   console.log("Hello Gud Morning🤗");
//   callback();
// }
// function night() {
//   console.log("Hello Gud Night !!");
// }
// morning(night);

// using asynchronize property

function morning() {
  setTimeout(() => {
    console.log("Hello Gud Morning");
  }, 2000);
}
function night() {
  console.log("Hello Gud Night!!");
}
morning();
night();
