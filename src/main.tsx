import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import './index.css'
import Landing from './pages/Landing'
import Design1 from './designs/design1/App'
import Design2 from './designs/design2/App'
import Design3 from './designs/design3/App'
import Design4 from './designs/design4/App'
import Design5 from './designs/design5/App'

const router = createBrowserRouter([
  { path: '/', element: <Landing /> },
  { path: '/1/*', element: <Design1 /> },
  { path: '/2/*', element: <Design2 /> },
  { path: '/3/*', element: <Design3 /> },
  { path: '/4/*', element: <Design4 /> },
  { path: '/5/*', element: <Design5 /> },
  { path: '*', element: <Navigate to="/" replace /> },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
