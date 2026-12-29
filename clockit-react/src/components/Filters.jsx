import React from 'react'

function Filters({filter, setFilter}) {
  return (
    <div className='all-filters'>
        <button className={`filter-btns ${filter==='all-filter' ? 'active' : ''}`} id='all-filter' onClick={()=>setFilter('all-filter')}>All</button>
        <button className={`filter-btns ${filter==='active-filter' ? 'active' : ''}`} id='active-filter' onClick={()=>setFilter('active-filter')}>Active</button>
        <button className={`filter-btns ${filter==='done-filter' ? 'active' : ''}`} id='done-filter' onClick={()=>setFilter('done-filter')}>Done</button>
      
    </div>
  )
}

export default Filters
