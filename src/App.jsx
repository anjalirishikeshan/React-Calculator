import { Route, Routes } from 'react-router-dom'
import './App.css'
import Calculators from './Components/Calculators';


function App() {

  return (
    <>
    
    <Routes>
      <Route path='/calculator' element={<Calculators/>}/>
      
    </Routes>


    </>
  )
}

export default App
