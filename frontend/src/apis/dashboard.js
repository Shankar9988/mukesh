import Axios from 'axios';
import {Baseurl} from './index';

export const Dashboard=async(token)=>{
    try
    {
        return (await Axios.get(Baseurl+'/api/dashboard',{
            headers: {
                'authorization': `Bearer ${token}`
              }
        })).data;
    }
    catch(err)
    {
        return err.response.data;
    }

}