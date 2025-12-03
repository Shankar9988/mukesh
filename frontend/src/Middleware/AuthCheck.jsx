import React, { useContext, useEffect, useState } from 'react'
import { Context } from '../Context/AuthContext';
import Login from '../Components/pages/Login';
import {LoginCheck} from '../apis/auth';
import Loading from '../Components/pages/Loading';

const AuthCheck = ({children}) => {

    const{isLogin,isLoading,user,setIsLoading,setIsLogin,setUser,setIsRegister,isRegister}=useContext(Context);
    const [loading,setLoading]=useState('Loading...');
   
    
    useEffect(() => {
         
        async function Telegram(){
        const initData = window?.Telegram?.WebApp?.initData;
        const initDataUnsafe = window?.Telegram?.WebApp?.initDataUnsafe;

        console.log(window.Telegram,initData,initDataUnsafe);
        console.log(window.location);

        function expandWebApp () {

          window.Telegram.WebApp.expand();
         }

         var data;
        
       if (initData && initDataUnsafe && initDataUnsafe.user) {
            data={telegram_id:initDataUnsafe.user.id,username:initDataUnsafe.user.username};
          

              setInterval(function() {
                if (!window.Telegram.WebApp.isExpanded) {
                    expandWebApp();
                }
            }, 500);
            expandWebApp();
              
          }
          else
          {

            data={telegram_id:'23456',username:'test'}; 
          }            
        //   if(true)
        //  { 
        
           //data={tel_id:'2232',user:'t'}
          // Retrieve the referral code
          const referral_code = new URLSearchParams(window.location.search).get('referral_code');
          // data['referral_code']='';
          // const referral_code=initDataUnsafe.start_param;
          
           console.log('referral_code',referral_code);
            data['referral_code']=referral_code;
            setUser(data); 
           const res= await LoginCheck(data);
          
           if(!res.status)
           {
             setIsRegister(true);
           }
           else
           {
             localStorage.setItem('token',res?.token);
             setIsLogin(localStorage.getItem('token'));
             setUser(res?.data);
           }
          setIsLoading(false);
        // } 
        // else
        // {
        //    alert('Please open in telegram app');
        //    setLoading('Unable to load. Please open in telegram app.');
        // }
    }
    if(isLoading)
       Telegram();

    }, [isLoading]);
    
  return (
    <>
    {isLoading?<div className='text-center my-5 '><h2 className='text-center'><Loading/></h2></div>:(isRegister?<Login/>:children)}
    </>
  )
}

export default AuthCheck