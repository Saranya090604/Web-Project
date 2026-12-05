const promise_obj = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve(10 + 20);
  }, 1000);
});
// promise_obj.then((data) => console.log(data));

async function getPromise() {
  const res = await promise_obj;
  console.log(res);
}

getPromise();
