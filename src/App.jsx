import { useState } from 'react'
import './App.css'
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import { About, ContactUs, Home, HomeLayout, Login, Signup } from './pages';

// LOADERS
import propertiesLoader from './loaders/propertiesLoader';

const router = createBrowserRouter([
  {
    path: '/',
    element: <HomeLayout />,
    children: [
      {
        index: true,
        element: <Home />,
        loader: propertiesLoader,
      },
    ]
  }
])

function App() {
  const [count, setCount] = useState(0)

  return (
    <RouterProvider router={router} />
  )
}

export default App
