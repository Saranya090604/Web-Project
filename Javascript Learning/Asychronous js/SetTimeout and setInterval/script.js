// set timeout
// takes a callback and time to wait until the callback execute

// setTimeout(function () {
//   console.log("this is coming from callback");
// }, 3000);

function changeText() {
  document.querySelector("h1").textContent = "this is awesome";
}
clearTimeout(changeText, 2000);
