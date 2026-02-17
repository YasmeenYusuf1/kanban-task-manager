const taskTitle = document.getElementById("taskTitle") as HTMLInputElement;
const priority = document.getElementById("priority") as HTMLSelectElement;
const date = document.getElementById("date") as HTMLInputElement;
const desc = document.getElementById("desc") as HTMLTextAreaElement;
const taskColumn = document.getElementById("taskColumn") as HTMLElement;
const addBtn = document.getElementById("addBtn") as HTMLButtonElement;
const updateBtn = document.getElementById("updateBtn") as HTMLButtonElement;
declare const bootstrap: any;

interface Task {
  tId: number;
  tTitle: string;
  tPriority: string;
  tDesc: string;
  tDate: string;
  tStatus: string;
}

let taskList: Task[] = [];

const storedData = localStorage.getItem("taskList");
if (storedData) {
  taskList = JSON.parse(storedData) as Task[];
  display();
}

function addTask(): void {
  if (!validateTaskTitle() || !validateDate()) {
    return;
  }

  const taskObj: Task = {
    tId: Date.now(),
    tTitle: taskTitle.value.trim(),
    tPriority: priority.value,
    tDesc: desc.value,
    tDate: date.value,
    tStatus: "todo",
  };

  taskList.push(taskObj);
  localStorage.setItem("taskList", JSON.stringify(taskList));

  display();
  clear();

  const modal = document.getElementById("exampleModal");
  if (modal) {
    const bootstrapModal = bootstrap.Modal.getInstance(modal);
    if (bootstrapModal) bootstrapModal.hide();
  }
}

function clear(): void {
  taskTitle.value = "";
  desc.value = "";
  date.value = "";
  priority.value = "";

  const titleError = document.getElementById("titleError");
  const dateError = document.getElementById("dateError");
  if (titleError) titleError.classList.add("d-none");
  if (dateError) dateError.classList.add("d-none");
}

function updateCounters(): void {
  const todoCount = taskList.filter((task) => task.tStatus === "todo").length;
  const inProgressCount = taskList.filter(
    (task) => task.tStatus === "inprogress"
  ).length;
  const completedCount = taskList.filter(
    (task) => task.tStatus === "completed"
  ).length;

  const todoColumn = document.querySelector("#taskColumn");
  const todoCounter = todoColumn?.previousElementSibling?.querySelector(
    ".counter"
  ) as HTMLElement | null;
  if (todoCounter) {
    todoCounter.textContent = `${todoCount} Task${todoCount !== 1 ? "s" : ""}`;
  }

  const inProgressColumn = document.querySelector("#inProgressColumn");
  const inProgressCounter =
    inProgressColumn?.previousElementSibling?.querySelector(
      ".counter"
    ) as HTMLElement | null;
  if (inProgressCounter) {
    inProgressCounter.textContent = `${inProgressCount} Task${
      inProgressCount !== 1 ? "s" : ""
    }`;
  }

  const completedColumn = document.querySelector("#completedColumn");
  const completedCounter =
    completedColumn?.previousElementSibling?.querySelector(
      ".counter"
    ) as HTMLElement | null;
  if (completedCounter) {
    completedCounter.textContent = `${completedCount} Task${
      completedCount !== 1 ? "s" : ""
    }`;
  }
}

function getTimeAgo(taskId: number): string {
  const now = Date.now();
  const diff = now - taskId;

  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);

  if (years > 0) return `${years} year${years > 1 ? "s" : ""} ago`;
  if (months > 0) return `${months} month${months > 1 ? "s" : ""} ago`;
  if (days > 0) return `${days} day${days > 1 ? "s" : ""} ago`;
  if (hours > 0) return `${hours} hour${hours > 1 ? "s" : ""} ago`;
  if (minutes > 0) return `${minutes} minute${minutes > 1 ? "s" : ""} ago`;
  return "just now";
}
function display(list: Task[] = taskList): void {
  const todoTasks = list.filter((task) => task.tStatus === "todo");
  const inProgressTasks = list.filter((task) => task.tStatus === "inprogress");
  const completedTasks = list.filter((task) => task.tStatus === "completed");

  displayColumn("taskColumn", todoTasks, "todo");
  displayColumn("inProgressColumn", inProgressTasks, "inprogress");
  displayColumn("completedColumn", completedTasks, "completed");

  updateCounters();
}

