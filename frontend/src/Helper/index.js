 const Helper={
     Action:{
        Dashboard:"DASHBOARD",
        Coin_add:'COIN_ADD',
        Upgrade_data:'UPGRADE_DATA',
        Booster_buy:'BOOSTER_BUY',
        Upgrade_buy:'UPGRADE_BUY'
        
     },
     Listener:{
        Token_error:"TOKEN_ERROR",
        Dashboard_data:"DASHBOARD_DATA",
        Upgrade_data:'UPGRADE_DATA',
        Load:'LOAD_DATA'
     },
     Number_format:function (amount) {
      if (amount >= 1000000000000) {
        // Format in trillions
        return (amount / 1000000000000).toFixed(1) + ' T';
      } else if (amount >= 1000000000) {
        // Format in billions
        return (amount / 1000000000).toFixed(1) + ' B';
      } else if (amount >= 1000000) {
        // Format in millions
        return (amount / 1000000).toFixed(1) + ' M';
      } else if (amount >= 1000) {
        // Format in thousands
        return (amount / 1000).toFixed(1) + ' K';
      } else {
        // Format in raw amount
        return amount.toString();
      }
    }
 }

 export default Helper;