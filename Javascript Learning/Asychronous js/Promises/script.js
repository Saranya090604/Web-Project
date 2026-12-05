// Promises -->It is an object that manages asynchronous opertaion
// --> A promise will always return a value
// --> resolve , reject , pending

// Syntax
// new Promise(resolve , reject) => {asynchronous}

// task to be completed
// 1. wash the clothes
// 2. clean the kitchen
// 3. take out the trash and throw it in dustbin

function washingClothes() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const washcloth = false;
      if (true) {
        resolve("washing the clothes👗");
      } else {
        reject("you didnt wash ");
      }
    }, 3000);
  });
}

function cleanKitchen() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const cleankitch = true;
      if (true) {
        resolve("clean the kitchen🧽");
      } else {
        reject("you didnt clean");
      }
    }, 4000);
  });
}

function throwTheTrash() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const throwgarbage = false;
      if (true) {
        resolve("throwing the trash🗑️");
      } else {
        reject("you idiot");
      }
    }, 1000);
  });
}
washingClothes()
  .then((action) => {
    console.log(action);
    return cleanKitchen();
  })

  .then((action) => {
    console.log(action);
    return throwTheTrash();
  })

  .then((action) => {
    console.log(action);
    console.log("All tasks are completed");
  })

  .catch((failed) => console.error(failed));
