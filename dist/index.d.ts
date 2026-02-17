declare const taskTitle: HTMLInputElement;
declare const priority: HTMLSelectElement;
declare const date: HTMLInputElement;
declare const desc: HTMLTextAreaElement;
declare const taskColumn: HTMLElement;
declare const addBtn: HTMLButtonElement;
declare const updateBtn: HTMLButtonElement;
declare const bootstrap: any;
interface Task {
    tId: number;
    tTitle: string;
    tPriority: string;
    tDesc: string;
    tDate: string;
    tStatus: string;
}
declare let taskList: Task[];
declare const storedData: string | null;
declare function addTask(): void;
declare function clear(): void;
declare function updateCounters(): void;
declare function getTimeAgo(taskId: number): string;
declare function display(list?: Task[]): void;
declare function displayColumn(columnId: string, tasks: Task[], status: string): void;
declare function backToTodo(id: number): void;
declare function handleData(): void;
declare function deleteFun(id: number): void;
declare let globalIndex: number | undefined;
declare function editForUpdate(index: number): void;
declare function updateFun(): void;
declare function resetForAdd(): void;
declare function startTask(id: number): void;
declare function completeTask(id: number): void;
declare function backToProgress(id: number): void;
declare function validateTaskTitle(): boolean;
declare function validateDate(): boolean;
//# sourceMappingURL=index.d.ts.map