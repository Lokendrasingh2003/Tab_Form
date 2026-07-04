import React from 'react'
import Home from './Home'

const Setting = ({data,setData}) => {
  return (
    <div style={{display:"flex",flexDirection:"column",width:"300px",marginTop:"20px", marginBottom:"20px"}}>
        <label><input type='radio' name='setting' value="dark" checked={data.setting==="dark"} onChange={(e)=>setData({...data,setting:e.target.value})}/>Dark</label>
        <label><input type='radio' name='setting' value="light" checked={data.setting==="light"} onChange={(e)=>setData({...data,setting:e.target.value})}/>Light</label>
    </div>
  )
}

export default Setting