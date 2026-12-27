export default function XpBar({totalXp}){
    const progress=totalXp%100;
    return (
        <div className="stat-bar">
            <div className="xp-bar">
                <div key={Math.floor(totalXp/100)}
                id="xp-fill" 
                style={{width: `${progress}%`}}>
                </div>
            </div>
            <span id="xp-value">{progress}/100</span>
        </div>
    )
}