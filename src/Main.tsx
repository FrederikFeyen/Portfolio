import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import NavBar from './NavBar.tsx'
import {BrowserRouter} from 'react-router-dom'
import Routing from './Routing.tsx'





const root = ReactDOM.createRoot(
    document.getElementById('root') as HTMLElement,
)

root.render(
    <React.StrictMode>
        <BrowserRouter>

        <NavBar/>
            <Routing/>
        </BrowserRouter>
    </React.StrictMode>,
)


