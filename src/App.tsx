import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './layout/Layout'
import Zustand from './pages/Zustand'
import Redux from './pages/Redux'

const App = () => {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout/>,
      children: [
        {
          path: "/zustand",
          element: <Zustand/>
        },
        {
          path: "/redux",
          element: <Redux/>
        },
      ]
    }
  ])
  return <RouterProvider router={router}/>
}

export default App