import Navbar from "./components/Navbar/Navbar"
import {Route,Routes} from 'react-router-dom'
import Home from "./pages/Home/Home"
import Coin from "./pages/Coin/Coin"
import Footer from "./components/Footer/Footer"
function App() {  
  return (
    <div className="app">
     <Navbar></Navbar>
     <Routes>
      <Route path="/" element={<Home/>}></Route>
      <Route path="/coin/:coinID" element={<Coin/>}></Route>
     </Routes>
     <Footer/>
    </div>
  )
}

export default App
