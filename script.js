document.addEventListener('DOMContentLoaded', () => {
    // 1. Get DOM elements
    const taskForm = document.getElementById('task-form');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');

    // 2. Fixed Initial Tasks
    const initialTasks = [
        { text: "Learn HTML, CSS and Bootstrap.", completed: true }, // Example: one task is already done
        { text: "Learn JavaScript functions.", completed: false },
        { text: "Make sure the app is fully responsive on mobile screens.", completed: false }
    ];

    /**
     * Creates and appends a new task list item to the DOM.
     * @param {string} text - The content of the new task.
     * @param {boolean} [isCompleted=false] - Optional parameter to mark the task as done initially.
     */
    function addTask(text, isCompleted = false) {
        // Stop if the text is empty
        if (text.trim() === '') return;

        // 1. Create the list item (li)
        const listItem = document.createElement('li');
        listItem.className = 'list-group-item d-flex justify-content-between align-items-center mb-2 p-3 border rounded shadow-sm';
        
        // 2. Task Content Container (Left side: Checkbox and Text)
        const contentContainer = document.createElement('div');
        contentContainer.className = 'd-flex align-items-center flex-grow-1';
        
        // 3. Checkbox Input
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'form-check-input me-3 fs-5';
        checkbox.checked = isCompleted; 
        checkbox.addEventListener('change', toggleComplete);

        // 4. Task Text Span
        const taskLabel = document.createElement('span');
        taskLabel.className = 'task-text fs-5'; 
        taskLabel.textContent = text;
        
        // Apply completion style if task is initially marked as done
        if (isCompleted) {
            taskLabel.classList.add('completed'); 
        }

        contentContainer.appendChild(checkbox);
        contentContainer.appendChild(taskLabel);

        // 5. Action Buttons Container (Right side)
        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'btn-group';
        
        // 6. Edit Button
        const editBtn = document.createElement('button');
        editBtn.className = 'btn btn-sm btn-outline-info me-2';
        editBtn.textContent = 'Edit';
        editBtn.addEventListener('click', editTask);
        
        // 7. Delete Button
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'btn btn-sm btn-outline-danger';
        deleteBtn.textContent = 'Delete';
        deleteBtn.addEventListener('click', deleteTask);

        actionsDiv.appendChild(editBtn);
        actionsDiv.appendChild(deleteBtn);

        // 8. Assemble and Append
        listItem.appendChild(contentContainer);
        listItem.appendChild(actionsDiv);
        taskList.appendChild(listItem);
    }
    
    /**
     * Toggles the completion state (strikethrough) of a task's text based on the checkbox.
     */
    function toggleComplete(e) {
        const checkbox = e.target;
        const taskText = checkbox.nextElementSibling; 
        taskText.classList.toggle('completed');
    }

    /**
     * Removes the task item from the DOM.
     */
    function deleteTask(e) {
        const listItem = e.target.closest('li'); 
        if (listItem) {
            listItem.remove();
        }
    }

    /**
     * Handles the logic for editing a task, swapping the span with an input field.
     */
    function editTask(e) {
        const editBtn = e.target;
        const listItem = editBtn.closest('li');
        const contentContainer = listItem.querySelector('.d-flex.align-items-center');
        
        let taskElement = contentContainer.querySelector('.task-text, .form-control'); 
        
        if (editBtn.textContent === 'Edit') {
            // --- Switch to Edit Mode (SPAN -> INPUT) ---
            
            const currentText = taskElement.textContent || taskElement.value;
            const editInput = document.createElement('input');
            
            editInput.type = 'text';
            editInput.className = 'form-control form-control-sm me-3 fs-5';
            editInput.value = currentText;
            
            // Store completion state before swapping
            editInput.classList.add(taskElement.classList.contains('completed') ? 'completed' : 'not-completed');

            taskElement.replaceWith(editInput);
            editBtn.textContent = 'Save';
            editInput.focus();
            
        } else {
            // --- Switch to Save Mode (INPUT -> SPAN) ---
            
            const newText = taskElement.value.trim();
            if (newText === '') {
                alert("Task description cannot be empty!");
                return; 
            }
            
            const newTaskLabel = document.createElement('span');
            newTaskLabel.className = 'task-text fs-5';
            newTaskLabel.textContent = newText;

            // Preserve the 'completed' state after saving
            if (taskElement.classList.contains('completed')) {
                 newTaskLabel.classList.add('completed');
            }

            taskElement.replaceWith(newTaskLabel);
            editBtn.textContent = 'Edit';
        }
    }
    
    // --- Event Listeners and Initialization ---

    // A. Handle Form Submission (Adding new task)
    taskForm.addEventListener('submit', function(e) {
        e.preventDefault(); 
        const taskText = taskInput.value.trim();
        
        if (taskText !== '') {
            addTask(taskText); 
            taskInput.value = ''; // Clear the input field
            taskInput.focus();
        }
    });
    
    // B. Load Fixed Initial Tasks (Runs once on page load)
    initialTasks.forEach(task => {
        addTask(task.text, task.completed);
    });
});
