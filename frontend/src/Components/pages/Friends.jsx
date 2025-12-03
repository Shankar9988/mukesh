import React, { useRef, useState ,useEffect, useContext } from 'react'
import { Context } from '../../Context/AuthContext';
import { Friend } from '../../apis/friends';
import Helper from '../../Helper';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
const Friends = () => {

  const spanRef = useRef(null);
  const {isLogin,setIsLoading}=useContext(Context);
  const[data,setData]=useState({});

  useEffect(()=>{
   async function Index()
   {
    let res= await Friend(isLogin);
     
    console.log(res);

    if(!res.status)
    {
      return setIsLoading(true);
    }

    setData(res.data);

   }
   Index();
  },[]);

  const copyText = () => {
   
    spanRef.current.style.display = 'inline';
    const range = document.createRange();
    range.selectNode(spanRef.current);
    window.getSelection().removeAllRanges(); // Clear previous selections
    window.getSelection().addRange(range);
    document.execCommand('copy');
    toast.success('Link copied.');
    console.log('Copied text:', spanRef.current.innerText);
    window.getSelection().removeAllRanges();
    spanRef.current.style.display = 'none';
  };
  return (
   <> 
    <ToastContainer   autoClose={1000} />
   <div className="top_r mb-3">
    <h2 className="user_name_top text-center mb-0 mt-3 ">Invite Friends!</h2>
    <p className="text-center mb-2 ">You and your friend will receive bonuses</p>
    </div>
    <div className="container">
    <h2 className="user_name_top text-center my-4 ttu ">Bonuses</h2>
 
        <div className="mb-2">
            <div className="man_box fadeIn" >
            <div className="d-flex ">
             <span> <img className="gift_icon" src="img/gift2.png"/></span>  
             <span>  <p className="mb-05">Invite a friend</p>
           <span className="d-inline-flex"> <img className="man_box_coin" src="img/coin.png"/>+ {Helper.Number_format(Number(data?.invite_bonus)) || '...'} for you and your friend!</span>
             </span> 
          </div>
        </div>
    </div>
    <div className="mb-2">
        <div className="man_box fadeIn">
        <div className="d-flex ">
         <span> <img className="gift_icon" src="img/gift2.png"/></span>  
         <span>  <p className="mb-05 ">Invite a friend with Telegram premium </p>
       <span className="d-inline-flex"> <img className="man_box_coin" src="img/coin.png"/>+{Helper.Number_format(Number('25000'))} for you and your friend!</span>
         </span> 
      </div>
    </div>
</div>
{!data?.friends?.length ?<p className="text-center my-4">You haven't invited anyone yet</p>:<h2 className='user_name_top text-center my-4'> {data?.friends?.length} Friends</h2>}

{data?.friends?.map((v,i)=>(
<div className="man_box fadeIn" key={i}>
<div className="row ">
<div className="col-8">
     <p className='m-0 mb-1'> <span style={{fontWeight:500}}>{v.username}</span> ({v.rank_name} lvl {v.rank_level})</p>
     <p><img className="man_box_coin" src="img/coin.png"/> {Helper.Number_format(Number(v.coin))}</p>
  </div>
<div className="col-4 text-center" style={{alignSelf:'center'}}>  <p><img className="man_box_coin mt-0" src="img/coin.png"/>{Helper.Number_format(Number(v.rank_coin))}</p></div>
</div>
</div>))}

      

        <div className="d-flex mt-8">
           
             <span ref={spanRef} style={{ display: 'none' }}>
              {data?.referral_link || 'link'}
          </span>
          <div className='frd_button'>
            <button className=' press-effect btn-f text-white slideUp w100' style={{fontWeight:'normal'}} onClick={()=> window.open(`https://t.me/share/url?url=${data?.referral_link}&text=Let%27s%20play%20together%2C%20become%20the%20biggest%20Nutro%20Coin%20and%20mine%20for%20a%20token%20airdrop%21%20%F0%9F%94%A5%20`, '_blank')}>Invite a friend</button>
            <button className="  btm_copy press-effect slideUp w100" onClick={copyText}><img src='img/copy.png'/></button>
          </div>
           
         </div>
      </div>  <div className='padding_btm'></div>
   </>
  )
}

export default Friends