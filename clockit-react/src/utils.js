//xp array
export const XP_BY_CATEGORY = { easy: 10, medium: 20, hard: 30 };

//calculate level based on xp
export function calculateLevel(user){
    user.level=Math.floor(user.totalXp/100)
}

//add xp gained to current xp
export function addXP(xp,user){
    user.totalXp+=xp
}

//complete task function to complete a task which leads to adding xp and recalculating user level
export function completeTask(task,user){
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
}

//update streak 
export function updateStreak(user){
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
export function deleteTask(tasks,id){
    return tasks.filter(task => task.id !== id)    
}

//add task function to add new task
export function addTask(tasks,input,category){
    const creationTime=Date.now()
    const xp=XP_BY_CATEGORY[category]

    //created task object and pushed it to task array
    const taskObject={id:creationTime, name: input, xp:xp, completed:false, category:category, createdAt:creationTime}
    return [...tasks, taskObject]  
}

//fuction to give daily bonus
export const Daily_GOAL=3
export const Daily_BONUS=20
export function giveDailyBonus(user){
    const today=new Date().toDateString()

    if(user.lastBonusDate==today) return false
    if(user.todayCount<Daily_GOAL) return false

    addXP(Daily_BONUS,user)
    user.lastBonusDate=today
    return true
}

//check todays count
export function checkTodayCount(user){
    const today=new Date().toDateString()
    if(user.countDate!=today){
        user.todayCount=0;
        user.countDate=today
    }
}


