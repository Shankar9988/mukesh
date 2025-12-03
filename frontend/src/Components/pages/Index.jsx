import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Context } from '../../Context/AuthContext';
import { Dashboard } from '../../apis/dashboard';
import { Baseurl } from '../../apis';
import Loading from './Loading';
import { SocketioContext } from '../../Context/SocketContext';
import Helper from '../../Helper';



const Index = () => {
  const { socket, socketData } = useContext(SocketioContext);
  const { user, isLogin, setIsLoading } = useContext(Context);
  const [coin, setCoin] = useState('...');
  const [maxEnergy, setMaxEnergy] = useState('...');
  const [energy, setEnergy] = useState(maxEnergy);
  const [userData, setUserData] = useState({});
  const [bar, setBar] = useState(0);
  const [perClick, setPerClick] = useState(1);
const [display,setDisplay]=useState('d-none');

  function Handle(event) {
    if (energy > 0) {
      setCoin(coin + perClick);
      setEnergy(energy - 1);


      // var character = document.querySelector('.character');
      // character.classList.add('fadeOut');

      var popup = document.createElement('div');
      popup.classList.add('popup');
      popup.classList.add('fadeIn');
      popup.classList.add('boxUp');
      popup.classList.add('tossing');
      popup.style.left = (event.clientX - 20) + 'px';
      popup.style.top = (event.clientY - 50) + 'px';
      popup.style.position='absolute';
      popup.innerHTML = '<img src="img/coin.png" style="max-width: 40px;" alt="Coin"> <B>+' + perClick + '</B>';
      document.body.appendChild(popup);
      // setDisplay('');
      socket.emit(Helper.Action.Coin_add, socketData);
      // setTimeout(()=>setDisplay('d-none'),600)
      setTimeout(function() {
        popup.remove();
        // character.classList.remove('fadeOut');
    }, 500);
    }
  }


  
  function handleTouchInteraction(event) {
    event.preventDefault();
    Array.from(event.changedTouches).forEach(touch => {
        Handle({
            clientX: touch.clientX,
            clientY: touch.clientY,
            preventDefault: () => {},
            stopPropagation: () => {}
        });
    });
}



  useEffect(() => {

    const interval = setTimeout(() => {
      if (energy < maxEnergy) {

        setEnergy(prevEnergy => prevEnergy + 1);
      }
    }, 1000);

    return () => clearTimeout(interval);
  }, [energy, maxEnergy]);

  useEffect(() => {
    Index();
    socket.on(Helper.Listener.Dashboard_data, (arg) => {

      Index();
    });
  }, []);

  async function Index() {
    let res = await Dashboard(isLogin);
 
    if (!res.status) {
      setIsLoading(true);
    }
    else{
           console.log(res);
      if(res?.data?.per_hour_income>0)
    document.getElementById('pop').click();

      setCoin(res?.data?.coin);
      setMaxEnergy(res?.data?.booster);
      setEnergy(res?.data?.energy);
      setUserData({
        earn_per_tap: res?.data?.earn_per_tap,
        per_hour: res?.data?.per_hour,
        rank_name: res?.data?.rank_name,
        rank_level: res?.data?.rank_level,
        coin_level_up: res?.data?.coin_level_up,
        per_hour_income:res?.data?.per_hour_income
      });

      setBar(barPercent(res?.data?.coin, res?.data?.coin_level_up));
      setPerClick(res?.data?.earn_per_tap);
    }
  }

  useEffect(() => {
    if (userData.coin_level_up)
      setBar(barPercent(coin, userData.coin_level_up));
  }, [coin])

  function barPercent(coin, level_coin) {
    return ((Number(coin) / Number(level_coin)) * 100).toFixed(2);
  }


  
  return (
    <>
      <div className='bg_color_new'>
      <div className="top_r">
     
        <h2 className="user_name_top text-center mb-3 mt-3 slideDown" >
          {user?.username}
        </h2>
        <div className="row text-center">
          <div className="row_in man_box1 fadeIn" >
          <div className="">
            <img src='img/calander.png'></img>
              <p className="new_color">Earn per tap</p>
             <span className="d-inline-flex coin_size"> <img className="man_box_coin" src="img/coin.png"/>+{Helper.Number_format(Number(userData?.earn_per_tap)) || '...'}</span>
            </div>
          </div>
          <div className="row_in man_box1 fadeIn">
          <div className="">
          <img src='img/el.png'></img>
              <p className="new_color" >Coin Level up</p>
              <span className="d-inline-flex coin_size"><img className="man_box_coin" src="img/coin.png"/> {Helper.Number_format(Number(userData?.coin_level_up))|| '0'}</span> 
            </div>
          </div>
          <div className="row_in man_box1 fadeIn">
          <div className="">
          <img src='img/boost.png'></img>
              <p className="new_color">Earn per hour</p>
              <span className="d-inline-flex coin_size"> <img className="man_box_coin" src="img/coin.png"/>+{Helper.Number_format(Number(userData?.per_hour)) || '0'}</span>
            </div>
          </div>
        </div>
       

        <h1 className="coin_big text-center fadeIn mt-4">  <span className="d-inline-flex aic justify-content-center"><img className=" me-2" src="img/coin.png" style={{ maxWidth: '10%' }} /> {coin}</span> </h1>
      </div>
      {/* <Loading /> */}
      <div className="container">
        
      <span className={display+' fadeOut font_clss tossing'}><div id="scroll-text"> +{perClick} </div></span>
        <div className="big_m_img text-center ">
          <button className="btn bg-transparent  button-3 character   clicl_toef "  onTouchStart={ handleTouchInteraction}><img className="img_re" src="img/m1.png" /></button>
        </div>
        <div className="d-flex mt-2 level_home">
          <span>{`${userData?.rank_name || '...'} >`}</span>
          <span className="ml-auto">Level {userData?.rank_level || '0'}/10</span>
        </div>

        <div className="prograss mt-2 slideLeft">  <div className="prograss_in" style={{ width: `${bar}%` }} ></div></div>

        <div className="d-flex mt-2 slideLeft">
          <Link to='/upgrade' className="d-inline-flex aic text-white text-decoration-none"> <span ><img className="bost_img" src="img/el.png" /> {energy}/{maxEnergy}</span> </Link>
          <Link to='/upgrade' className="ml-auto d-inline-flex aic text-white text-decoration-none"><span > <img className="bost_img" src="img/boost.png" /> Boost</span> </Link>
        </div>
 
      </div>
      <div className='padding_home'></div>
      </div>
       
      <div id='hourly_income_modal' className='modal ' >
  <div className='modal__content'>
          <div className='daily_reward'>
     
      <h2>Hourly income</h2>
      <h4><img className="" src="img/coin.png"/>{userData?.per_hour_income || 0}</h4>
      <div className='hourly_income_modal_iconimg'>
        <img src='img/hourly_income_modal_icon.png'></img>
      </div>
      <div className='btm_clam'>
      <button onClick={()=> window.location.href=window.location.origin+'#'} >CLAIM</button></div>
      </div> <a href='#' className='modal__close'> &times; </a>
    </div>
        
</div>
     
    <a href='#hourly_income_modal' id="pop" style={{visibility:'hidden'}}> popup</a>
    </>
  )
}

export default Index