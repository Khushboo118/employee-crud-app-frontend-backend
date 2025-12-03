import { RouterProvider } from 'react-router-dom'
import { myRoutes } from './routes/Routing'
import { Toaster } from 'react-hot-toast'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <div>
      <RouterProvider router={myRoutes}/>
      <Toaster/>
   
    </div>
  )
}

export default App;