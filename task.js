Task 2
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Simple To-Do List</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background-color: #f4f4f4;
      display: flex;
      justify-content: center;
      padding: 50px;
    }

    .container {
      background-color: #fff;
      padding: 20px 30px;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.2);
      width: 100%;
      max-width: 400px;
    }

    h2 {
      text-align: center;
    }

    input[type="text"] {
      width: 70%;
      padding: 10px;
      border: 1px solid #ccc;
      border-radius: 4px;
      margin-right: 10px;
    }

    button {
      padding: 10px 15px;
      border: none;
      border-radius: 4px;
      background-color: #28a745;
      color: #fff;
      cursor: pointer;
    }

    button:hover {
      background-color: #218838;
    }

    ul {
      list-style: none;
      padding: 0;
      margin-top: 20px;
    }

    li {
      padding: 10px;
      margin-bottom: 10px;
      background-color: #f8f9fa;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-radius: 4px;
    }

    li.completed {
      text-decoration: line-through;
      color: #6c757d;
    }

    .remove-btn {
      background-color: #dc3545;
      padding: 5px 10px;
      border-radius: 4px;
    }

    .remove-btn:hover {
      background-color: #c82333;
    }
  </style>
</head>
<body>
  <div class="container">
    <h2>To-Do List</h2>
    <div>
      <input type="text" id="taskInput" placeholder="Enter a task">
      <button id="addBtn">Add</button>
    </div>
    <ul id="taskList"></ul>
  </div>

  <script>
    const addBtn = document.getElementById('addBtn');
    const taskInput = document.getElementById('taskInput');
    const taskList = document.getElementById('taskList');

    // Add new task
    addBtn.addEventListener('click', () => {
      const taskText = taskInput.value.trim();
      if (taskText === '') return; // Do not add empty tasks

      const li = document.createElement('li');
      li.textContent = taskText;

      // Toggle completed state on click
      li.addEventListener('click', () => {
        li.classList.toggle('completed');
      });

      // Create remove button
      const removeBtn = document.createElement('button');
      removeBtn.textContent = 'Remove';
      removeBtn.classList.add('remove-btn');
      removeBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent marking complete
        taskList.removeChild(li);
      });

      li.appendChild(removeBtn);
      taskList.appendChild(li);

      taskInput.value = '';
      taskInput.focus();
    });

    // Optional: Add task on Enter key
    taskInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        addBtn.click();
      }
    });
  </script>
</body>
</html>