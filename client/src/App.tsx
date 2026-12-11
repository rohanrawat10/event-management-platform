import { BrowserRouter, Route, Routes } from "react-router-dom"
import Login from "./pages/auth/Login"
import Register from "./pages/auth/Register"
import LandingPageBuilder from "./pages/events/LandingPageBuilder";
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



         {/* landing Page */}

         <Route
      path="/events/:eventId/landing-page"
      element={<LandingPageBuilder />}/>
    
    </Routes>
    </BrowserRouter>
  )
}

export default App
