// script.js

// 1. Select the elements we need
const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// 2. Function to add a task
function addTask() {
    const taskText = input.value;

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create the 'li' element
    const li = document.createElement('li');
    li.innerHTML = `
        <span>${taskText}</span>
        <button class="delete-btn">Delete</button>
    `;

    // Add delete functionality to the new button
    li.querySelector('.delete-btn').addEventListener('click', function() {
        li.remove();
    });

    // Add the list item to the <ul>
    todoList.appendChild(li);

    // Clear the input
    input.value = "";
}

// 3. Link the function to the button click
addBtn.addEventListener('click', addTask);