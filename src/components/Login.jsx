import React, { useState } from 'react'
import '../assets/styles/style.css';
import { Form, Input } from 'antd';
import Password from 'antd/es/input/Password';
import { httpReq } from '../services/HttpRequests';

const Login = () => {
  let [email , setEmail] = useState()
  let [password , setPassword] = useState()
  const formHadel =async (e) =>{
e.preventDefault()
let values = {
  email : email,
  password : password
}
let data =await httpReq("/login")
  }
  return (
    <div className='login'>
      <h2>login</h2>
      <form className='frm' onSubmit={formHadel}>
        <Input placeholder="email" variant="underlined" type='email'  onChange={(e) => setEmail(e.target.value)}/>
        <Input placeholder="password" variant="underlined" type='Password'  onChange={(e) => setPassword(e.target.value)}/>
        <input type="submit" className='submit'/>
      </form>
    </div>
  )
}

export default Login
