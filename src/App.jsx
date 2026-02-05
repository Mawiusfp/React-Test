import { useState } from "react";

import './App.css'
import Header from './widgets/Header'
import Footer from './widgets/Footer'
import Body from './widgets/Body'
import Login from './widgets/Login'
import Logout from "./widgets/Logout";

function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <>
      {isLoggedIn 
        ? (
          <>
            <Header/>
            <Body setIsLoggedIn={setIsLoggedIn} />
            <Logout setIsLoggedIn={setIsLoggedIn} />
            <Footer/>
          </>
        )
        : <Login setIsLoggedIn={setIsLoggedIn} />
      }
    </>
  )
}

export default App
