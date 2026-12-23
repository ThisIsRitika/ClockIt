const today=new Date();
const yesterday=new Date();
yesterday.setDate(today.getDate()-1)

//tasks array of task objects
let tasks=[
    {id: 1, name: "Create clockit basic", xp: 20, completed: false, category: "medium",  createdAt: Date.now()},
    {id: 2, name: "Do dsa hard problem", xp: 30, completed: false, category: "hard", createdAt: Date.now()},
    {id: 3, name: "Create hackerrank profile", xp: 10, completed: false, category: "easy", createdAt: Date.now()},
]

//a user object
let user={
    totalXp: 90,
    level: 1,
    streak: 2,
    lastCompletedDate: yesterday,
    lastBonusDate: null,
    todayCount: 0,
    countDate: new Date().toDateString(),
}

//saving tasks and user in local storage
function saveData(){
    localStorage.setItem("tasks",JSON.stringify(tasks))
    localStorage.setItem("user",JSON.stringify(user))
}

let storeTask=JSON.parse(localStorage.getItem("tasks"))
let storeUser=JSON.parse(localStorage.getItem("user"))

if(storeTask!=null) tasks=storeTask
if(storeUser!=null) user=storeUser
if(user.lastCompletedDate!=null) user.lastCompletedDate=new Date(user.lastCompletedDate)

//xp array
const XP_BY_CATEGORY = { easy: 10, medium: 20, hard: 30 };

//calculate level based on xp
function calculateLevel(user){
    user.level=Math.floor(user.totalXp/100)
}

//add xp gained to current xp
function addXP(xp,user){
    user.totalXp+=xp
}

//complete task function to complete a task which leads to adding xp and recalculating user level
function completeTask(task,user){
    const today=new Date().toDateString()
    if(task.completed==true) return
    task.completed=true
    task.completedAt=Date.now()
    if(user.countDate==today) user.todayCount+=1
    else{
        user.countDate=today
        user.todayCount=1
    }
    

    addXP(task.xp,user)
    calculateLevel(user)
    updateStreak(user)
    saveData()
}

