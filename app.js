let boardData = JSON.parse(localStorage.getItem("board")) || {
  todo: [],
  doing: [],
  done: []
};

function render() {
  document.querySelectorAll(".tasks").forEach(el => el.innerHTML = "");

  for (let column in boardData) {
    const container = document.querySelector(`#${column} .tasks`);

    boardData[column].forEach((task, index) => {
      const div = document.createElement("div");
      div.className = "task";
      div.draggable = true;

      const span = document.createElement("span");
      span.textContent = task;

      const del = document.createElement("button");
      del.textContent = "X";
      del.className = "delete";

      del.onclick = () => {
        boardData[column].splice(index, 1);
        render();
      };

      div.appendChild(span);
      div.appendChild(del);

      div.ondragstart = e => {
        e.dataTransfer.setData("text", JSON.stringify({ column, index }));
      };

      container.appendChild(div);
    });
  }


  localStorage.setItem("board", JSON.stringify(boardData));
}


function addTask(column) {
  const text = prompt("Enter task");
  if (!text) return;

  boardData[column].push(text);
  render();
}


document.querySelectorAll(".column").forEach(col => {

  col.ondragover = e => {
    e.preventDefault();
    col.classList.add("drag-over");
  };

  col.ondragleave = () => {
    col.classList.remove("drag-over");
  };


  col.ondrop = e => {
    col.classList.remove("drag-over");

    const data = JSON.parse(e.dataTransfer.getData("text"));

    const task = boardData[data.column].splice(data.index, 1)[0];
    boardData[col.id].push(task);

    render();
  };
});

render();
