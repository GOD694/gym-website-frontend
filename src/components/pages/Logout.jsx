import React, { useEffect } from 'react'
import { useAuth } from '../store/Auth'
import { useNavigate } from 'react-router-dom'

const Logout = () => {

const {userLogout} = useAuth()
const navigate = useNavigate()

    useEffect(()=>{
        userLogout()
        navigate("/login")
        
    },[])
  return (
    <div >Logout......</div>
  )
}

export default Logout