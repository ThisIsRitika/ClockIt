import { useState } from "react"

export default function TaskForm({onAdd}){
    const [name, setName] = useState("")
    const [category, setCategory] = useState("easy")
    const [showerror, setShowerror] = useState(false)
    function handleClick(){
        if(name.trim()===""){
            setShowerror(true)
            return
        }
        onAdd(name.trim(), category)
        setName("")
    }
    return(
        <div className="input-container">
            <label htmlFor="task-name" className="input-label">Enter Your Task: </label>
            <input id="task-name" type="text" placeholder="Ex- Go for walk" value={name} onChange={(e)=>{
                setName(e.target.value)
                setShowerror(false)
            }}/>
                
            <select name="category" id="category-select" value={category} onChange={(e)=>(setCategory(e.target.value))}>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
            </select>
            <button id="add-btn" onClick={handleClick}>Add</button>

            <div id="empty-input" className={showerror ? "show" : ""}>Please enter a task!</div>
        </div>
    )
}