//update streak 
function updateStreak(user){
    const today=new Date()
    const yesterday=new Date(today)
    yesterday.setDate(today.getDate()-1)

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

let currFilter="all-filter"
//render task on browser screen
function renderTasks(){
    const taskdiv=document.getElementById("task-list")
    taskdiv.innerHTML=""

    let taskCopy=[...tasks];
    taskCopy.sort((a,b) => a.completed-b.completed)

    if(currFilter=='active-filter'){
        setActive(activeFilter)
        taskCopy=taskCopy.filter(task=>task.completed==false)
        
    }
    else if(currFilter=='done-filter'){
        setActive(doneFilter)
        taskCopy=taskCopy.filter(task=>task.completed==true)
    }else{
        setActive(allFilter)
    }

    if(taskCopy.length==0){
        const emptyMsg=document.createElement("div")
        emptyMsg.className="empty-state"
        if(currFilter=="all-filter"){
            emptyMsg.textContent="Nothing here yet"
            
        }else if(currFilter=="active-filter"){
            emptyMsg.textContent="Nothing to do, Add a task!"
        }else{
            emptyMsg.textContent="Nothing completed yet!"
        }

        taskdiv.append(emptyMsg)    
    }
    
    for(const task of taskCopy){
        //div for a single task
        const newDiv=document.createElement("div")
        const taskSpan=document.createElement("span")
        const nameSpan=document.createElement("span")
        const catSpan=document.createElement("span")
        const xpSpan=document.createElement("span")
        const btnDiv=document.createElement("div")

        //complete button for each task
        const completeBtn=document.createElement("button")
        completeBtn.textContent="Complete"
        completeBtn.className="completeBtn"
        completeBtn.classList.add("taskBtn")

        //delete button for each task
        const deleteBtn=document.createElement("button")
        deleteBtn.textContent="Delete"
        deleteBtn.className="deleteBtn"
        deleteBtn.classList.add("taskBtn")

        //edit button for each task
        const editBtn=document.createElement("button")
        editBtn.textContent="Edit"
        editBtn.className="editBtn"
        editBtn.classList.add("taskBtn")

        //event listener on complete button
        completeBtn.addEventListener("click", function(){
            const currLevel=user.level

            completeTask(task,user)
            const gotBonus=giveDailyBonus(user)
            calculateLevel(user) //the bonus may have increased level
            saveData() //save after the bonus 

            let message=""
            if(gotBonus) message+=`Daily goal reached! +${Daily_BONUS} XP... `
            if(currLevel<user.level) message+=`Yay!! You reached level ${user.level}`
            if(message) showToast(message.trim())
            
            renderTasks()
            renderStats()
        })

        //event listener for delete button
        deleteBtn.addEventListener("click",function(){
            tasks=deleteTask(tasks,task.id)
            saveData()
            renderTasks()
        })

        //event listener for edit button
        editBtn.addEventListener("click",function(){
            editTask(task,nameSpan)
        })

        newDiv.className="task-box"

        taskSpan.className="task-span"
        taskSpan.id=task.id
        nameSpan.className="name-span"
        nameSpan.textContent=`${task.name}`
        //inline editing by double click
        nameSpan.addEventListener("dblclick",function(){
            editTask(task, nameSpan)
        })

        catSpan.className="cat-span"
        catSpan.classList.add(`${task.category}`)
        xpSpan.className="xp-span"
        btnDiv.className="btnDiv"
        
        catSpan.textContent=`${task.category}`
        xpSpan.textContent=`+${task.xp} XP`
        taskSpan.append(nameSpan)
        taskSpan.append(catSpan)
        taskSpan.append(xpSpan)
        

        btnDiv.append(completeBtn)
        btnDiv.append(deleteBtn)
        btnDiv.append(editBtn)
        newDiv.append(taskSpan)
        newDiv.append(btnDiv)
        
        //check if task is completed
        if(task.completed==true){
            completeBtn.disabled=true
            editBtn.disabled=true
            nameSpan.classList.add("done")
        }

        //appending task to the taskdiv
        taskdiv.append(newDiv)
    }

    
}

//render stats
function renderStats(){
    const totalxp=document.getElementById("totalxp")
    const level=document.getElementById("level")
    const streak=document.getElementById("streak")
    const completedToday=document.getElementById("completed-today")

    const displayXp=totalxp.querySelector(".display-stats")
    const displayLevel=level.querySelector(".display-stats")
    const displayStreak=streak.querySelector(".display-stats")
    const displayCount=completedToday.querySelector(".display-stats")

    displayXp.textContent=user.totalXp
    displayLevel.textContent=user.level

    if(user.streak==1){
        displayStreak.textContent=`${user.streak} day`
    }else{
        displayStreak.textContent=`${user.streak} days`
    }

    const xpBar=document.getElementById("xp-fill")
    const xpValue=document.getElementById("xp-value")
    if(parseFloat(xpBar.style.width)>(user.totalXp%100)){
        xpBar.style.transition="none"
    }

    xpBar.style.width=`${user.totalXp % 100}%`
    xpValue.textContent=`${user.totalXp%100} / 100`

    requestAnimationFrame(() => {
        xpBar.style.transition = ""          // 3. restore it after the browser has drawn
    })
    
    const today=new Date().toDateString()
    if(user.countDate!=today){
        user.todayCount=0
    }
    displayCount.textContent=`${user.todayCount}`

}

//add task function to add new task
function addTask(tasks,input,category){
    const creationTime=Date.now()
    const xp=XP_BY_CATEGORY[category]

    //created task object and pushed it to task array
    const taskObject={id:creationTime, name: input, xp:xp, completed:false, category:category, createdAt:creationTime}
    tasks.push(taskObject)
    saveData()
    
}

//event listener on add button
const emptyInp=document.getElementById("empty-input")
const input=document.getElementById("task-name")
const addBtn=document.getElementById("add-btn")
addBtn.addEventListener('click',function(){
    const cat=document.getElementById("category-select").value

    //check if input and category are valid
    if(input.value.trim()==""){
        emptyInp.classList.add("show")
    }else{
        addTask(tasks,input.value.trim(),cat)
        renderTasks()  
        input.value=""     
    }

})

input.addEventListener("input",function(){
    emptyInp.classList.remove("show")
})

//show toast message
let toastTimer
function showToast(message){
    clearTimeout(toastTimer)
    const toastDiv=document.getElementById("toast");
    toastDiv.textContent=message
    toastDiv.classList.add("show")

    toastTimer=setTimeout(()=>{
        toastDiv.classList.remove("show")
    },3000)

}

//check if the streak broke or is about to break
function checkStreakOnLoad(){
    if(user.lastCompletedDate==null){
        return
    }
    const today=new Date()
    const yesterday=new Date(today)
    yesterday.setDate(today.getDate()-1)

    if(user.lastCompletedDate.toDateString()==yesterday.toDateString()){
        showToast("Complete a task to maintain streak!")
    }

    if(user.lastCompletedDate.toDateString()!=yesterday.toDateString() && user.lastCompletedDate.toDateString()!=today.toDateString()){
        const streak=document.getElementById("streak")
        const displayStreak=streak.querySelector(".display-stats")

        displayStreak.textContent="0 days"
    }
}

//filters functions
const activeFilter=document.getElementById("active-filter")
activeFilter.addEventListener('click',function(){
    currFilter='active-filter'
    renderTasks()
})
const doneFilter=document.getElementById("done-filter")
doneFilter.addEventListener('click',function(){
    currFilter='done-filter'
    renderTasks()
})
const allFilter=document.getElementById("all-filter")
allFilter.addEventListener('click',function(){
    currFilter='all-filter'
    renderTasks()
})

//set the selected filter to be active
function setActive(curr){
    activeFilter.classList.remove("active")
    doneFilter.classList.remove("active")
    allFilter.classList.remove("active")
    curr.classList.add("active")
}


//fuction to give daily bonus
const Daily_GOAL=3
const Daily_BONUS=20
function giveDailyBonus(user){
    const today=new Date().toDateString()

    if(user.lastBonusDate==today) return false
    if(user.todayCount<Daily_GOAL) return false

    addXP(Daily_BONUS,user)
    user.lastBonusDate=today
    return true
}

//function to edit task - inline
function editTask(task, nameSpan){
    let finished=false
    const newInp=document.createElement("input")
    newInp.value=task.name
    
    // Replace the task name with the input field
    nameSpan.replaceWith(newInp)
    newInp.focus()

    //save changes when user presses enter
    newInp.addEventListener("keydown",function(event){
        if(event.key==="Enter"){
            const updatedName=newInp.value.trim()

            if(updatedName==""){
                renderTasks()
                return
            }

            task.name=updatedName
            finished=true
            saveData()
            renderTasks()
        }

        if(event.key==="Escape"){
            finished=true
            renderTasks()
        }

    })

    newInp.addEventListener("blur",function(){
        if(finished==false){
            const updatedName=newInp.value.trim()
            if(updatedName=="") return
            task.name=updatedName
            saveData()
            renderTasks()
        } 
            
    })
    
}

//check todays count
function checkTodayCount(){
    const today=new Date().toDateString()
    if(user.countDate!=today){
        user.todayCount=0;
        user.countDate=today
    }
    saveData()
}

checkTodayCount()
renderTasks()
renderStats()
checkStreakOnLoad()

