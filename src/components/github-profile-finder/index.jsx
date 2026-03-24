import { useEffect } from "react";
import { useState } from "react";
import './styles.css'
import User from "./user";

export default function GithubProfileFinder() {
    const [userName, setUserName] = useState('MuhammadMagdyy');
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [theme, setTheme] = useState('light');
    
    function toggleTheme() {
        setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
    }
    
    async function fetchGithubUserData() {
        setLoading(true);
        const res = await fetch(`https://api.github.com/users/${userName}`);
        const data = await res.json();
        if(data)
        {
            setUserData(data);
            setLoading(false);
        }
        console.log(data);
    }

    function handleSubmit() {}
    useEffect(()=>{
        fetchGithubUserData();
    }, []);
    if(loading){
        return(
            <h1>Loading...</h1>
        );
    }

    return(
        <div className={`github-profile-container ${theme}`}>
            <h1 className="app-title">GitHub Profile Finder</h1>
            <p className="app-subtitle">Quickly view GitHub user stats with a clean minimal interface</p>
            <div className="input-wrapper">
                <input 
                name="search-by-username"
                type="text"
                placeholder="Search Github Username..."
                value={userName}
                onChange={(event)=>setUserName(event.target.value)}
                />
                <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle light dark mode">
                    {theme === 'light' ? '🌙' : '☀️'}
                </button>
                <button onClick={handleSubmit}>Search</button>
            </div>
            {
                userData !== null ? <User user={userData} /> : <h1>No User Found</h1>
            }
        </div>
    );
}