import '../public/css/loading.css'
import '../public/css/style.css'
import Footer from './Components/layouts/Footer'
import Topbar from './Components/layouts/Topbar'
import Index from './Components/pages/Index'
import Upgrade from './Components/pages/Upgrade'
import Friends from './Components/pages/Friends'
import Airdrop from './Components/pages/Airdrop'
import Earn from './Components/pages/Earn'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './Components/layouts/Layout'
import {useEffect} from 'react'


function App() {
  useEffect(() => {
    // This will request full screen when the component mounts
//     document.documentElement.requestFullscreen().catch(err => {
//       console.log(err);
//     });
//     document.addEventListener('dblclick', function(event) {
//       event.preventDefault();
//   });
//   document.addEventListener('touchmove', function(event) {
//     if (event.scale !== 1) {
//         event.preventDefault();
//     }
// }, { passive: false });
document.addEventListener('touchstart', function(event) {
  if (event.touches.length > 1) {
      event.preventDefault();
  }
}, { passive: false });

document.addEventListener('dblclick', function(event) {
  event.preventDefault();
});


document.addEventListener('gesturestart', function(event) {
  event.preventDefault();
});

document.addEventListener('gesturechange', function(event) {
  event.preventDefault();
});

document.addEventListener('gestureend', function(event) {
  event.preventDefault();
});
  }, [])
  return (
    <>
      {/* <Topbar/> */}
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Layout><Index /></Layout>} />
          <Route path='/upgrade' element={<Layout><Upgrade /></Layout>} />
          <Route path='/earn' element={<Layout><Earn /></Layout>} />
          <Route path='/friends' element={<Layout><Friends /></Layout>} />
          <Route path='/airdrop' element={<Layout><Airdrop /></Layout>} />
        </Routes>
      </BrowserRouter>


    </>
  )
}

export default App
