import { BrowserRouter, Route, Routes } from "react-router-dom"
import './App.css'
import { homepage } from "./component/homepage"
import { Register } from "./component/Register"
import { Userlist } from "./component/userlist"
import { Usercard } from "./component/Usercard"
import { hooks1 } from "./component/hook/Hooks 1"
import { Hook2 } from "./component/hook/Hooks 2"
import { Card1 } from "./component/Card 1"
import Counter from "./redux/Counter"

function App() {
  return(
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' Component={homepage}/>
      <Route path='/register' Component={Register}/>
      <Route path='/userlist' Component={Userlist}/>
      <Route path='/usercard' Component={Usercard}/>
      <Route path='/hook1' Component={hooks1}/>
      <Route path='/hook2' Component={Hook2}/>
      <Route path='/Card1' Component={Card1}/>
      <Route path='/Counter' Component={Counter}/>
    </Routes>
    </BrowserRouter>
    
    </>
  )
}

 

export default App
