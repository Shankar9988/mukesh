import React from 'react'
import { Link, useLocation } from 'react-router-dom'


const Footer = () => {
   const {pathname}= useLocation();
  
  return (
   
    <div className="d-flex mt-2 footer_manu">
 
        <Link to={'/'} className={`w100 ${pathname=='/' && 'active'} tossing `} >
        <img src="img/grind.png"/>
       <span>Play</span>
        </Link>
    <Link to={'/upgrade'} className={`w100 ${pathname=='/upgrade' && 'active'} tossing`}> 
       <img src="img/upgrade.png"/>
       <span>Upgrade</span>
       </Link >
    <Link to={'/friends'} className={`w100 ${pathname=='/friends' && 'active'} tossing`}>
       <img src="img/friends.png"/>
       <span>Friends</span>
       </Link >
    <Link to={'/earn'} className={`w100 ${pathname=='/earn' && 'active'} tossing`}>
       <img src="img/earn.png"/>
       <span>Earn</span>
       </Link >
    <Link to={'/airdrop'} className={`w100 ${pathname=='/airdrop' && 'active '} tossing`}> 
       <img src="img/gift.png"/>
       <span>Airdrop</span>  
       </Link >
      
       
 </div> 
 


  )
}

export default Footer