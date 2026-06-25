import { useState } from 'react'
import Navbar from './component/Navbar'
import CarGrid from './component/CarGrid'

function App(){
  const [activePage, setActivePage] = useState("Browse Cars") 
  return (
    
<div>
    <Navbar 
      activePage={activePage} 
      setActivePage={setActivePage}
    />



     {
      activePage === "Browse Cars" && (<CarGrid />)
    }
    {
      activePage === "My Bookings" && (
        <div className="p-10 text-center text-gray-400">
          <p className="text-4xl mb-3">📅</p>
          <p className="text-lg">You have no upcoming bookings.</p>
        </div>
      )
     }
</div>

) 
}

// npm run dev (run in command line to run the app)


// ui element banako 
export default App