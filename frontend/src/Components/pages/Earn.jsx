import React, { useContext, useEffect, useState } from 'react'
import { Context } from '../../Context/AuthContext'
import { DailyReward, Tasks, UpdateDailyReward, UpdateTask } from '../../apis/task';
import Loading from './Loading';
import Helper from '../../Helper';

var lock=false;

const Earn = () => {

  const {isLogin,setIsLoading}=useContext(Context);
  const [task,setTask]=useState([]);
  const [daily,setDaily]=useState([]);
  const [isGet,setIsGet]=useState(null);
  const [display,setDisplay]=useState('d-none');

  useEffect(()=>{
    
    
    Index();

    DailyRewards();
  
  },[])

  async function Index()
    {
      let res= await Tasks(isLogin);
    
    console.log(res);

    if(!res.status)
    {
      return setIsLoading(true);
    }
    
    setTask(res.data);

    }

    async function DailyRewards()
    {
      let res= await DailyReward(isLogin);
    
    console.log(res);

    if(!res.status)
    {
      // return setIsLoading(true);
    }
    
    setDaily(res.data.data);
    setIsGet(res.data.can_get)
    
    }

    

 async function HandleTask(task)
  {
     if(task.is_complete || lock)
        return false;
      
     lock=true;
     
    let res=await UpdateTask(isLogin,task.id);
    
    console.log(res);
    lock=false;
   setTimeout(()=>Index(),2000) ;
  }

  async function HandleDailyReward()
  {
    console.log('test');
    if(!isGet || lock)
        return false;

    lock=true;

    let res= await UpdateDailyReward(isLogin);
     console.log(res);
     setDisplay('');
     lock=false;
   
     DailyRewards();
     setTimeout(() =>setDisplay('d-none'), 3000);
  }

  return (
      <>
      <div className="top_r mb-3">
  <div className="mt-2 text-center"> <img className="coin2" src="img/coin2.png"/> </div>
  <h2 className="user_name_top text-center mb-2  ">Earn more Coins</h2>
</div>
      <div id='day_modal' className='modal ' >
  <div className='modal__content'>
          <div className='daily_reward'>
      <div className='daly_bx'> <img className="" src="img/calander.png"/></div>
      <h2>Daily Reward</h2>
      <p>Accrue coins for logging into the game daily without skipping</p>
      <div className='day_list'>
              <div className={"wrap " + display}>
          <div className="wallet" id="wallet">
                  <div
      className="icon_bu coin--animated claain1"
      
    ></div>
                  <div
      className="icon_bu coin--animated claain2"
      
    ></div>
                  <div
      className="icon_bu coin--animated claain3"  
    ></div>
                  <div
      className="icon_bu coin--animated claain4"
    ></div>
                  <div
      className="icon_bu coin--animated claain5"
    ></div>
                  <div
      className="icon_bu coin--animated claain6"
     ></div>
                  <div
      className="icon_bu coin--animated claain7" 
    ></div>
                </div>
        </div>
              <ul>
          {!daily.length?
          <Loading/>
          :daily.map((d,i)=>(
          <li key={i}>
                  <div href='#' className={ d.is_get?`active`:''}> <span>{d.name}</span> <span><img src={`img/${d.image}`}></img></span> <span><b>{Helper.Number_format(Number(d.reward))}</b></span> </div>
                </li>
          ))}
        </ul>
              <div className='come_back_tomorrow_btn'>
          <button className='come_back_tomorrow' onClick={()=>HandleDailyReward()} disabled={!isGet} > {isGet?'Claim':'Come back Tomorrow'} </button>
        </div>
            </div>
    </div>
          <a href='#' className='modal__close'>&times;</a> </div>
</div>
 
      <div className="container">
  <p className="mb-1 mt-3 ">Daily Tasks</p>
  <div className="mb-2 day_list_win "> <a href='#day_modal'>
    <div className="man_box fadeIn">
      <div className="d-flex align-items-center"> <span> <img className="gift_icon" src="img/daily_reward.png"/> </span> <span>
        <p className="mb-05">Daily Reward</p>
        <span className="d-inline-flex"> <img className="man_box_coin" src="img/coin.png"/>+ {Helper.Number_format(Number('6505000'))} </span> </span> <span className="ml-auto"> <img className="right_aero" src={!isGet?`img/correct.png`:`img/right_aero.png`}/> </span> </div>
    </div>
    </a> </div>
  {!task.length ?
  ''
  :task?.filter((v)=>v.task_type=='daily').map((v,i)=>( <a href={v.link} target='_blank' className="mb-2" style={{textDecoration:'none'}} onClick={()=>{HandleTask(v)}}  key={i}>
        <div className="man_box fadeIn">
    <div className="d-flex align-items-center"> <span> <img className="gift_icon" src={`img/${v?.image}`}/></span> <span>
      <p className="mb-05">{v?.name}</p>
      <span className="d-inline-flex "> <img className="man_box_coin" src="img/coin.png"/>+{Helper.Number_format(Number(v.reward))}</span> </span> <span className="ml-auto"> <img className="right_aero" src={v.is_complete?`img/correct.png`:`img/right_aero.png`}/> </span> </div>
  </div>
        </a> ))}
  <p className="mb-1 mt-2 ">Tasks list</p>
  {!task.length ?
  <Loading/>
  :task?.filter((v)=>v.task_type=='normal').map((v,i)=>( <a href={v.link} target='_blank' className="mb-2" style={{textDecoration:'none'}} onClick={()=>{HandleTask(v)}}  key={i}>
        <div className="man_box fadeIn">
    <div className="d-flex align-items-center"> <span> <img className="gift_icon" src={`img/${v?.image}`}/></span> <span>
      <p className="mb-05">{v?.name}</p>
      <span className="d-inline-flex "> <img className="man_box_coin" src="img/coin.png"/>+{Helper.Number_format(Number(v.reward))}</span> </span> <span className="ml-auto"> <img className="right_aero" src={v.is_complete?`img/correct.png`:`img/right_aero.png`}/> </span> </div>
  </div>
        </a> ))} </div>

 <a href='#popup_one'>
 popup one
    </a>
        <div id='popup_one' className='modal ' >
  <div className='modal__content'>
          <div className='daily_reward'>
          <div className='daly_bx'> <img className="" src="img/dogstoken.png"/></div>
      <h2>Join Dogs TG Channel</h2>
      <div className='coin_popup'>
      <img class="man_box_coin" src="img/coin.png"/> +5.0 K per hour
      </div>
      <div className='coin_popup'>
      <img class="man_box_coin" src="img/coin.png"/> +5.0 K 
      </div>
      <div className='day_list'>
         
            
              <div className='come_back_tomorrow_btn'>
          <button className='come_back_tomorrow' > upgrade </button>
        </div>
            </div>
    </div>
          <a href='#' className='modal__close'>&times;</a> </div>
</div>


      <div className='padding_btmearn'></div>
</>)
}

export default Earn