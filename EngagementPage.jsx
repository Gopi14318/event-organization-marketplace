import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // useNavigate for the 'View Demo' redirect

// Image List (References assets assumed to be in the public/assets folder)
const imageList = [
    { src: 'assets/engagement_ring_shot.jpg', alt: 'Engagement Ring', className: 'bg-img-1' },
    { src: 'assets/couple_posing.jpg', alt: 'Couple Posing', className: 'bg-img-2' },
    { src: 'assets/venue_setup.jpg', alt: 'Engagement Venue', className: 'bg-img-3' },
    { src: 'assets/candid_moment.jpg', alt: 'Candid Moment', className: 'bg-img-4' },
    { src: 'assets/rings_closeup.jpg', alt: 'Rings Closeup', className: 'bg-img-5' },
    { src: 'assets/dance_shot.jpg', alt: 'Engagement Dance', className: 'bg-img-6' },
    { src: 'assets/cake_cutting.jpg', alt: 'Cake Cutting', className: 'bg-img-7' },
    { src: 'assets/guests_cheering.jpg', alt: 'Guests Cheering', className: 'bg-img-8' },
    { src: 'assets/lights_decor.jpg', alt: 'Venue Lights', className: 'bg-img-9' },
    { src: 'assets/proposal_shot.jpg', alt: 'Proposal Moment', className: 'bg-img-10' },
    { src: 'assets/outdoor_shoot.jpg', alt: 'Outdoor Shoot', className: 'bg-img-11' },
    { src: 'assets/mandap_decor.jpg', alt: 'Small Mandap', className: 'bg-img-12' },
    { src: 'assets/haldi_details.jpg', alt: 'Haldi Details', className: 'bg-img-13' },
    { src: 'assets/couple_walking.jpg', alt: 'Couple Walking', className: 'bg-img-14' },
];

// Studio Data
const studioList = [
    { name: 'Studio 1: Royal Frames', desc: 'Specializes in cinematic and drone coverage.' },
    { name: 'Studio 2: Candid Crew', desc: 'Focuses on natural, unposed, and documentary style photography.' },
    { name: 'Studio 3: Lens Masters', desc: 'Known for high-quality albums and fast delivery.' },
    { name: 'Studio 4: The Vows', desc: 'Premium packages including pre-engagement shoots.' },
    { name: 'Studio 5: Dream Catchers', desc: 'Creative destination wedding photography experts.' },
    { name: 'Studio 6: Elegant Edits', desc: 'Modern editing style with sophisticated color grading.' },
    { name: 'Studio 7: Film Factory', desc: 'Specializes only in cinematic 4K video productions.' },
    { name: 'Studio 8: Album Art', desc: 'Highly experienced in traditional photography styles.' },
    { name: 'Studio 9: Quick Click', desc: 'Budget-friendly options with customizable packages.' },
    { name: 'Studio 10: Golden Hour', desc: 'Best rated for lighting and magical evening shots.' },
];

const EngagementPage = () => {
    const navigate = useNavigate();
    
    // State for Image Animation Classes (Reusing Logic)
    const [animationClasses, setAnimationClasses] = useState({
        popIn: false,
        unblur: false,
    });
    
    // State for Studio List Visibility (Toggle Logic)
    const [isListVisible, setIsListVisible] = useState(false);
    
    // State for Search Bar input
    const [searchTerm, setSearchTerm] = useState('');

    // --- Image Pop-in and Blur Animation Logic (useEffect) ---
    useEffect(() => {
        const BLUR_DELAY_MS = 3000; 
        setAnimationClasses({ popIn: true, unblur: true });

        const timer = setTimeout(() => {
            setAnimationClasses(prev => ({ ...prev, unblur: false }));
        }, BLUR_DELAY_MS);

        return () => clearTimeout(timer);
    }, []); 

    // Event Handler for the Studio List Toggle Button
    const handleToggleList = () => {
        setIsListVisible(prev => !prev); // Toggle the state
    };

    // Event Handler for 'View Demo' button click
    const handleViewDemo = (studioName) => {
        // Redirects to /demo route, passing the studio name as a query parameter
        navigate(`/demo?studio=${encodeURIComponent(studioName)}`);
    };


    // Determine the class names for the image animation
    const imageBaseClass = "bg-image";
    const popInClass = animationClasses.popIn ? "image-pop-in" : "";
    const unblurClass = animationClasses.unblur ? "unblur-on-load" : "";

    return (
        <> 
            <div id="homeBackground">
                {/* Rendering the Image Collage */}
                {imageList.map((image, index) => (
                    <img 
                        key={index} 
                        // Using the public path for assets/
                        src={image.src} 
                        alt={image.alt} 
                        className={`${imageBaseClass} ${image.className} ${popInClass} ${unblurClass}`}
                    />
                ))}
            </div>

            <div id="content-overlay">
                
                <header>
                    <h1>Engagement Planning</h1>
                    <input 
                        type="text" 
                        id="searchBar" 
                        placeholder="Search Engagement Services..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)} 
                    />
                </header>
                
                <nav>
                    <ul>
                        {/* Using Link for internal navigation */}
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/weddings">Weddings</Link></li>
                        {/* Hash links are maintained as plain <a> for now */}
                        <li><a href="#birthdayParties">Birthday Parties</a></li> 
                        <li><a href="#namingCeremonies">Naming Ceremonies</a></li>
                    </ul>
                </nav>
                
                <main>
                    
                    <section id="photography">
                        <h2>📸 Photography and Videography</h2>
                        <p>Capture your special moments with the best professional studios in the city. Review their portfolios below.</p>

                        <button 
                            className="view-options-btn" 
                            id="viewStudioListBtn"
                            onClick={handleToggleList} // Use the state handler
                        >
                            {/* Dynamically change button text */}
                            {isListVisible ? 'Hide Studio List' : 'View Studio List'}
                        </button>
                        
                        <div style={{ clear: 'both' }}></div> {/* Inline style in React uses camelCase */}

                        {/* Conditional Rendering based on isListVisible state */}
                        {isListVisible && (
                            <div id="studioListContainer" style={{ marginTop: '20px' }}>
                                <h3>Available Studios:</h3>
                                
                                <div className="service-categories">
                                    {studioList.map((studio, index) => (
                                        <div className="service-card studio-card" key={index}>
                                            <h4>{studio.name}</h4>
                                            <p>{studio.desc}</p>
                                            <button 
                                                className="view-options-btn demo-btn"
                                                // Call the handler function, passing the studio name
                                                onClick={() => handleViewDemo(studio.name)}
                                            >
                                                View Demo
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </section>
                </main>
            </div> 
        </>
    );
};

export default EngagementPage;