function displayColumn(columnId: string, tasks: Task[], status: string): void {
  const column = document.getElementById(columnId);
  if (!column) return;

  let box = "";

  if (tasks.length === 0) {
    box = `
            <div class="tasks d-flex flex-column justify-content-center align-items-center mt-5">
                <i class="fa-solid far fas fa-folder-open"></i>
                <h5 class="mt-3">No tasks yet</h5>
                <h5>Click + to add one</h5>
            </div>
        `;
  } else {
    for (let i = 0; i < tasks.length; i++) {
      let priorityClass = "";
      if (tasks[i]?.tPriority.toLowerCase() === "high") {
        priorityClass = "priority-high";
      } else if (tasks[i]?.tPriority.toLowerCase() === "medium") {
        priorityClass = "priority-medium";
      } else {
        priorityClass = "priority-low";
      }

      const taskIndex = taskList.findIndex((t) => t.tId === tasks[i]?.tId);

      let taskNumber = 0;
      for (let j = 0; j < taskList.length; j++) {
        if (taskList[j]?.tId === tasks[i]?.tId) {
          taskNumber = j + 1;
          break;
        }
      }

      box += `
                <div class="row w-100 mt-3">
                    <div class="col-md-11 border border-2 rounded-4 taskCard">
                        <div class="d-flex justify-content-between align-items-center">
                            <div class="d-flex tas">
                                <i class="fa-solid fas fa-circle me-2"></i>
                                <h6>#${taskNumber}</h6>
                            </div>
                            <div>
                                <i onclick="editForUpdate(${taskIndex})" class="updateBtn fa-solid fas fa-pencil-alt me-3" style="cursor: pointer;"></i>
                                <i onclick="deleteFun(${
                                  tasks[i]?.tId
                                })" class="deleteBtn fa-solid fa-trash" style="cursor: pointer;"></i>
                            </div>
                        </div>
                        <div class="taskT mt-3">${tasks[i]?.tTitle}</div>
                        <div class="taskD mt-2">${tasks[i]?.tDesc}</div>
                        <div>
                            <div class="taskP ${priorityClass} rounded-3 mt-3 d-flex justify-content-end align-items-center">
                                <i class="fa-solid fas fa-circle me-3 circle2"></i>
                                <span class="pr">${tasks[i]?.tPriority}</span>
                            </div>
                        </div>
                        <div class="d-flex justify-content-start align-items-center mt-3">
                            <div class="d-flex me-3">
                                <i class="fa-solid fa-calendar me-2 cal2"></i>
                                <h6 class="dat">${tasks[i]?.tDate}</h6>
                            </div>
                            <div class="d-flex">
                                <i class="fa-solid far fa-clock me-2"></i>
                                <h6 class="time">${getTimeAgo(
                                  tasks[i]?.tId || 0
                                )}</h6>
                            </div>
                        </div>
                        <div class="startcomplete mt-3">
                            ${
                              status === "todo"
                                ? `
                                <button onclick="startTask(${tasks[i]?.tId})" class="btn startBtn">
                                    <i class="fa-solid fas fa-play"></i>
                                    start
                                </button>
                                <button onclick="completeTask(${tasks[i]?.tId})" class="btn completeBtn">
                                    <i class="fa-solid fas fa-check"></i>
                                    complete
                                </button>
                            `
                                : ""
                            }
                            ${
                              status === "inprogress"
                                ? `
                                <button onclick="backToTodo(${tasks[i]?.tId})" class="btn startBtn">
                                    <i class="fa-solid fas fa-arrow-left"></i>
                                    todo
                                </button>
                                <button onclick="completeTask(${tasks[i]?.tId})" class="btn completeBtn">
                                    <i class="fa-solid fas fa-check"></i>
                                    complete
                                </button>
                            `
                                : ""
                            }
                            ${
                              status === "completed"
                                ? `
                                <button onclick="backToTodo(${tasks[i]?.tId})" class="btn startBtn">
                                    <i class="fa-solid fas fa-arrow-left"></i>
                                    todo
                                </button>
                                <button onclick="backToProgress(${tasks[i]?.tId})" class="btn completeBtn" style="background-color: #fef3c6; color: #d97706;">
                                    <i class="fa-solid fas fa-spinner" style="color: #d97706;"></i>
                                    progress
                                </button>
                            `
                                : ""
                            }
                        </div>
                    </div>
                </div>
            `;
    }
  }

  column.innerHTML = box;
}
function backToTodo(id: number): void {
  const task = taskList.find((task: Task) => task.tId === id);
  if (task) {
    task.tStatus = "todo";
    handleData();
  }
}

