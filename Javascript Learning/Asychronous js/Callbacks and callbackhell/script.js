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

// function morning() {
//   setTimeout(() => {
//     console.log("Hello Gud Morning");
//   }, 2000);
// }
// function night() {
//   console.log("Hello Gud Night!!");
// }
// morning();
// night();

// callback hell --> situation in js where callbacks are nested within another callback
// to the degree where the code is difficult to read.

function task1(callback) {
  setTimeout(() => {
    console.log("this is task 1");
    callback();
  }, 4000);
}

function task2(callback) {
  setTimeout(() => {
    console.log("this is task 2");
    callback();
  }, 3000);
}

function task3(callback) {
  setTimeout(() => {
    console.log("this is task 3");
    callback();
  }, 1000);
}

function task4(callback) {
  setTimeout(() => {
    console.log("this is task 4");
    callback();
  }, 2000);
}

task1(() => {
  task2(() => {
    task3(() => {
      task4(() => {
        console.log("All tasks are completed");
      });
    });
  });
});

// promises and asyc-await
