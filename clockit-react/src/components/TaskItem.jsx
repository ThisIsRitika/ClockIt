function TaskItem({task, onDelete, onComplete}) {

    return (
        <div className="task-box">
            <span className="task-span">
                <span className={task.completed ? "name-span done" : "name-span"}>{task.name}</span>
                <span className={`cat-span ${task.category}`}>{task.category}</span>
                <span className="xp-span">+{task.xp} xp</span>
            </span>
            <div className="btnDiv">
                <button className="editBtn taskBtn">Edit</button>
                <button className="completeBtn taskBtn" onClick={()=>onComplete(task)}>Complete</button>
                <button className="deleteBtn taskBtn" onClick={()=>onDelete(task.id)}>Delete</button>
            </div>
            
        </div>
    )
}

export default TaskItem