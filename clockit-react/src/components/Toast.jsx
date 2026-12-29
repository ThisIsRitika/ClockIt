import {useEffect} from 'react'

function Toast({message, show, setShowToast}) {
    useEffect(()=>{
        if(!show) return

        const timer=setTimeout(()=>{
            setShowToast(false)
        },3000)

        return ()=> clearTimeout(timer)
    },[show, message])

  return (
    <div id='toast' className={show ? 'show' : ''}>
      {message}
    </div>
  )
}

export default Toast
