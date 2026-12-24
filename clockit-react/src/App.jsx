import TaskItem from "./components/TaskItem"

const tasks=[
  {id:1, name:"Task1", xp:20, completed: false, category: "medium"},
  {id:2, name:"Task2", xp:10, completed: false, category: "medium"},
  {id:3, name:"Task3", xp:30, completed: false, category: "medium"},
]

function App() {
  return <>
    <h1>ClockIt</h1>
    <div id="task-list">
      {tasks.map((item)=>(
        <TaskItem key={item.id} task={item} />
      ))}
    </div>
  </>
}

export default App