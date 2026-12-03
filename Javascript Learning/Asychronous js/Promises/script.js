// Promises -->It is an object that manages asynchronous opertaion
// --> A promise will always return a value
// --> resolve , reject , pending

// Syntax
// new Promise(resolve , reject) => {asynchronous}

// task to be completed
// 1. wash the clothes
// 2. clean the kitchen
// 3. take out the trash and throw it in dustbin

function washingClothes(callback) {
  setTimeout(() => {
    console.log("wash the clothes👗");
    callback();
  }, 3000);
}

function cleanKitchen(callback) {
  setTimeout(() => {
    console.log("clean the kitchen🧽");
    callback();
  }, 4000);
}

function throwTheTrash(callback) {
  setTimeout(() => {
    console.log("throwing the trash🗑️");
    callback();
  }, 1000);
}
washingClothes(() => {
  cleanKitchen(() => {
    throwTheTrash(() => {
      console.log("Ready to go for Wonderla😃🤗");
    });
  });
});
