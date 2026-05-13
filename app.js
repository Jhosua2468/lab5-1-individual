const express = require('express');
const app = express();
app.use(express.json());

let tasks = [
  { id: 1, title: 'Estudiar para el examen', completed: false },
];

// ENDPOINT DE SALUD (VITAL PARA EL DESPLIEGUE)
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', version: '2.0.0' });
});

app.get('/tasks', (req, res) => res.status(200).json(tasks));

app.post('/tasks', (req, res) => {
  const newTask = { id: tasks.length + 1, ...req.body };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

app.delete('/tasks/:id', (req, res) => {
  tasks = tasks.filter(t => t.id !== parseInt(req.params.id));
  res.status(204).send();
});

module.exports = app;
