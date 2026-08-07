import { useState, useEffect } from 'react'
import { format } from 'date-fns'
import './App.css'

function App() {
  // Store the current time in state
  const [currentTime, setCurrentTime] = useState(new Date())

  // Update the time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    // Stop the timer when the component is removed
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="clock">
      <h1>Color Clock</h1>
      {/* Use date-fns to format the date and time */}
      <p className="date">{format(currentTime, 'EEEE, MMMM do, yyyy')}</p>
      <p className="time">{format(currentTime, 'h:mm:ss a')}</p>
    </div>
  )
}

export default App
