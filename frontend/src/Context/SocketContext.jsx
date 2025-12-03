import React, { createContext, useContext, useEffect, useState } from 'react'
import io from 'socket.io-client';
import { Baseurl } from '../apis';
import { Context } from './AuthContext';
import Helper from '../Helper';

export const SocketioContext=createContext();

const SocketContext = ({children}) => {
    const {isLogin,setIsLoading}=useContext(Context);
    const [socket,setSocket]=useState(io(Baseurl));
    const [socketData,setSocketData]=useState({token:isLogin});
    useEffect(()=>{
      socket.on(Helper.Listener.Token_error,(arg)=>{
        console.log(arg);
        // setIsLoading(true);
      });
    },[]);
  return (
    <SocketioContext.Provider value={{socket,setSocket,socketData,setSocketData}}>
        {children}
    </SocketioContext.Provider>
  )
}

export default SocketContext