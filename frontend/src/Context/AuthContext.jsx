import React, { createContext, useState } from 'react'

export const Context=createContext();


const AuthContext = ({children}) => {
 const [isLogin,setIsLogin]=useState(localStorage.getItem('token'));  
 const [isLoading,setIsLoading]=useState(true);   
 const [user,setUser]=useState(null);   
 const [isRegister,setIsRegister]=useState(false);
  return (
    <Context.Provider value={{isLoading,setIsLoading,isLogin,setIsLogin,user,setUser,isRegister,setIsRegister}}>
        {children}
    </Context.Provider>
  )
}

export default AuthContext