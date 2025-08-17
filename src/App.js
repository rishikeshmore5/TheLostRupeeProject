
import './App.css';
import {createBrowserRouter, RouterProvider} from "react-router-dom";
import User from './components/getuser/User';
import Add from './components/adduser/Add';
import Edit from './components/updateuser/Edit';
import LostRupeeAd from './components/lostRupeeAd/LostRupeeAd';
import Options from './components/Options/Options';
import CaseBoard from './components/CaseBoard/CaseBoard';
import { useEffect } from "react";

function App() {

  useEffect(() => {
    document.title = "THE LOST RUPEE PROJECT"; // change tab title dynamically
  }, []);
  const route = createBrowserRouter([
   // {
    //  path:"/",
    //  element:<User/>,
   // },
   // {
   //   path:"/add",
    //  element:<Add/>,
   // },
   // {
    //  path:"/edit/:id",
    //  element:<Edit/>,
    //}
    //  {
    //   path:"/",
    //   element:<LostRupeeAd/>,
    // },
    {
      path:"/thelostrupeeproject",
      element:<CaseBoard/>,
    },
    {
      path:"/thelostrupeeproject/options",
      element:<Options/>,
    }
  ])

  return (
    <div className="App">
     <RouterProvider router={route}></RouterProvider>
    </div>
  );
}

export default App;
