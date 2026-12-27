import TaskItem from "./components/TaskItem"
import TaskForm from "./components/TaskForm"
import { useState } from "react"
import { deleteTask } from "./utils"
import { completeTask } from "./utils"
import { addTask } from "./utils"
import XpBar from "./components/XpBar"
import StreakBadge from "./components/StreakBadge"

const initialTasks=[
  {id:1, name:"Task1", xp:20, completed: false, category: "medium"},
  {id:2, name:"Task2", xp:10, completed: false, category: "medium"},
  {id:3, name:"Task3", xp:30, completed: false, category: "medium"},
]

const yesterday = new Date()
yesterday.setDate(yesterday.getDate() - 1)

const User={
  totalXp: 90,
  level: 0,
  lastCompletedDate: yesterday,
  lastBonusDate: null,
  todayCount: 0,
  countDate: new Date().toDateString(),
  streak: 2,
}
function App() {
  const [tasks, setTasks] = useState(initialTasks)
  const [user, setUser] = useState(User)
  //const completedCount=(tasks.filter(t=>t.completed==true)).length
  //Delete function handler
  function handleDelete(id){
    setTasks(deleteTask(tasks, id))
  }

  //complete handler
  function handleComplete(task){
    const newTask={...task}
    const newUser={...user}
    completeTask(newTask, newUser)
    setTasks(tasks.map(t => t.id === newTask.id ? newTask : t))
    setUser(newUser)
  }

  //add task handler
  function handleAdd(name,category){
    setTasks(addTask(tasks,name,category))
  }

  return <>
    <h1>ClockIt</h1>
    <TaskForm onAdd={handleAdd}/>
    <p>XP: {user.totalXp} | Level: {user.level} | Today Count: {user.todayCount}</p>
    <StreakBadge streak={user.streak}/>
    <XpBar totalXp={user.totalXp} />
    <div id="task-list">
      {tasks.map((task)=>(
        <TaskItem key={task.id} task={task} onDelete={handleDelete} onComplete={handleComplete} />
      ))}
    </div>
  </>
}

export default App