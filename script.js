let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const startDateInput = document.getElementById("startDate");
const dueDateInput = document.getElementById("dueDate");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Modal elementləri
const editModal = document.getElementById("editModal");
const editName = document.getElementById("editName");
const editStart = document.getElementById("editStart");
const editDue = document.getElementById("editDue");
const saveBtn = document.getElementById("saveBtn");

let currentEditIndex = null; // Hal-hazırda hansı task redaktə olunur?

// date format

function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleString("en-US", {
    month: "2-digit",
    day: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });
}


// Siyahını göstər
function showTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.innerHTML = `
        <div class="flex" style="flex-direction: column;">
            <b class="title">${task.text}</b>
            <div>
             <h5 class="strt">Başlama: ${formatDate(task.start)}</h5>
             <h5 class="end">Bitmə: ${formatDate(task.due)}</h5>
            </div>
        </div>
    `;

    const updateBtn = document.createElement("button");
    updateBtn.textContent = "🖊️ yenile";
    updateBtn.onclick = () => openModal(index); // Modalı aç

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌ Sil";
    deleteBtn.onclick = () => {
      tasks.splice(index, 1);
      saveAndRender();
    };

    const actions = document.createElement("div");
    actions.className = "actions";
    actions.appendChild(updateBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(actions);
    taskList.appendChild(li);
  });
}

// Yeni task əlavə et
addBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  const start = startDateInput.value;
  const due = dueDateInput.value;

  if (text && start && due) {
    tasks.push({ text, start, due });
    taskInput.value = "";
    startDateInput.value = "";
    dueDateInput.value = "";
    saveAndRender();
  }
});

// Modalı aç və məlumatları doldur
function openModal(index) {
  currentEditIndex = index;
  const task = tasks[index];

  editName.value = task.text;
  editStart.value = task.start;
  editDue.value = task.due;

  editModal.style.display = "flex";
}

// Modalı bağla
function closeModal() {
  editModal.style.display = "none";
}

// Yadda saxla düyməsi
saveBtn.addEventListener("click", () => {
  const newName = editName.value.trim();
  const newStart = editStart.value;
  const newDue = editDue.value;

  if (newName && newStart && newDue && currentEditIndex !== null) {
    tasks[currentEditIndex] = {
      text: newName,
      start: newStart,
      due: newDue
    };
    closeModal();
    saveAndRender();
  }
});

// Yadda saxla və siyahını yenilə
function saveAndRender() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  showTasks();
}

// İlk yükləmədə siyahı göstər
showTasks();
