import React from 'react'
import Footer from './Footer'
import AuthContext from '../../Context/AuthContext'
import AuthCheck from '../../Middleware/AuthCheck'
import SocketContext from '../../Context/SocketContext'

const Layout = ({ children }) => {
  return (
    <>
      <AuthContext>
        <AuthCheck>
          <SocketContext>
            {children}
            <Footer />
          </SocketContext>
        </AuthCheck>
      </AuthContext>
    </>
  )
}

export default Layout