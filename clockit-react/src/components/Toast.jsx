import {useEffect} from 'react'

function Toast({messages, show, setShowToast, setToastQueue}) {
    useEffect(()=>{
        if(!show && messages.length===0) return

        const timer=setTimeout(()=>{
            setToastQueue(prevQueue=>{
              const newQueue=prevQueue.slice(1)
              
              if(newQueue.length===0) setShowToast(false)

              return newQueue
            })
            
        },3000)

        return ()=> clearTimeout(timer)
    },[show, messages, setToastQueue])

  return (
    <div id='toast' className={show ? 'show' : ''}>
      {messages[0]}
    </div>
  )
}

export default Toast
