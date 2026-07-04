import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Interest from './Interest';
import Setting from './Setting';
import Profile from './Profile';

const Home = () => {
    const [activeTab, setActiveTab] = useState(0)
    const [error, setError] = useState({})
    const [data, setData] = useState({
        name: "",
        email: "",
        hobbies: "",
        setting: "",
    })
    const tabs = [
        {
            name: "Profile",
            component: <Profile data={data} setData={setData} error={error} />,
            validate: () => {
                const err = {}
                if (data.name.trim() === "") {
                    err.name = "Name is required"
                }
                if (data.email.trim() === "") {
                    err.email = "Email is required"
                }
                if (!data.email.includes("@")) {
                    err.email = "Email is invalid"
                }
                setError(err)
                return err.name || err.email ? false : true
            }
        },
        {
            name: "Interest",
            component: <Interest data={data} setData={setData} error={error} />,
            validate: () => {
                const err = {}
                if (data.hobbies.length === 0) {
                    err.hobbies = "At least one hobby is required"
                }
                setError(err)
                return err.hobbies ? false : true
            }
        },
        {
            name: "Setting",
            component: <Setting data={data} setData={setData} />
        }

    ]
    const presentActiveComponent = tabs[activeTab].component;
    const handleSubmit = () => {
        console.log(data);
        setData({
            name: "",
            email: "",
            hobbies: "",
            setting: "",
        })
        setActiveTab(0)
    }
    const handleNextTab = () => {
        if (tabs[activeTab].validate()) {
            setActiveTab(activeTab + 1)
        }

    }
    const handlePriviousTab = () => {
        setActiveTab(activeTab - 1)
    }


    return (
        <div style={{ width: "400px", height: "400px", border: "1px solid black", padding: "20px",boxShadow:"0px 0px 10px rgba(0,0,0,0.1)" }}>
            {tabs.map((tab, index) => (
                <div key={index} onClick={() => setActiveTab(index)} style={{ display: "inline-block", marginRight: "10px", cursor: "pointer", borderBottom: activeTab === index ? "2px solid black" : "none" }}>
                    {tab.name}
                </div>
            ))}
            <div>
                {presentActiveComponent}
            </div>
            <div style={{ display: "flex", gap:"10px", marginTop: "20px" }}>
                {activeTab === 0 && <button onClick={handleNextTab}>Next</button>}
                {activeTab > 0 && activeTab < tabs.length - 1 && <button onClick={handlePriviousTab}>Previous</button>}
                {activeTab > 0 && activeTab < tabs.length - 1 && <button onClick={handleNextTab}>Next</button>}

                {activeTab === tabs.length - 1 && <button onClick={handleSubmit}>Submit</button>}
            </div>
        </div>
    )
}

export default Home