import TaskItem from "./components/TaskItem"


function App() {
  return <>
    <h1>ClockIt</h1>
    <TaskItem task={{id:1, name:"Task 1", xp:10, completed: false, category: "medium"}} />
  </>
}

export default App