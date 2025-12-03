import Axios from 'axios';
import {Baseurl} from './index';

export const Friend=async(token)=>{
    try
    {
        return (await Axios.get(Baseurl+'/api/friends',{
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