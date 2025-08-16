const btn = document.getElementById("btn");
const input = document.querySelector("input");
const search = document.querySelector(".search");

btn.addEventListener("click", (e) => {
  search.classList.toggle("active");
});
