import Navbar from "./components/navbar";
import Home from "./components/Home";
import Paste from "./components/Paste";
import VeiwPaste from "./components/ViewPaste";
import { RouterProvider } from "react-router-dom";
import './App.css'
import { createBrowserRouter } from 'react-router-dom';
  const route = createBrowserRouter(
    [
    {
      path:'/',
      element:
      <div>
        <Navbar/>
        <Home/>
      </div>
    },
    {
      path:"/pastes",
      element:
      <div>
        <Navbar/>
        <Paste/>
      </div>
    },
    {
      path:"/pastes/:id",
      element:
      <div>
        <Navbar/>
        <VeiwPaste/>
      </div>
    }
  ]
  );


function App() {
 
  return (
      <div>
        <RouterProvider router={route}/>  
      </div>

  )
}

export default App
