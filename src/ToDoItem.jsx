import React from "react";
function ToDoItem({ task, index, completed, timestamp, onDelete, onMoveUp, onMoveDown, onToggleComplete }) {
    return (
        <li className="todo-item">
            <input
                type="checkbox"
                checked={completed}
                onChange={() => onToggleComplete(index)}
            />
            <span className={completed ? "text completed-task" : "text"}>
                {task}
            </span>
            <span className="task-timestamp">
                Создано: {timestamp}
            </span>
            <button
                onClick={() => onDelete(index)}
                className="delete-task-button">
                Удалить
            </button>
            {!completed && (
                <>
                    <button
                        onClick={() => onMoveUp(index)}
                        className="move-task-button">
                        ^
                    </button>
                    <button
                        onClick={() => onMoveDown(index)}
                        className="move-task-button">
                        v
                    </button>
                </>
            )}
        </li>
    );
}

export default ToDoItem;
