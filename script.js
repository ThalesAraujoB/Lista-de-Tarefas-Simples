// Pega os elementos
const addTaskBtn = document.getElementById("addTaskBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Função para adicionar tarefa
function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Digite uma tarefa!");
    return;
  }

  // Cria um <li>
  const li = document.createElement("li");
  li.textContent = taskText;

  // Cria botão de deletar
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "X";
  deleteBtn.classList.add("delete");

  deleteBtn.addEventListener("click", () => {
    li.remove();
  });

  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  // Limpa o input
  taskInput.value = "";
  taskInput.focus();
}

// Botão "Adicionar"
addTaskBtn.addEventListener("click", addTask);

// Pressionar Enter
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});
