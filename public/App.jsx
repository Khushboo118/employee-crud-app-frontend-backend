import { RouterProvider } from 'react-router-dom';
import {myRoutes } from 'C:\Users\Khushi\OneDrive\Desktop\react\my-project\src\routes\Routing.jsx'

import React from 'react'

const App = () => {
  return (
    <div>
        <RouterProvider router={myRoutes} />
    </div>
  )
};

export default App;