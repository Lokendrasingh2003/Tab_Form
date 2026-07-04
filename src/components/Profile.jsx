import React from 'react'
import Home from './Home'

const Profile = ({data,setData,error}) => {
    
  return (
    <div style={{display:"flex",flexDirection:"column",width:"300px",marginTop:"20px", marginBottom:"20px"}}>
        <div style={{marginBottom:"10px"}}>
            <label style={{display:"block",marginBottom:"5px"}} htmlFor="name">Name:</label>
        <input type="text" placeholder='Enter your name' value={data.name} onChange={(e)=>setData({...data, name: e.target.value})}/>
        {error.name && <p style={{color:"red"}}>{error.name}</p>}

        </div>
        <div>
            <label style={{display:"block",marginBottom:"5px"}} htmlFor="email">Email:</label>
        <input type="email" placeholder='Enter your email' value={data.email} onChange={(e)=>setData({...data, email: e.target.value})}/>
        {error.email && <p style={{color:"red"}}>{error.email}</p>}
        </div>
        

    </div>
  )
}

export default Profile