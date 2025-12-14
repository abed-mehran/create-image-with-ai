import React, { useState } from 'react'
import '../assets/styles/style.css';
import { Form, Input } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import { httpReq } from '../services/HttpRequests';

const Login = () => {
  let [email, setEmail] = useState()
  let [password, setPassword] = useState()
  let gate = useNavigate()
  const formHadel = async (e) => {
    e.preventDefault()
    try {
      let values = {
        email: email,
        password: password
      }
      let data = await httpReq.post("/login", values)
      gate("/", { state: data.data.userId })
localStorage.setItem("token" , data.data.token)
    } catch (error) {
    }
  }
  return (
    <div className='login'>
      <h2>sign in</h2>
      <form className='frm' onSubmit={formHadel}>
        <Input placeholder="email" variant="underlined" type='email' onChange={(e) => setEmail(e.target.value)} />
        <Input placeholder="password" variant="underlined" type='Password' onChange={(e) => setPassword(e.target.value)} />
        <Link to='/register'>sign up</Link>
        <input type="submit" className='submit' />
      </form>
    </div>
  )
}

export default Login
