import React, { createContext, useEffect, useState } from 'react'
import { getLocalStorage } from '../utils/LocalStorage';


export const AuthContext =createContext();

const AuthProvider = ({children}) => {
    // console.log(children)
    
    const [userData, setuserData] = useState(null);

    // const data=getLocalStorage();
    // console.log(data.admin)

    useEffect(() => {
        const {employees,admin}=getLocalStorage();
        setuserData({employees,admin})
    }, )
    


  return (
    <div>
        <AuthContext.Provider value={userData}>
            {children}
        </AuthContext.Provider>
    </div>
  )
}

export default AuthProvider