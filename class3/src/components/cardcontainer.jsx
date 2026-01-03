import React from 'react';
// We don't need to import index.css here if it's imported in main.jsx, 
// but standard practice often imports component-specific css. 
// Since your main.jsx imports index.css, this is fine.

const CardContainer = () => {
    const profiles = [
        {
            name: "Aarav Mehta",
            username: "@aarav.codes",
            description: "Frontend developer building clean UI with React & Tailwind",
            mediaCount: 187,
            followers: "12.8K",
            following: 342,
            profileimg:'https://images.unsplash.com/photo-1609505848912-b7c3b8b4beda?q=80&w=1065&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            img: 'https://images.unsplash.com/photo-1644469709847-454ef12d5144?q=80&w=1738&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        },
        {
            name: "Neha Sharma",
            username: "@neha.designs",
            description: "UI/UX designer focused on minimal and accessible interfaces",
            mediaCount: 96,
            followers: "8.4K",
            following: 210,
            profileimg:'https://images.pexels.com/photos/2681751/pexels-photo-2681751.jpeg',
            img: 'https://images.unsplash.com/photo-1671740911645-4fb7929f7caf?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        },
        {
            name: "Rohan Verma",
            username: "@rohan.dev",
            description: "Full-stack developer | MERN | Open source contributor",
            mediaCount: 254,
            followers: "21.3K",
            following: 489,
            profileimg:'https://images.unsplash.com/photo-1611042553484-d61f84d22784?q=80&w=1064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            img: 'https://images.unsplash.com/photo-1642115009616-c94fca8cf038?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        },
        {
            name: "Isha Kapoor",
            username: "@isha.creates",
            description: "Content creator sharing design tips & daily inspiration",
            mediaCount: 132,
            followers: "15.6K",
            following: 301,
            profileimg:'https://images.unsplash.com/photo-1627292441194-0280c19e74e4?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            img: 'https://images.unsplash.com/photo-1614430440602-6d11323cdc75?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        },
        {
            name: "Kabir Singh",
            username: "@kabir.ui",
            description: "Visual designer exploring typography and motion design",
            mediaCount: 78,
            followers: "6.9K",
            following: 154,
            profileimg:'https://images.unsplash.com/photo-1495385794356-15371f348c31?q=80&w=970&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            img: 'https://images.unsplash.com/photo-1598916451261-c8f1d61d24a2?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        },
    ];

    return (
        <div className="card-container">
            {profiles.map((elem, index) => {
                return (
                    <div className="card" key={index}>
                        <div className="img" style={{ backgroundImage: `url(${elem.img})` }}></div>
                        
                        <div className="info">
                            <div className="profileimg">
                                <img src={elem.profileimg} alt={elem.username} />
                            </div>
                            
                            <div className="profileidentity">
                                <h2>{elem.name}</h2>
                                <p className="handle">{elem.username}</p>
                            </div>
                            
                            <div className="profiledesc">
                                <p>{elem.description}</p>
                            </div>
                            
                            <div className="count">
                                <div className="stat">
                                    <span className="stat-value">{elem.mediaCount}</span>
                                    <span className="stat-label">Media</span>
                                </div>
                                <div className="stat">
                                    <span className="stat-value">{elem.followers}</span>
                                    <span className="stat-label">Followers</span>
                                </div>
                                <div className="stat">
                                    <span className="stat-value">{elem.following}</span>
                                    <span className="stat-label">Following</span>
                                </div>
                            </div>

                            <button className="btn">Follow</button>
                        </div>
                    </div>
                )
            })}
        </div>
    );
};

export default CardContainer;