"use strict";
const taskTitle = document.getElementById("taskTitle");
const priority = document.getElementById("priority");
const date = document.getElementById("date");
const desc = document.getElementById("desc");
const taskColumn = document.getElementById("taskColumn");
const addBtn = document.getElementById("addBtn");
const updateBtn = document.getElementById("updateBtn");
let taskList = [];
const storedData = localStorage.getItem("taskList");
if (storedData) {
    taskList = JSON.parse(storedData);
    display();
}
function addTask() {
    if (!validateTaskTitle() || !validateDate()) {
        return;
    }
    const taskObj = {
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
        if (bootstrapModal)
            bootstrapModal.hide();
    }
}
function clear() {
    taskTitle.value = "";
    desc.value = "";
    date.value = "";
    priority.value = "";
    const titleError = document.getElementById("titleError");
    const dateError = document.getElementById("dateError");
    if (titleError)
        titleError.classList.add("d-none");
    if (dateError)
        dateError.classList.add("d-none");
}
function updateCounters() {
    var _a, _b, _c;
    const todoCount = taskList.filter((task) => task.tStatus === "todo").length;
    const inProgressCount = taskList.filter((task) => task.tStatus === "inprogress").length;
    const completedCount = taskList.filter((task) => task.tStatus === "completed").length;
    const todoColumn = document.querySelector("#taskColumn");
    const todoCounter = (_a = todoColumn === null || todoColumn === void 0 ? void 0 : todoColumn.previousElementSibling) === null || _a === void 0 ? void 0 : _a.querySelector(".counter");
    if (todoCounter) {
        todoCounter.textContent = `${todoCount} Task${todoCount !== 1 ? "s" : ""}`;
    }
    const inProgressColumn = document.querySelector("#inProgressColumn");
    const inProgressCounter = (_b = inProgressColumn === null || inProgressColumn === void 0 ? void 0 : inProgressColumn.previousElementSibling) === null || _b === void 0 ? void 0 : _b.querySelector(".counter");
    if (inProgressCounter) {
        inProgressCounter.textContent = `${inProgressCount} Task${inProgressCount !== 1 ? "s" : ""}`;
    }
    const completedColumn = document.querySelector("#completedColumn");
    const completedCounter = (_c = completedColumn === null || completedColumn === void 0 ? void 0 : completedColumn.previousElementSibling) === null || _c === void 0 ? void 0 : _c.querySelector(".counter");
    if (completedCounter) {
        completedCounter.textContent = `${completedCount} Task${completedCount !== 1 ? "s" : ""}`;
    }
}
function getTimeAgo(taskId) {
    const now = Date.now();
    const diff = now - taskId;
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const months = Math.floor(days / 30);
    const years = Math.floor(days / 365);
    if (years > 0)
        return `${years} year${years > 1 ? "s" : ""} ago`;
    if (months > 0)
        return `${months} month${months > 1 ? "s" : ""} ago`;
    if (days > 0)
        return `${days} day${days > 1 ? "s" : ""} ago`;
    if (hours > 0)
        return `${hours} hour${hours > 1 ? "s" : ""} ago`;
    if (minutes > 0)
        return `${minutes} minute${minutes > 1 ? "s" : ""} ago`;
    return "just now";
}
function display(list = taskList) {
    const todoTasks = list.filter((task) => task.tStatus === "todo");
    const inProgressTasks = list.filter((task) => task.tStatus === "inprogress");
    const completedTasks = list.filter((task) => task.tStatus === "completed");
    displayColumn("taskColumn", todoTasks, "todo");
    displayColumn("inProgressColumn", inProgressTasks, "inprogress");
    displayColumn("completedColumn", completedTasks, "completed");
    updateCounters();
}
function displayColumn(columnId, tasks, status) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r;
    const column = document.getElementById(columnId);
    if (!column)
        return;
    let box = "";
    if (tasks.length === 0) {
        box = `
            <div class="tasks d-flex flex-column justify-content-center align-items-center mt-5">
                <i class="fa-solid far fas fa-folder-open"></i>
                <h5 class="mt-3">No tasks yet</h5>
                <h5>Click + to add one</h5>
            </div>
        `;
    }
    else {
        for (let i = 0; i < tasks.length; i++) {
            let priorityClass = "";
            if (((_a = tasks[i]) === null || _a === void 0 ? void 0 : _a.tPriority.toLowerCase()) === "high") {
                priorityClass = "priority-high";
            }
            else if (((_b = tasks[i]) === null || _b === void 0 ? void 0 : _b.tPriority.toLowerCase()) === "medium") {
                priorityClass = "priority-medium";
            }
            else {
                priorityClass = "priority-low";
            }
            const taskIndex = taskList.findIndex((t) => { var _a; return t.tId === ((_a = tasks[i]) === null || _a === void 0 ? void 0 : _a.tId); });
            let taskNumber = 0;
            for (let j = 0; j < taskList.length; j++) {
                if (((_c = taskList[j]) === null || _c === void 0 ? void 0 : _c.tId) === ((_d = tasks[i]) === null || _d === void 0 ? void 0 : _d.tId)) {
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
                                <i onclick="deleteFun(${(_e = tasks[i]) === null || _e === void 0 ? void 0 : _e.tId})" class="deleteBtn fa-solid fa-trash" style="cursor: pointer;"></i>
                            </div>
                        </div>
                        <div class="taskT mt-3">${(_f = tasks[i]) === null || _f === void 0 ? void 0 : _f.tTitle}</div>
                        <div class="taskD mt-2">${(_g = tasks[i]) === null || _g === void 0 ? void 0 : _g.tDesc}</div>
                        <div>
                            <div class="taskP ${priorityClass} rounded-3 mt-3 d-flex justify-content-end align-items-center">
                                <i class="fa-solid fas fa-circle me-3 circle2"></i>
                                <span class="pr">${(_h = tasks[i]) === null || _h === void 0 ? void 0 : _h.tPriority}</span>
                            </div>
                        </div>
                        <div class="d-flex justify-content-start align-items-center mt-3">
                            <div class="d-flex me-3">
                                <i class="fa-solid fa-calendar me-2 cal2"></i>
                                <h6 class="dat">${(_j = tasks[i]) === null || _j === void 0 ? void 0 : _j.tDate}</h6>
                            </div>
                            <div class="d-flex">
                                <i class="fa-solid far fa-clock me-2"></i>
                                <h6 class="time">${getTimeAgo(((_k = tasks[i]) === null || _k === void 0 ? void 0 : _k.tId) || 0)}</h6>
                            </div>
                        </div>
                        <div class="startcomplete mt-3">
                            ${status === "todo"
                ? `
                                <button onclick="startTask(${(_l = tasks[i]) === null || _l === void 0 ? void 0 : _l.tId})" class="btn startBtn">
                                    <i class="fa-solid fas fa-play"></i>
                                    start
                                </button>
                                <button onclick="completeTask(${(_m = tasks[i]) === null || _m === void 0 ? void 0 : _m.tId})" class="btn completeBtn">
                                    <i class="fa-solid fas fa-check"></i>
                                    complete
                                </button>
                            `
                : ""}
                            ${status === "inprogress"
                ? `
                                <button onclick="backToTodo(${(_o = tasks[i]) === null || _o === void 0 ? void 0 : _o.tId})" class="btn startBtn">
                                    <i class="fa-solid fas fa-arrow-left"></i>
                                    todo
                                </button>
                                <button onclick="completeTask(${(_p = tasks[i]) === null || _p === void 0 ? void 0 : _p.tId})" class="btn completeBtn">
                                    <i class="fa-solid fas fa-check"></i>
                                    complete
                                </button>
                            `
                : ""}
                            ${status === "completed"
                ? `
                                <button onclick="backToTodo(${(_q = tasks[i]) === null || _q === void 0 ? void 0 : _q.tId})" class="btn startBtn">
                                    <i class="fa-solid fas fa-arrow-left"></i>
                                    todo
                                </button>
                                <button onclick="backToProgress(${(_r = tasks[i]) === null || _r === void 0 ? void 0 : _r.tId})" class="btn completeBtn" style="background-color: #fef3c6; color: #d97706;">
                                    <i class="fa-solid fas fa-spinner" style="color: #d97706;"></i>
                                    progress
                                </button>
                            `
                : ""}
                        </div>
                    </div>
                </div>
            `;
        }
    }
    column.innerHTML = box;
}
function backToTodo(id) {
    const task = taskList.find((task) => task.tId === id);
    if (task) {
        task.tStatus = "todo";
        handleData();
    }
}
function handleData() {
    localStorage.setItem("taskList", JSON.stringify(taskList));
    display();
}
function deleteFun(id) {
    const index = taskList.findIndex((task) => task.tId === id);
    if (index !== -1) {
        taskList.splice(index, 1);
        handleData();
    }
}
let globalIndex;
function editForUpdate(index) {
    const task = taskList[index];
    if (task) {
        globalIndex = index;
        taskTitle.value = task.tTitle;
        priority.value = task.tPriority;
        date.value = task.tDate;
        desc.value = task.tDesc;
        if (addBtn)
            addBtn.classList.add("d-none");
        if (updateBtn)
            updateBtn.classList.remove("d-none");
        const modalTitle = document.getElementById("exampleModalLabel");
        if (modalTitle)
            modalTitle.textContent = "Edit Task";
        const modal = document.getElementById("exampleModal");
        if (modal) {
            const bootstrapModal = new bootstrap.Modal(modal);
            bootstrapModal.show();
        }
    }
}
function updateFun() {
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
            if (updateBtn)
                updateBtn.classList.add("d-none");
            const modalTitle = document.getElementById("exampleModalLabel");
            if (modalTitle)
                modalTitle.textContent = "Create New Task";
            const modal = document.getElementById("exampleModal");
            if (modal) {
                const bootstrapModal = bootstrap.Modal.getInstance(modal);
                if (bootstrapModal)
                    bootstrapModal.hide();
            }
            clear();
            globalIndex = undefined;
        }
    }
}
function resetForAdd() {
    clear();
    globalIndex = undefined;
    if (addBtn)
        addBtn.classList.remove("d-none");
    if (updateBtn)
        updateBtn.classList.add("d-none");
    const modalTitle = document.getElementById("exampleModalLabel");
    if (modalTitle)
        modalTitle.textContent = "Create New Task";
}
function startTask(id) {
    const task = taskList.find((task) => task.tId === id);
    if (task) {
        task.tStatus = "inprogress";
        handleData();
    }
}
function completeTask(id) {
    const task = taskList.find((task) => task.tId === id);
    if (task) {
        task.tStatus = "completed";
        handleData();
    }
}
function backToProgress(id) {
    const task = taskList.find((task) => task.tId === id);
    if (task) {
        task.tStatus = "inprogress";
        handleData();
    }
}
function validateTaskTitle() {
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
function validateDate() {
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
//# sourceMappingURL=index.js.map