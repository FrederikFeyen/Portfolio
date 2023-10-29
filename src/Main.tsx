import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import NavBar from './NavBar.tsx'
import {BrowserRouter} from 'react-router-dom'
import Routing from './Routing.tsx'
import {Providers} from './Components/providers.tsx'








const root = ReactDOM.createRoot(
    document.getElementById('root') as HTMLElement,
)

root.render(
    <React.StrictMode>
        <BrowserRouter>
            <Providers>
                <NavBar/>
                <div  className="flex min-h-screen flex-col container mx-auto p-6">   <Routing/></div>
            </Providers>
        </BrowserRouter>
    </React.StrictMode>,
)


