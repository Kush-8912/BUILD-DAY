let t = document.getElementById("task");
let a = document.getElementById("add");
let l = document.getElementById("list");
let ding = new Audio("ding.mp3");
a.onclick = function () {
  if (t.value.trim()) {
    let li = document.createElement("li");
    let span = document.createElement("span");
    span.textContent = t.value;
    let del = document.createElement("button");
    del.textContent = "x";
    del.className = "del";
    li.appendChild(span);
    li.appendChild(del);
    l.appendChild(li);
    t.value = "";
  }
};
l.onclick = function (e) {
  if (e.target.tagName === "SPAN") {
    e.target.parentElement.classList.toggle("done");
    ding.currentTime = 0;
    ding.play();
  }
  if (e.target.className === "del") {
    e.target.parentElement.remove();
  }
};