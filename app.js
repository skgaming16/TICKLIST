const KEY = "ticklist-tasks";
const $ = (id) => document.getElementById(id);

let tasks = [];
try {
  tasks = JSON.parse(localStorage.getItem(KEY)) || [];
} catch {
  tasks = [];
}

function update() {
  try {
    localStorage.setItem(KEY, JSON.stringify(tasks));
  } catch {
    // Storage unavailable: the list still works until the page closes.
  }
  render();
}

function render() {
  $("list").replaceChildren(...tasks.map((task) => {
    const li = document.createElement("li");
    const label = document.createElement("label");
    const box = document.createElement("input");
    const text = document.createElement("span");
    const remove = document.createElement("button");

    box.type = "checkbox";
    box.checked = task.done;
    box.onchange = () => { task.done = box.checked; update(); };
    text.textContent = task.text;
    remove.textContent = "Delete";
    remove.onclick = () => { tasks = tasks.filter((t) => t !== task); update(); };

    label.append(box, text);
    li.append(label, remove);
    return li;
  }));
  const left = tasks.filter((t) => !t.done).length;
  $("count").textContent = tasks.length
    ? `${left} ${left === 1 ? "task" : "tasks"} left`
    : "No tasks yet. Add your first one.";
}

$("form").onsubmit = (event) => {
  event.preventDefault();
  const text = $("input").value.trim();
  if (!text) return;
  tasks.push({ text, done: false });
  $("input").value = "";
  update();
};

$("clear").onclick = () => { tasks = tasks.filter((t) => !t.done); update(); };

render();
