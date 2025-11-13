document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const addTaskButton = document.getElementById('addTaskButton');
    const taskList = document.getElementById('taskList');

    // Function to save tasks to Local Storage
    function saveTasks() {
        const tasks = [];
        taskList.querySelectorAll('li').forEach(listItem => {
            tasks.push({
                text: listItem.querySelector('span').textContent,
                completed: listItem.classList.contains('completed')
            });
        });
        localStorage.setItem('todoTasks', JSON.stringify(tasks));
    }

    // Function to create a task element and add it to the DOM
    function createTaskElement(taskObj) {
        const listItem = document.createElement('li');

        const taskSpan = document.createElement('span');
        taskSpan.textContent = taskObj.text;

        const deleteButton = document.createElement('button');
        deleteButton.textContent = "Delete";
        deleteButton.classList.add('delete-btn');

        taskSpan.addEventListener('click', () => {
            listItem.classList.toggle('completed');
            saveTasks();
        });

        deleteButton.addEventListener('click', () => {
            taskList.removeChild(listItem);
            saveTasks();
        });

        listItem.appendChild(taskSpan);
        listItem.appendChild(deleteButton);

        if (taskObj.completed) {
            listItem.classList.add('completed');
        }

        taskList.appendChild(listItem);
    }

    // Function to add a new task from the input field
    function addTask() {
        const taskText = taskInput.value.trim();

        if (taskText === "") {
            alert("Please enter a task!");
            return;
        }
        const newTask = {
            text: taskText,
            completed: false 
        };

        createTaskElement(newTask); 
        saveTasks();
        taskInput.value = '';
    }

    // Function to load tasks from Local Storage when the page loads
    function loadTasks() {
        const storedTasks = localStorage.getItem('todoTasks');
        if (storedTasks) {
            const tasks = JSON.parse(storedTasks);
            tasks.forEach(task => {
                createTaskElement(task);
            });
            console.log('Tasks loaded:', tasks);
        }
    }

    addTaskButton.addEventListener('click', addTask);

    taskInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            addTask();
        }
    });

    loadTasks(); // Load tasks when the page first loads
});