import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import About from './pages/about'
import './App.css'

function App() {

  return (
    <>
      <div className="min-h-screen bg-[#FAF9F6] text-[#1A1A1A] font-sans">
        <Navbar brandName="KELLY VISION" />
        <main className='overflow-y-auto'>
          <Routes>
            {/* Public Routes */}
            
              <Route path='/about' element = {<About/>}/>
              
            </Routes>
        </main>
      </div>


    </>
  )
}

export default App
