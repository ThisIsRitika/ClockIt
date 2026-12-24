function TaskItem({task}) {
    return (
        <div className="task-box">
            <span className="name-span">{task.name}</span>
            <span className="xp-span">{task.xp}</span>
            <span className="cat-span">{task.category}</span>
        </div>
    )
}

export default TaskItem