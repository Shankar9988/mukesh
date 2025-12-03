import React from 'react'

const Topbar = () => {
  return (
    <div className="top_r">
      <h2 className="user_name_top text-center mb-4 mt-4">Suresh</h2>
      <div className="row text-center">
        <div className="row_in man_box1">
          <div className="">
            <h5 className="color1">Earn per tap</h5>
            <span className="d-inline-flex"> <img className="man_box_coin" src="img/coin.png" />+3</span>
          </div>
        </div>
        <div className="row_in man_box1">
          <div className="">
            <h5 className="color2">Coin to Level up</h5>
            <span className="d-inline-flex"><img className="man_box_coin" src="img/coin.png" /> 25K</span>
          </div>
        </div>
        <div className="row_in">
          <div className="">
            <h5 className="color3">Earn per tap</h5>
            <span className="d-inline-flex"> <img className="man_box_coin" src="img/coin.png" />+30</span>
          </div>
        </div>
      </div>


      <h1 className="coin_big text-center  mt-4">  <span className="d-inline-flex aic"><img className="w60" src="img/coin.png" /> 1600</span> </h1>
    </div>
  )
}

export default Topbar