function handleData(): void {
  localStorage.setItem("taskList", JSON.stringify(taskList));
  display();
}

function deleteFun(id: number): void {
  const index = taskList.findIndex((task: Task) => task.tId === id);
  if (index !== -1) {
    taskList.splice(index, 1);
    handleData();
  }
}

let globalIndex: number | undefined;

function editForUpdate(index: number): void {
  const task = taskList[index];
  if (task) {
    globalIndex = index;
    taskTitle.value = task.tTitle;
    priority.value = task.tPriority;
    date.value = task.tDate;
    desc.value = task.tDesc;

    if (addBtn) addBtn.classList.add("d-none");
    if (updateBtn) updateBtn.classList.remove("d-none");

    const modalTitle = document.getElementById("exampleModalLabel");
    if (modalTitle) modalTitle.textContent = "Edit Task";

    const modal = document.getElementById("exampleModal");
    if (modal) {
      const bootstrapModal = new bootstrap.Modal(modal);
      bootstrapModal.show();
    }
  }
}
function updateFun(): void {
  if (!validateTaskTitle() || !validateDate()) {
    return;
  }

  if (globalIndex !== undefined) {
    const task = taskList[globalIndex];
    if (task) {
      task.tTitle = taskTitle.value;
      task.tPriority = priority.value;
      task.tDate = date.value;
      task.tDesc = desc.value;

      handleData();

      if (addBtn) {
        addBtn.classList.remove("d-none");
      }
      if (updateBtn) updateBtn.classList.add("d-none");

      const modalTitle = document.getElementById("exampleModalLabel");
      if (modalTitle) modalTitle.textContent = "Create New Task";

      const modal = document.getElementById("exampleModal");
      if (modal) {
        const bootstrapModal = bootstrap.Modal.getInstance(modal);
        if (bootstrapModal) bootstrapModal.hide();
      }

      clear();
      globalIndex = undefined;
    }
  }
}

function resetForAdd(): void {
  clear();
  globalIndex = undefined;

  if (addBtn) addBtn.classList.remove("d-none");
  if (updateBtn) updateBtn.classList.add("d-none");

  const modalTitle = document.getElementById("exampleModalLabel");
  if (modalTitle) modalTitle.textContent = "Create New Task";
}

function startTask(id: number): void {
  const task = taskList.find((task: Task) => task.tId === id);
  if (task) {
    task.tStatus = "inprogress";
    handleData();
  }
}

function completeTask(id: number): void {
  const task = taskList.find((task: Task) => task.tId === id);
  if (task) {
    task.tStatus = "completed";
    handleData();
  }
}

function backToProgress(id: number): void {
  const task = taskList.find((task: Task) => task.tId === id);
  if (task) {
    task.tStatus = "inprogress";
    handleData();
  }
}
function validateTaskTitle(): boolean {
  const titleValue = taskTitle.value.trim();
  const titleError = document.getElementById("titleError");

  if (titleValue === "") {
    if (titleError) {
      titleError.classList.remove("d-none");
    }
    taskTitle.focus();
    return false;
  }

  if (titleError) {
    titleError.classList.add("d-none");
  }
  return true;
}

function validateDate(): boolean {
  const selectedDate = new Date(date.value);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const dateError = document.getElementById("dateError");

  if (date.value === "") {
    if (dateError) {
      dateError.textContent = "Please select a due date!";
      dateError.classList.remove("d-none");
    }
    date.focus();
    return false;
  }

  if (selectedDate < today) {
    if (dateError) {
      dateError.textContent = "Please select a future date!";
      dateError.classList.remove("d-none");
    }
    date.focus();
    return false;
  }

  if (dateError) {
    dateError.classList.add("d-none");
  }
  return true;
}
