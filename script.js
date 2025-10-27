const countEl = document.getElementById("count");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");

let count = localStorage.getItem("booksRead")
  ? parseInt(localStorage.getItem("booksRead"))
  : 0;

countEl.textContent = count;

increaseBtn.addEventListener("click", () => {
  count++;
  updateCount();
});

decreaseBtn.addEventListener("click", () => {
  if (count > 0) {
    count--;
    updateCount();
  }
});

resetBtn.addEventListener("click", () => {
  count = 0;
  updateCount();
});

function updateCount() {
  countEl.textContent = count;
  localStorage.setItem("booksRead", count);
}