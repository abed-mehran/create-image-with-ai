import React, { useEffect, useState } from 'react'
import { useNavigate , useLocation, data } from 'react-router-dom'
import Chat from '../components/Chat'
import Navbor from '../components/Navbor'
import { httpReq } from '../services/HttpRequests'
const Home = () => {
  let gate = useNavigate()
    let loc = useLocation();
    let userId =loc.state
    useEffect(() => {
      let token = localStorage.getItem("token")
      if (!token) {
        gate("/login")
      }
  }, [])
  return (
    <div className='home'>
      <Chat />
      <Navbor userId={userId}/>
    </div>
  )
}

export default Home
