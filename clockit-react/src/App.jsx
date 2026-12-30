import TaskItem from "./components/TaskItem"
import TaskForm from "./components/TaskForm"
import { useState, useEffect } from "react"
import { deleteTask } from "./utils"
import { completeTask } from "./utils"
import { addTask, checkTodayCount, giveDailyBonus, Daily_BONUS } from "./utils"
import XpBar from "./components/XpBar"
import StreakBadge from "./components/StreakBadge"
import Filters from "./components/Filters"
import Toast from "./components/Toast"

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
  const [tasks, setTasks] = useState(()=>{
    const saved=JSON.parse(localStorage.getItem("tasks"))
    return saved === null ? initialTasks : saved
  })
  const [user, setUser] = useState(()=>{
    const saved=JSON.parse(localStorage.getItem("user"))
    if(saved===null) return User
    if(saved.lastCompletedDate!=null){
      saved.lastCompletedDate=new Date(saved.lastCompletedDate)
    }

    checkTodayCount(saved)

    return saved
  })

  //state for filters
  const [filter, setFilter]=useState('all-filter')
  let visibleTask=tasks
  if(filter==="active-filter"){
    visibleTask=tasks.filter(task=>task.completed==false)
  }else if(filter==="done-filter"){
    visibleTask=tasks.filter(task=>task.completed==true)
  }else{
    visibleTask=tasks
  }

  //toast message states
  const [showToast, setShowToast]=useState(false)
  const [toastQueue, setToastQueue]=useState([])

  function handleToast(message){
    setToastQueue(prevQueue=>[...prevQueue,message])
    setShowToast(true)
  }

  //useEffect
  useEffect(()=>{
    localStorage.setItem("tasks",JSON.stringify(tasks))
    localStorage.setItem("user",JSON.stringify(user))
  },[tasks,user])

  //streak useEffect
  useEffect(()=>{
    if(user.lastCompletedDate==null){
        return
    }

    const today=new Date()
    const yesterday=new Date(today)
    yesterday.setDate(today.getDate()-1)

    if(user.lastCompletedDate.toDateString()==yesterday.toDateString()){
        handleToast("Complete a task to maintain streak!")
    }

    if(user.lastCompletedDate.toDateString()!=yesterday.toDateString() && user.lastCompletedDate.toDateString()!=today.toDateString()){
        setUser(prevUser=>({
          ...prevUser,
          streak: 0
        }))
    }
  },[user.lastCompletedDate])

  //Delete function handler 
  function handleDelete(id){
    setTasks(deleteTask(tasks, id))
  }

  //complete handler
  function handleComplete(task){
    const oldLevel=user.level
    const newTask={...task}
    const newUser={...user}
    completeTask(newTask, newUser)
    setTasks(tasks.map(t => t.id === newTask.id ? newTask : t))
    setUser(newUser)

    const gotBonus=giveDailyBonus(newUser)
    let message=""
    if(gotBonus) message+=`Daily goal reached! +${Daily_BONUS} XP... `
    if(oldLevel<newUser.level) message+=`Yay!! You reached level ${newUser.level}`
    if(message) handleToast(message.trim())
  }
  
  //add task handler
  function handleAdd(name,category){
    setTasks(addTask(tasks,name,category))
  }

  return <>
    <Toast messages={toastQueue} show={showToast} setShowToast={setShowToast} setToastQueue={setToastQueue}/>
    <h1>ClockIt</h1>
    <TaskForm onAdd={handleAdd}/>
    <p>XP: {user.totalXp} | Level: {user.level} | Today Count: {user.todayCount}</p>
    <StreakBadge streak={user.streak}/>
    <XpBar totalXp={user.totalXp} />
    <Filters filter={filter} setFilter={setFilter}/>
    <div id="task-list">
      {visibleTask.map((task)=>(
        <TaskItem key={task.id} task={task} onDelete={handleDelete} onComplete={handleComplete} />
      ))}
    </div>
  </>
}

export default App