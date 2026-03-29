import {FunctionComponent} from 'react'
import {Route, Routes} from 'react-router-dom'
import Home from './Pages/Home.tsx'
import AboutMe from './Pages/AboutMe.tsx'
import Projects from './Pages/Projects.tsx'
import Contact from './Pages/Contact.tsx'
import ViewCV from './Pages/ViewCV.tsx'




const Routing: FunctionComponent= () => {
    return (
  <Routes>
      <Route path={'/'} element={<Home/>} />
      <Route path={'/AboutMe'} element={<AboutMe/>} />
    <Route path={'/Projects'} element={<Projects/>} />
      <Route path={'/Contact'} element={<Contact/>}/>
      <Route path={'/ViewCV'} element={<ViewCV/>}/>

  </Routes>
    )
}

export default Routing
