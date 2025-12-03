import Axios from 'axios';
import {Baseurl} from './index';

export const LoginCheck=async ({telegram_id,username})=>{
    try{
       return  (await Axios.get(Baseurl+`/api/auth?telegram_id=${telegram_id}&username=${username}`)).data;
    }
    catch(err)
    {
        return err.response.data;
    }
        
}

export const Register=async ({telegram_id,username,referral_code})=>{
    try{
       return (await Axios.post(Baseurl+'/api/auth/register',{
        telegram_id,username,referral_code
       })).data;
    }
    catch(err)
    {
        return err.response.data;
    }
        
}