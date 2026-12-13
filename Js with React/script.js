const todos = [
  { id: 1, task: "Learn the JavaScript", completed: false },
  { id: 2, title: "Learn the react", completed: true },
  { id: 3, title: "Build the project", completed: false },
];
// Arrays find
// const isPresent = todos.find((value) => {
//   return value.id === 2;
// });

// Array Filter
// const newObject = todos.filter((value) => {
//   return value.id === 1;
// });

// Array Map()
// const mappedobj = todos.map((value) => {
//   return {
//     objid: value.id,
//     action: todos.task,
//   };
// });

const mappedobj = todos.map((value) => {
  return { ...todos, priority: "high" };
});

console.log(mappedobj);
