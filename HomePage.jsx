import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const imageList = [
    { src: '/assets/hindhu_wedding.jpg', alt: 'Hindhu Wedding', className: 'bg-img-1' }, 
    { src: '/assets/birthday2.jpg', alt: 'Birthday Party 2', className: 'bg-img-2' },
    { src: '/assets/sangeeth.jpg', alt: 'Sangeeth Event', className: 'bg-img-3' },
    { src: '/assets/Christian_wedding.jpg', alt: 'Christian Wedding', className: 'bg-img-4' }, 
    { src: '/assets/haldi.jpg', alt: 'Haldi', className: 'bg-img-5' },
    { src: '/assets/mehendi.jpg', alt: 'Mehendi', className: 'bg-img-6' }, 
    { src: '/assets/muslim_wedding.jpg', alt: 'Muslim Wedding', className: 'bg-img-7' },
    { src: '/assets/ns.jpg', alt: 'Naming Ceremony', className: 'bg-img-8' },
    { src: '/assets/birthday.jpg', alt: 'Birthday', className: 'bg-img-9' }, 
    { src: '/assets/birthday1.jpg', alt: 'Birthday 1', className: 'bg-img-10' },
    { src: '/assets/haldi1.jpg', alt: 'Haldi 1', className: 'bg-img-11' },
    { src: '/assets/mehendi1.jpg', alt: 'Mehendi 1', className: 'bg-img-12' }, 
    { src: '/assets/ns1.jpg', alt: 'Naming Ceremony 1', className: 'bg-img-13' },
    { src: '/assets/sangeeth1.jpg', alt: 'Sangeeth 1', className: 'bg-img-14' },
];

const HomePage = () => {
    const [animationClasses, setAnimationClasses] = useState({
        popIn: false,
        unblur: false,
    });
    
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const BLUR_DELAY_MS = 3000; 

        setAnimationClasses({
            popIn: true,
            unblur: true,
        });

        const timer = setTimeout(() => {
            setAnimationClasses(prev => ({
                ...prev,
                unblur: false, 
            }));
        }, BLUR_DELAY_MS);

        return () => clearTimeout(timer);
    }, []);

    const imageBaseClass = "bg-image";
    const popInClass = animationClasses.popIn ? "image-pop-in" : "";
    const unblurClass = animationClasses.unblur ? "unblur-on-load" : "";

    return (
        <div className="homepage-wrapper"> 
            {/* Background Image Collage */}
            <div id="homeBackground">
                {imageList.map((image, index) => (
                    <img 
                        key={index} 
                        src={image.src} 
                        alt={image.alt} 
                        className={`${imageBaseClass} ${image.className} ${popInClass} ${unblurClass}`}
                    />
                ))}
            </div>

            <div id="content-overlay">
                {/* REMOVED: Old <header> section. 
                  Now the Search bar and Title are moved to a cleaner Hero section.
                */}
                <section className="hero-section">
                    <h1 className="main-title-overlay">Blissful Moments</h1>
                    <div className="search-container">
                        <input 
                            type="text" 
                            id="searchBar" 
                            placeholder="Search for events (Engagement, Birthday, Naming Ceremony)..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </section>
                
                <nav className="category-nav">
                    <ul>
                        <li><Link to="/weddings">WEDDINGS</Link></li>
                        <li><a href="#birthdayParties">BIRTHDAY PARTIES</a></li> 
                        <li><a href="#namingCeremonies">NAMING CEREMONIES</a></li>
                    </ul>
                </nav>
                
                <main className="main-content">
                    <section id="weddings" className="info-box">
                        <h2>Weddings</h2>
                        <p>Your one-stop solution for all wedding requirements: Engagement, Sangeet, Haldi, Reception, and more.</p>
                    </section>
            
                    <section id="birthdayParties" className="info-box">
                        <h2>Birthday Parties</h2>
                        <p>Making your birthdays memorable with creative themes and fun activities.</p>
                    </section>
            
                    <section id="namingCeremonies" className="info-box">
                        <h2>Naming Ceremonies</h2>
                        <p>Traditional and elegant setups for your little one's special day.</p>
                    </section>
                </main>
            </div>
        </div>
    );
};

export default HomePage;