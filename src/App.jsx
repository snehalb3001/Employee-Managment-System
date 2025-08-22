import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import { getLocalStorage } from './utils/LocalStorage'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import AuthProvider, { AuthContext } from './context/AuthProvider'

const App = () => {

  // useEffect(() => {
  //   // setLocalStorage();
  //   getLocalStorage()
  
   
  // },)
  

  const [user, setUser] = useState(null)
  const data=useContext(AuthContext)
  // console.log(data)


  const handleLogin= (email,password)=>{
    if(email=="admin@example.com" && password=="123"){
      console.log("this is admin");
      setUser('admin');
    }else if(email=="user@gmail.com" && password=="123"){
      console.log("this is user");
      setUser('employees');
    }else{
      alert("Invalid Credentials");
    }
  }
  // handleLogin()

  // console.log(data.employees)
  
  
  return (
    <>
      {!user ? <Login handleLogin={handleLogin}/>: ''}
      {user=='admin' ? <AdminDashboard/>:<EmployeeDashboard/>}
      {/* <EmployeeDashboard/> */}
      {/* <AdminDashboard/> */}
      {/* <AuthProvider/> */}
    </>
  )
}

export default App