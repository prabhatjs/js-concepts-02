import {Routes,Route, BrowserRouter, createBrowserRouter, createRoutesFromElements, RouterProvider} from 'react-router'
import Home from './components/Home'
import About from './components/About'
import Navbar from './components/Navbar'
import Products from './components/Products'
import Contact from './components/Contact'
import RootLayout from './Layout/RootLayout'
import ContactLayout from './Layout/ContactLayout'
import ContactInfo from './components/ContactInfo'
import ContactForm from './components/ContactForm'
import NotFound from './components/NotFound'
import JobsLayout from './Layout/JobsLayout'
import JobsPage, { jobsLoader } from './components/JobsPage'
import JobDetails, { JobDetailsLoader } from './components/JobDetails'


function App() {
  //new way of creating router 
  const router=createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<RootLayout/>}>
          <Route index element={<Home/>}/>
          <Route path='about' element={<About/>}/>
          <Route path='products' element={<Products/>}/>

            <Route path='contacts' element={<ContactLayout/>}>
                <Route path='info' element={<ContactInfo/>} />
                <Route path='form' element={<ContactForm/>}/>
            </Route>

            <Route path='jobs' element={<JobsLayout/>}>
                <Route index element={<JobsPage/>} loader={jobsLoader}/>
                <Route path=':jobid' element={<JobDetails/>} loader={JobDetailsLoader}/>
            </Route>
            
            <Route path='*' element={<NotFound/>}/>
      </Route>
    )
  )
  return (
    <RouterProvider router={router}/>
  )
}

export default App
