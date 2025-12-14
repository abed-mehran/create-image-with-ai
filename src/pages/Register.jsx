import React, { useState } from 'react'
import { Form, Input } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import { httpReq } from '../services/HttpRequests';
const Register = () => {
  let [fName, setfName] = useState()
  let [lName, setlName] = useState()
  let [email, setEmail] = useState()
  let [mobile, setMobile] = useState()
  let [password, setPassword] = useState()
  let [image, setImage] = useState()
  let [title, setTitle] = useState()
  let [skills, setSkills] = useState()
    let gate = useNavigate()
    const formHadel = async (e) => {
    e.preventDefault()
    try {
      
      let values = {
        fName: fName,
        lName: lName,
        email: email,
        mobile: mobile,
        password: password,
        image: image,
        title: title,
        skills: skills
      }
      let data =await httpReq.post("/signup" , values)
gate("/login")
    } catch (error) {
      
    }
  }
  return (
    <div className='register'>
      <h2>sign up</h2>
      <form className='frm' onSubmit={formHadel}>
        <Input placeholder="fName" variant="underlined" type='text' onChange={(e) => setfName(e.target.value)} />
        <Input placeholder="lName" variant="underlined" type='text' onChange={(e) => setlName(e.target.value)} />
        <Input placeholder="email" variant="underlined" type='email' onChange={(e) => setEmail(e.target.value)} />
        <Input placeholder="mobile" variant="underlined" type='number' onChange={(e) => setMobile(e.target.value)} />
        <Input placeholder="password" variant="underlined" type='password' onChange={(e) => setPassword(e.target.value)} />
        <Input placeholder="image" variant="underlined" type='url' onChange={(e) => setImage(e.target.value)} />
        <Input placeholder="title" variant="underlined" type='text' onChange={(e) => setTitle(e.target.value)} />
        <Input placeholder="skills" variant="underlined" type='text' onChange={(e) => setSkills(e.target.value)} />
        <Link to='/login'>sign in</Link>
        <input type="submit" className='submit' />
      </form>
    </div>
  )
}

export default Register
