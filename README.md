# TaskFlow — Interactive To-Do List

A responsive to-do app built with semantic HTML5, CSS3 and vanilla JavaScript.

## Features
- Add tasks using the Add button or Enter key
- Mark tasks complete and undo completion
- Delete individual tasks
- Filter by All, Active and Done
- Clear all completed tasks
- Remaining-task counter and completion progress
- Persistent storage using browser `localStorage`
- Handles invalid/corrupted stored JSON safely
- Uses `textContent` to display user-entered task text safely

## Run locally
1. Open this folder in VS Code.
2. Install the Live Server extension (optional).
3. Open `index.html` with Live Server, or open it directly in a browser.

## Data storage
Tasks are kept in one JavaScript array named `tasks`. `saveTasks()` converts the array to JSON using `JSON.stringify()` and stores it in `localStorage`. `loadTasks()` reads the saved string, parses it with `JSON.parse()` inside `try/catch`, and returns an empty array if the stored data is missing or invalid. The app calls `render()` to rebuild the task list from the array.

## Test checklist
- Add a task; try adding empty text.
- Mark a task complete and undo it.
- Delete a task.
- Switch between All, Active and Done.
- Clear completed tasks.
- Reload the page and confirm tasks remain.
- Test at 360px, 768px and 1280px widths.
- In DevTools > Application > Local Storage, inspect `taskflow_tasks_v1`.
