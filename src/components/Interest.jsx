import React, { useState } from 'react'
import Home from './Home'

const Interest = ({data,setData,error}) => {
    const handleHobbyChange = (event) => {
        const {value,checked} = event.target;
        if(checked){
            setData({...data, hobbies: [...data.hobbies, value]})
        }
        else{
            setData({...data,hobbies:data.hobbies.filter((hobby)=>hobby!==value)})
        }

    }
  return (
    <div style={{display:"flex",flexDirection:"column",width:"300px",marginTop:"20px", marginBottom:"20px"}}>
        <label> <input type='checkbox' value="cricket" checked={data.hobbies.includes("cricket")} onChange={handleHobbyChange}/>Cricket</label>
        <label><input type='checkbox' value="football" checked={data.hobbies.includes("football")} onChange={handleHobbyChange}/>Football  </label>
        <label><input type='checkbox' value="tennis" checked={data.hobbies.includes("tennis")} onChange={handleHobbyChange}/>Tennis  </label>
        {error.hobbies && <p style={{color:"red"}}>{error.hobbies}</p>}

    </div>
  )
}

export default Interest