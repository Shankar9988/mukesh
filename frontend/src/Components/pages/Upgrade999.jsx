import React, { useContext, useEffect, useState } from 'react'
import { Context } from '../../Context/AuthContext';
import { Booster } from '../../apis/booster';
import { Dashboard } from '../../apis/dashboard';
import { SocketioContext } from '../../Context/SocketContext';
import Helper from '../../Helper';
import Loading from './Loading';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

var lock=false;

const Upgrade = () => {

  const {user,isLogin,setIsLoading}=useContext(Context);
  const {socket,socketData}=useContext(SocketioContext);
  const [booster,setBooster]=useState([]);
  const [data,setData]=useState({});
  const [upgrade,setUpgrade]=useState({});
 
  useEffect(()=>{
    Index();
   
    socket.on(Helper.Listener.Upgrade_data,(arg)=>{
      setBooster(arg['booster']);
      setUpgrade(arg['upgrade']);
      if(lock)
        toast.success('level upgrade');

      lock=false;
      console.log(arg);
    });

    socket.on(Helper.Listener.Load,(arg)=>{
        Index();
    });
  },[]);

  useEffect(()=>{
    // Boost();
    socket.emit(Helper.Action.Upgrade_data,{token:isLogin});
  },[data]);

  // async function Boost()
  // {
  //   let res=await Booster(isLogin);
  //   if(!res.status)
  //     {
  //      return  setIsLoading(true);
  //     }
     
  //   setBooster(res?.data);
  // }

  async function Index()
  {
    let res = await Dashboard(isLogin);

      if(!res.status)
        {
         return  setIsLoading(true);
        }  
     setData(res?.data); 
  }

function BoosterHandle(val)
{
   if(val?.next_price>data?.coin || lock )
      return false;
   lock=true;

   socket.emit(Helper.Action.Booster_buy,{token:isLogin,data:val});
}
 
 let allTabs = [...document.querySelectorAll('.tab')];
let allTabContent = [...document.querySelectorAll('.tab-content')];

const handleTab = (evt) => {
	allTabContent.forEach(tc => tc.style.display = 'none');
    document.querySelector(`#${evt.target.dataset.linkid}`).style.display = 'block';
	allTabs.forEach(t => t === evt.target ? t.classList.add('active-tab') : t.classList.remove('active-tab'));
}
allTabs.forEach(t => t.addEventListener('click', handleTab));
  
 
function UpgradeHandle(val)
{
  if(val?.next_price>data?.coin || lock)
     return false;
   lock=true;

  socket.emit(Helper.Action.Upgrade_buy,{token:isLogin,data:val}) ; 
}

  return (
    <>     
    <ToastContainer   autoClose={1000} />
      <div className="top_r">
<div className="row text-center mt-4">
      <div className="row_in man_box1 fadeIn">
        <div className="">
        <img src='img/calander.png'></img>
            <p className="new_color">Earn per tap</p>
           <span className="d-inline-flex"> <img className="man_box_coin" src="img/coin.png"/>+{Helper.Number_format(Number(data?.earn_per_tap)) || '1'}</span>
          </div>
      </div>
      <div className="row_in man_box1 fadeIn">
        <div className="">
        <img src='img/el.png'></img>
            <p className="new_color">Coin Level up</p>
            <span className="d-inline-flex"><img className="man_box_coin" src="img/coin.png"/> {Helper.Number_format(Number(data?.coin_level_up)) || '0'}</span> 
          </div>
      </div>
      <div className="row_in man_box1 fadeIn">
        <div className="">
        <img src='img/boost.png'></img>
            <p className="new_color">Earn per hour</p>
            <span className="d-inline-flex"> <img className="man_box_coin" src="img/coin.png"/>+{Helper.Number_format(Number(data?.per_hour)) || '0'}</span>
          </div>
      </div>
  </div>

 

  <h1 className="coin_big text-center  mt-4">  <span className="d-inline-flex aic"><img className="w60" src="img/coin.png"/>{data?.coin || '0'}</span> </h1>
</div><div className='padding_btm'>
  <div className="container">
  <div className="col mb-3 mt-4  fadeIn mx-1"><div className='max_box user_name_top text-center   ttu'>Boost</div></div>
  <div className="row  mt-4">
    {!booster.length?'':booster.map((d,k)=>( 
        <button className='btn bg-transparent row_in p-1  btn-upgrade'  key={k} onClick={() => BoosterHandle(d)} >
    
      <div className="man_box fadeIn">
        <div className="color4 color_css text-center">  <img className="icon_b2" src={`img/${d.image}`}/></div>  
        <h6 className=" mb-1 text-center text_colornew">{d.name}</h6>
          <div className="d-flex mt-2 boder_bt_up">
             <p className="color4 color_css  mb-0">{d.description}</p>
                  <span className="ml-auto colo_coin_up"> <span className="d-inline-flex"> <img className="man_box_coin" src="img/coin.png"/>+{Helper.Number_format(Number(d.reward))}</span></span>
        </div>
       
          <div className="d-flex mt-1">
            <span className="color4 color_css ">Lvl {d.next_level}</span>  <span className={`${data.coin<d.next_price?'text-secondary':''} d-inline-flex ml-auto colo_coin_up `}> <img className="man_box_coin" src="img/coin.png"/>{Helper.Number_format(Number(d.next_price))}</span>
        </div>
        </div>
    </button> 
    ))}
</div>

{!Object.keys(upgrade).length?<Loading/>:(
<div className="wrapper_bx">
  <div className="tab-container">
    <div className="tab active-tab" data-linkid="tab1">Chains</div>
    <div className="tab" data-linkid="tab2">Coins</div>
    <div className="tab" data-linkid="tab3">Exchanges</div>
    <div className="tab" data-linkid="tab4">Swaps</div>
  </div>
   

 {Object.keys(upgrade).map((d,k)=> (
    <div id={`tab${d}`} className={`tab-content ${d==1 && 'active-content p-0'}`}  key={k}>
    <div className="row  mt-2 mb-4 w-100">
 {  upgrade[d].map((d1,k1)=>(
  
 
<a className='btn bg-transparent col-6 p-0 btn-upgrade' key={k1} href={!d1.lock_status?`#${d1?.id}popup`:'#'}  >

<div className="man_box fadeIn bit_coin_bxnewdesign">
   
      <div className="bit_coin_one_desing"> <img className="icon_b2" src={`img/icon/${d1.image}`}/></div>  
      <h4>{d1.name}</h4>
   
      {d1.lock_status?<div>Lock !</div>:   
      <div className='new_profit'>
      <p> {d1?.description || 'Profit per hour!' }</p>
      <span><img className="man_box_coin" src="img/coin.png"/>+ {Helper.Number_format(Number(d1?.next_reward))}</span>
    </div>
      
    
  }

  {d1.lock_status?d1.lock_type==1?<div className="d-flex mt-1 justify-content-center"> <span className="color4 color_css text-center">  {d1?.condition_upgrade_name}  Lvl {d1?.condition_upgrade_level}</span></div>:<div className="d-flex mt-1 justify-content-center"> <span className="color4 color_css text-center"> Invite {d1?.condition_upgrade_level} Friends</span></div>:

  <div className='new_profit_right'>
  <p> Lvl {d1?.next_level || 1}</p>
  <span><img className="man_box_coin" src="img/coin.png"/>{Helper.Number_format(Number(d1?.next_price)) || Helper.Number_format(Number(d1?.intial_price)) || '...'}</span>
  </div>}

  </div>

  <div id={!d1.lock_status?`${d1?.id}popup`:'#'} className='modal ' >
  <div className='modal__content'>
          <div className='daily_reward'>
          <div className='daly_bx'> <img className="" src={`img/icon/${d1.image}`}/></div>
      <h2>{d1.name}</h2>
      <div className='coin_popup'>
      <img className="man_box_coin" src="img/coin.png"/>+ {Helper.Number_format(Number(d1?.next_reward))} per hour
      </div>
      <div className='coin_popup'>
      <img className="man_box_coin" src="img/coin.png"/>{Helper.Number_format(Number(d1?.next_price)) || Helper.Number_format(Number(d1?.intial_price)) || '...'}
      </div>
      <div className='day_list'>
         
            
              <div className='come_back_tomorrow_btn'>
          <button className='come_back_tomorrow'   onClick={()=>UpgradeHandle(d1)} disabled={d1.lock_status} > upgrade </button>
        </div>
            </div>
    </div>
          <a href='#' className='modal__close'>&times;</a> </div>
</div>
  </a>
    
  
   ))}
   </div>
  
    </div>
 ))}
 
</div> )}

     
<div className='padding_btm'></div>

</div>
</div>

</>

  )
}

export default Upgrade