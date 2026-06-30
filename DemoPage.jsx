import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import './DemoPage.css'; // Import the dedicated CSS

const DemoPage = () => {
    // useSearchParams is used to read query parameters from the URL 
    // e.g., /demo?studio=Royal%20Frames
    const [searchParams] = useSearchParams();
    
    // Get the 'studio' parameter value. 
    // If not found, it defaults to a general title.
    const studioName = searchParams.get('studio');
    
    // Determine the title based on the query parameter
    const displayTitle = studioName ? 
                         `Demo Portfolio for ${studioName}` : 
                         "Studio Demo Document";
    
    // Determine the message
    const message = studioName ? 
                    "You are viewing a sample of the studio's previous work." :
                    "This is the blank demo document. Please return to the Engagement page and select a studio.";

    return (
        <div className="demo-page-body">
            <div className="demo-container">
                
                <h1>{displayTitle}</h1>
                
                {studioName && <p className="studio-name">{studioName}</p>}
                
                <p>{message}</p>
                <hr />
                
                {/* Use Link component for internal navigation */}
                <Link to="/engagement" className="back-link">
                    Go Back to Engagement Planning
                </Link>
                
            </div>
        </div>
    );
};

export default DemoPage;