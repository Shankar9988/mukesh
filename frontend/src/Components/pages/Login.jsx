import React, { useContext, useState } from 'react'
import { Context } from '../../Context/AuthContext'
import { Register } from '../../apis/auth';

const Login = () => {
  const {user,setIsLoading,setIsRegister}=useContext(Context);
  const [username,setUsername]=useState(user?.username || '');
  const [error,setError]=useState({});

  async function Handle()
  {
    if(!username)
       setError((prev)=>({...prev,username:'Username is required.'}));
       console.log(user);
    let res=await Register({telegram_id:user.telegram_id,username,referral_code:user.referral_code});
    setError((prev)=>({...prev,username:''}));
    if(!res.status)
      {
       return setError((prev)=>({...prev,username:res.message}));
      }  
      else
      {
        setError((prev)=>({...prev,username:''}));
        setIsLoading(true);
        setIsRegister(false);
      }
  }

  return (
   <>
   <div className="top_r mb-3">    
<h2 className="user_name_top text-center mb-0 mt-4 ">Enter Your Username</h2>
 
<div className="mt-3 text-center">
    <img className="coming" src="img/login.png"/>
    </div>
</div>

<div className="container">
    <div className=" mt-5">
        <div className="w80">
        <input type="text" placeholder="Enter Your Username" className="form-control" value={username} onChange={((e)=>setUsername(e.target.value))}/>
        <span className='text-danger'>{error?.username||''}</span>
        </div>
        <div className=" mt-2 text-center">
        <button className="btn" onClick={Handle}>Let's start!</button>
    </div>
    </div>
  </div>
   </>
  )
}

export default Login