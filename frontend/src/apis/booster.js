import Axios from 'axios';
import {Baseurl} from './index';

export const Booster=async(token)=>{
    try
    {
        return (await Axios.get(Baseurl+'/api/booster',{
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