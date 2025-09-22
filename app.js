// 1. Import Dependencies
const express = require('express');
const path = require('path');

// 2. Initialize Express App
const app = express();
const PORT = process.env.PORT || 3000;

// 3. Set up Middleware
// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));
// Parse URL-encoded bodies (as sent by HTML forms)
app.use(express.urlencoded({ extended: true }));
// Parse JSON bodies (as sent by API clients)
app.use(express.json());

// Set EJS as the view engine
app.set('view engine', 'ejs');
// Set the directory for view templates
app.set('views', path.join(__dirname, 'views'));

// 4. In-Memory Data Store (for simplicity)
// In a real application, you would use a database like MongoDB or PostgreSQL.
let todos = [
    { id: 1, task: 'Learn Express.js', completed: false },
    { id: 2, task: 'Build a Todo App', completed: true },
    { id: 3, task: 'Deploy the App', completed: false }
];
let currentId = 4;

// 5. Define Routes

// GET / - Render the main page with the list of todos
app.get('/', (req, res) => {
    res.render('index', { 
        title: 'My Todo List',
        todos: todos 
    });
});

// POST /add - Add a new todo item
app.post('/add', (req, res) => {
    const { task } = req.body;
    if (task && task.trim() !== '') {
        const newTodo = {
            id: currentId++,
            task: task.trim(),
            completed: false
        };
        todos.push(newTodo);
    }
    // Redirect back to the homepage to see the updated list
    res.redirect('/');
});

// POST /update/:id - Toggle the completed status of a todo
app.post('/update/:id', (req, res) => {
    const { id } = req.params;
    const todo = todos.find(t => t.id == id);
    if (todo) {
        todo.completed = !todo.completed;
    }
    res.redirect('/');
});

// POST /delete/:id - Delete a todo item
app.post('/delete/:id', (req, res) => {
    const { id } = req.params;
    // Filter out the todo with the matching id
    todos = todos.filter(t => t.id != id);
    res.redirect('/');
});

// 6. Start the Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
