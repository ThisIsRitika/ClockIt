function TaskItem({task}) {
    return (
        <div className="task-box">
            <span className="task-span">
                <span className="name-span">{task.name}</span>
                <span className={`cat-span ${task.category}`}>{task.category}</span>
                <span className="xp-span">+{task.xp} xp</span>
            </span>
            <div className="btnDiv">
                <button className="editBtn taskBtn">Edit</button>
                <button className="completeBtn taskBtn">Complete</button>
                <button className="deleteBtn taskBtn">Delete</button>
            </div>
            
        </div>
    )
}

export default TaskItem