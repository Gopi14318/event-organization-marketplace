import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
// The global index.css (or styles.css) should handle the base styling for 
// .bg-image, .image-pop-in, and .unblur-on-load.

// Image List (Matches the URLs used in weddings.html)
const imageList = [
    { src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBgHWzoJbpDlmFmgXqLMv9crE6yNzVuZYVkw&s', alt: 'Wedding Mandap', className: 'bg-img-1' },
    { src: 'https://i.pinimg.com/736x/8c/1a/a9/8c1aa991a09a7cf8187cbcdcd3d97f67.jpg', alt: 'Couple Portrait', className: 'bg-img-2' },
    { src: 'https://4.imimg.com/data4/OK/JR/MY-13217170/ladies-mehndi-function-organizing-service-500x500.jpg', alt: 'Mehendi Function', className: 'bg-img-3' },
    { src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReO9B-p9glYczKWysfxElO5_xb-ihYtqi1vA&s', alt: 'Reception Stage', className: 'bg-img-4' },
    { src: 'https://media-api.xogrp.com/images/b0e84a56-db35-4752-acdd-c8d39c2743cc', alt: 'Haldi Ceremony', className: 'bg-img-5' },
    { src: 'https://kasikannucateringworld.in/assets/images/catering-services-in-chennai.webp', alt: 'Wedding Catering', className: 'bg-img-6' },
    { src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3MWGU3IiSUznAync0uVDvDCJzDI18DuDcZw&s', alt: 'Bride Entry', className: 'bg-img-7' },
    { src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSankvet1G2UKqqtgUuGtu-AQKiOBlLOr7fdg&s', alt: 'Sangeet Dance', className: 'bg-img-8' },
    { src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPVz5EEgMwB4GIyUJmXE2jZR1iVNYDYaxKyw&s', alt: 'Wedding Rings', className: 'bg-img-9' },
    { src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxc6u4sRQSohwrebOi7yd2NUEMaQf27W5Xmg&s', alt: 'Venue Decor', className: 'bg-img-10' },
    { src: 'https://i.pinimg.com/originals/19/e6/02/19e60291fa780b500ba72db76976da76.jpg', alt: 'Engagement Ceremony', className: 'bg-img-11' },
    { src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsMzY3yX6mLkzsu1vqc2ocYSnY-Aa6SL8D8g&s', alt: 'Traditional Rituals', className: 'bg-img-12' },
    { src: 'https://i.pinimg.com/474x/c6/b1/82/c6b182e39227c5d5393f7d0062239333.jpg', alt: 'Floral Decor', className: 'bg-img-13' },
    { src: 'https://cdn0.weddingwire.in/article/9359/3_2/960/jpg/129539-safarsaga-films.jpeg', alt: 'Guest Photo', className: 'bg-img-14' },
];

const WeddingsPage = () => {
    // State to manage the background image animation classes (Reused from HomePage)
    const [animationClasses, setAnimationClasses] = useState({
        popIn: false,
        unblur: false,
    });
    
    // State for Search Bar input
    const [searchTerm, setSearchTerm] = useState('');

    // --- Image Pop-in and Blur Animation Logic (from script.js) ---
    useEffect(() => {
        const BLUR_DELAY_MS = 3000; // 3 seconds before blur is applied

        // Step 1: Immediately initiate Pop-in and Unblur
        setAnimationClasses({
            popIn: true,
            unblur: true,
        });

        console.log('Wedding page background images starting pop-in and unblur sequence...');

        // Step 2: Set a timeout to re-apply the blur effect
        const timer = setTimeout(() => {
            setAnimationClasses(prev => ({
                ...prev,
                unblur: false, // Remove the unblur class after 3 seconds
            }));
            console.log('Wedding page image background blur effect applied.');
        }, BLUR_DELAY_MS);

        // Cleanup function for the timer
        return () => clearTimeout(timer);
    }, []); 

    // Determine the class names for the image animation
    const imageBaseClass = "bg-image";
    const popInClass = animationClasses.popIn ? "image-pop-in" : "";
    const unblurClass = animationClasses.unblur ? "unblur-on-load" : "";

    // Wedding Sub-Category Data
    const subCategories = [
        { route: "/engagement", title: "💍 Engagement", description: "Venue, Rings, Catering, Photography, and Ritual Items." },
        { route: "/sangeet", title: "🎶 Sangeet", description: "Choreographers, DJs, Sound Systems, and Stage Setup." },
        { route: "/mehendi", title: "🌿 Mehendi", description: "Mehendi Artists, Tent/Canopy Decor, and Return Gifts." },
        { route: "/haldi", title: "💛 Haldi", description: "Turmeric Pastes, Decor, and Traditional Outfits." },
        { route: "/bachelorette", title: "🥂 Bachelorette", description: "Party Planning, Theme Decor, and Customized Gifts." },
        { route: "/marriage", title: "👰🤵 Marriage", description: "Pundits/Priests, Mandap Setup, and Essential Rituals." },
        { route: "/reception", title: "🍽 Reception", description: "Catering, Decor, Stage Setup, and Lighting." },
        { route: "/vratham", title: "🙏 Vratham", description: "Pooja Samagri, Decorations, and Traditional Items." },
    ];


    return (
        <> 
            <div id="homeBackground">
                {/* Rendering the Image Collage */}
                {imageList.map((image, index) => (
                    // NOTE: Since these are external URLs, React won't optimize them like local assets.
                    <img 
                        key={index} 
                        src={image.src} 
                        alt={image.alt} 
                        className={`${imageBaseClass} ${image.className} ${popInClass} ${unblurClass}`}
                    />
                ))}
            </div>

            <div id="content-overlay">
                
                <header>
                    <h1>Blissful Moments</h1>
                    <input 
                        type="text" 
                        id="searchBar" 
                        placeholder="Search within Wedding Events..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)} 
                    />
                </header>
                
                <nav>
                    <ul>
                        {/* Using Link for internal navigation */}
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/weddings">Weddings</Link></li>
                        {/* Note: Hash links are maintained as plain <a> for now */}
                        <li><a href="#birthdayParties">Birthday Parties</a></li> 
                        <li><a href="#namingCeremonies">Naming Ceremonies</a></li>
                    </ul>
                </nav>
                
                <main>
                    
                    <section id="weddingDetails">
                        <h2>🎉 Wedding Planning Services</h2>
                        <p>Select an event below to start planning the specific requirements.</p>

                        <div className="wedding-sub-categories">
                            {subCategories.map((category, index) => (
                                // Mapping the sub-category data to Link components
                                <Link to={category.route} className="sub-category-card" key={index}>
                                    <span dangerouslySetInnerHTML={{ __html: category.title }} />
                                    <p>{category.description}</p>
                                </Link>
                            ))}
                        </div>
                    </section>
                </main>
                
            </div>
        </>
    );
};

export default WeddingsPage;