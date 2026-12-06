const today=new Date();
const yesterday=new Date();
yesterday.setDate(today.getDate()-1)

//tasks array of task objects
const tasks=[
    {id: 1, name: "Create clockit basic", xp: 20, completed: false, category: "medium",  createdAt: today},
    {id: 2, name: "Do dsa hard problem", xp: 30, completed: false, category: "hard", createdAt: today},
    {id: 3, name: "Create hackerrank profile", xp: 10, completed: false, category: "easy", createdAt: today},
]

//a user object
const user={
    totalXp: 90,
    level: 1,
    streak: 2,
    lastCompletedDate:yesterday,
}

//xp array
const XP_BY_CATEGORY = { easy: 10, medium: 20, hard: 30 };

//calculate level based on xp
function calculateLevel(user){
    user.level=Math.floor(user.xp/100)
}

//add xp gained to current xp
function addXP(xp,user){
    user.totalXp+=xp
}

//complete task function to complete a task which leads to adding xp and recalculating user level
function completeTask(task,user){
    if(task.completed==true) return
    task.completed=true

    addXP(task.xp,user)
    calculateLevel(user)
}

//update streak 
function updateStreak(user){
    if(user.lastCompletedDate==null){
        user.lastCompletedDate=today
        user.streak=1
        return
    }

    if(user.lastCompletedDate.toDateString()==yesterday.toDateString()){
        user.streak++
        user.lastCompletedDate=today
        return
    }

    if(user.lastCompletedDate.toDateString()==today.toDateString()) return

    user.streak=1
    user.lastCompletedDate=today
}

//delete task
function deleteTask(tasks,id){
    return tasks.filter(task => task.id !== id)
}

//render task on browser screen
function renderTasks(tasks){
    const taskdiv=document.getElementById("task-list")
    taskdiv.innerHTML=""
    
    for(const task of tasks){
        const newDiv=document.createElement("div")
        newDiv.className="task-item"
        newDiv.textContent=`${task.name} . ${task.category} . ${task.xp} XP`
        taskdiv.append(newDiv)
    }
}

//add task function to add new task
function addTask(tasks,input,category){
    const creationTime=Date.now()
    const xp=XP_BY_CATEGORY[category]

    //created task object and pushed it to task array
    const taskObject={id:creationTime, name: input, xp:xp, completed:false, category:category, createdAt:creationTime}
    tasks.push(taskObject)
    
}

//event listener on add button
const addBtn=document.getElementById("add-btn")
addBtn.addEventListener('click',function(){
    const input=document.getElementById("task-name").value.trim()
    const cat=document.getElementById("category-select").value

    //check if input and category are valid
    if(input==""){
        alert("Please enter a task")
    }else{
        addTask(tasks,input,cat)
        renderTasks(tasks)  
        input.value=""
    }

})

renderTasks(tasks)