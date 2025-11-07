import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import './index.css'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <Home />},
      { path: "/About", element: <About />},
      { path: "/View", element: <View />}
    ]
  },
]);

import App from './App.jsx'
import Home from './components/Home.jsx'
import About from './components/About.jsx';
import View from './components/View.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
        <RouterProvider router={router} />
  </StrictMode>,
)
