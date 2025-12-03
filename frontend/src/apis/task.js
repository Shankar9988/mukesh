import Axios from 'axios';
import {Baseurl} from './index';

export const Tasks=async(token)=>{
    try
    {
        return (await Axios.get(Baseurl+'/api/tasks',{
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

export const UpdateTask =async(token,id)=>{
    try
    {
        return (await Axios.post(Baseurl+'/api/tasks/update',{id},{
            headers:{
               'authorization': `Bearer ${token}`
            },
        })).data;
    }
    catch(err)
    {
        return err.response.data;
    }
}

export const DailyReward=async(token)=>{
    try
    {
        return (await Axios.get(Baseurl+'/api/tasks/daily-rewards',{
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

export const UpdateDailyReward=async(token)=>{
    try
    {
        return (await Axios.get(Baseurl+'/api/tasks/update-daily-reward',{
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