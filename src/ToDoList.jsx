import ToDoItem from "./ToDoItem";
import React, { useState, useEffect } from "react";

const STORAGE_KEY = "tasks";

function ToDoList() {
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            const parsedTasks = JSON.parse(saved);
            return parsedTasks.map(task => ({
                ...task,
                id: task.id || Date.now() + Math.random(),
                timestamp: task.timestamp || new Date().toLocaleString()
            }));
        }

        return [
            { id: Date.now() + 1, text: "Позавтракать", completed: false, timestamp: new Date().toLocaleString() },
            { id: Date.now() + 2, text: "Принять душ", completed: false, timestamp: new Date().toLocaleString() },
            { id: Date.now() + 3, text: "Прогулка с собакой", completed: false, timestamp: new Date().toLocaleString() }
        ];
    });

    const [newTask, setNewTask] = useState("");

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }, [tasks]);

    function handleInputChange(event) {
        setNewTask(event.target.value);
    }

    function addTask() {
        if (newTask.trim() !== "") {
            setTasks(t => [...t, {
                id: Date.now(),
                text: newTask,
                completed: false,
                timestamp: new Date().toLocaleString()
            }]);
            setNewTask('');
        }
    }

    function deleteAll() {
        setTasks([]);
    }

    function deleteTask(index) {
        const updatedTasks = tasks.filter((_, i) => i !== index);
        setTasks(updatedTasks);
    }

    function moveTaskUp(index) {
        if (index > 0) {
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index - 1]] =
                [updatedTasks[index - 1], updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }

    function moveTaskDown(index) {
        if (index < tasks.length - 1) {
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index + 1]] =
                [updatedTasks[index + 1], updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }

    function toggleComplete(index) {
        setTasks(prevTasks =>
            prevTasks.map((task, i) =>
                i === index ? { ...task, completed: !task.completed } : task
            )
        );
    }

    const incompleteTasks = tasks.filter(task => !task.completed);
    const completedTasks = tasks.filter(task => task.completed);

    return (
        <div className="todo-app-container">
            <h1>ToDo Список</h1>

            <div className="input-section">
                <input
                    type="text"
                    placeholder='Введите задачу ...'
                    value={newTask}
                    onChange={handleInputChange}
                />
                <button
                    onClick={addTask}
                    className="add-task-button">
                    Добавить
                </button>
            </div>

            {}
            {incompleteTasks.length > 0 && (
                <>
                    <h2>Текущие задачи</h2>
                    <ol>
                        {incompleteTasks.map((task) => {
                            const globalIndex = tasks.findIndex(t => t.id === task.id);
                            return (
                                <ToDoItem
                                    key={task.id}
                                    task={task.text}
                                    completed={task.completed}
                                    timestamp={task.timestamp}
                                    index={globalIndex}
                                    onDelete={deleteTask}
                                    onMoveUp={moveTaskUp}
                                    onMoveDown={moveTaskDown}
                                    onToggleComplete={toggleComplete}
                                />
                            );
                        })}
                    </ol>
                </>
            )}

            {completedTasks.length > 0 && (
                <>
                    <h2>Выполненные задачи</h2>
                    <ol>
                        {completedTasks.map((task) => {
                            const globalIndex = tasks.findIndex(t => t.id === task.id);
                            return (
                                <ToDoItem
                                    key={task.id}
                                    task={task.text}
                                    completed={task.completed}
                                    timestamp={task.timestamp}
                                    index={globalIndex}
                                    onDelete={deleteTask}
                                    onMoveUp={moveTaskUp}
                                    onMoveDown={moveTaskDown}
                                    onToggleComplete={toggleComplete}
                                />
                            );
                        })}
                    </ol>
                </>
            )}

            <button
                onClick={deleteAll}
                className="clear-all-button">
                Очистить все задачи
            </button>
        </div>
    );
}

export default ToDoList;