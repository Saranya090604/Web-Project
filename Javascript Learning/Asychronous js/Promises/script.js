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
      resolve("washing the clothes👗");
    }, 3000);
  });
}

function cleanKitchen() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("clean the kitchen🧽");
    }, 4000);
  });
}

function throwTheTrash() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("throwing the trash🗑️");
    }, 1000);
  });
}
washingClothes().then((action) => console.log(action));
cleanKitchen().then((action) => console.log(action));
throwTheTrash().then((action) => console.log(action));
