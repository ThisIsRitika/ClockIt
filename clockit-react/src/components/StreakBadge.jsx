export default function StreakBadge({streak}){
    const label= streak === 1 ? "day" : "days"
    return(
        <div id="streak" className="stat-card">
            <span className="corner-text">Streak</span>
            <div id="streak-icon">
                <i className="fa-solid fa-fire"></i>
                <span className="display-stats">{streak} {label}</span>
            </div>
        </div>  
    ) 
}