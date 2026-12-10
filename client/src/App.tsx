import { BrowserRouter, Route, Routes } from "react-router-dom"
import Login from "./pages/auth/Login"
import Register from "./pages/auth/Register"

function App() {

  return (
    <BrowserRouter>
   <Routes>
    <Route path="/" element={<h1>Event platform</h1>}/>
    <Route path="/login" element={<Login/>}/>
    <Route path="/register" element={<Register/>}/>
    <Route path="/dashboard" element={<h1>Dashboard</h1>}/>
    <Route path="/events/new" element={<h1>create event</h1>}/>
     <Route path="/events/:eventId" element={<h1>Event Details</h1>}/>

    
    </Routes>
    </BrowserRouter>
  )
}

export default App
