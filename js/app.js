const users = [
  { name: "Mohammad", age: 15 },
  { name: "Mohsen", age: 15 },
  { name: "Pooya", age: 15 },
  { name: "Amir", age: 17 },
  { name: "Ali", age: 14 },
  { name: "Reza", age: 26 },
];
function renderUsers(list) {
  container.innerHTML = "";
  list.forEach((item) => {
    const box = document.createElement("div");
    box.innerHTML = `<div>${item.name}</div><div>${item.age}</div>`;
    boxclassList.add("box");
    container.appendchild(box);
  });
}
const searchbox = document.querySelector(".searchbox");
searchbox.addEventListener("input", (e) => {
  const userkeyword = e.target.value;
  const searchResult = users.filter((user) =>
    user.name.toLowercase().includes(userkeyword.toLowercase)
  );
  renderUsers(searchResult);
});
