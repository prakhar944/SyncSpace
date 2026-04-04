import  { Navigate, Route, Routes } from "react-router"
import {Toaster} from "react-hot-toast"
import Home from "./components/Home/Home"
import Login from "./components/Login/Login"
import Signin from "./components/Signin/Signin"
<<<<<<< HEAD
import SyncSpace from "./components/Edit/Edit"
=======
import { userStore } from "./store/userStore"
import { useEffect } from "react"
import PageLoader from "./components/PageLoader"
import Feature from "./components/Features/Feature"

>>>>>>> origin/main
function App() {
  const { authUser, check, isCheckAuth } = userStore();

  useEffect(() => {
    check();
  }, [check])

  if(isCheckAuth) return <PageLoader />;
  
return (
  <>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signin" element={<Signin />} />
      <Route path="/feature" element={<Feature />} />
      <Route path="/edit" element={<Edit />} />
    </Routes>
  </>
);
}

export default App
