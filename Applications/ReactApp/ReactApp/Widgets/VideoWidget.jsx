import React, { useState, useRef } from 'react';
import Icon from '../Assets/Icon'; // Assuming Icon component is correctly imported
import { useTheme, usePage, useSystem, useUser } from '../Context.jsx'; // Assuming useTheme, usePage, useSystem are available
import VideoStream from '../Components/VideoStream'; // This should be your CameraStream component from previous turns
// Import ReactMarkdown and its plugins
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw'; // Use with caution for untrusted content
import Navigation from '../Components/Navigation.jsx';

/**
 * Formats a string into a title-case, space-separated format.
 * @param {string} name - The input string.
 * @returns {string} The formatted title.
 */
function formatTitle(name) {
    if (typeof name !== 'string') {
        return '';
    }
    return name
        .replace(/([a-z])([A-Z])/g, '$1 $2') // Add space before uppercase letters
        .replace(/[_-]/g, ' ')             // Replace underscores/hyphens with spaces
        .replace(/\b\w/g, (char) => char.toUpperCase()); // Capitalize first letter of each word
}

/**
 * VideoCard component to display a video stream within a styled card.
 * It integrates the VideoStream component and handles authentication state.
 * @param {object} props - Component props.
 * @param {object} props.data - The data object for the video card, including title, description, text, and streamUrl.
 */
const VideoCard = ({ data }) => {
    const { theme } = useTheme(); // Access theme for consistent styling
    const { system } = useSystem(); // Access system context for authentication state (isAuthenticated, authToken)
    const { user } = useUser(); // Access system context for authentication state (isAuthenticated, authToken)
    const [videoError, setVideoError] = useState(null); // State to capture and display errors from the VideoStream component

    // Define a default structure for the card data to ensure consistency and prevent errors
    const defaultData = {
        title: 'Loading Video',
        description: 'No video data available yet. Please provide stream details.',
        streamUrl: '', // This is where the HLS stream URL will go
        text: [],
        icon: null, // Optional icon data
    };

    // Merge provided data with defaults to ensure all expected fields are present
    const cardData = { ...defaultData, ...data };

    return (
        <div
            className='card-wrapper'
            style={{
                zindex: 3,
                height: '100%',
                width: '100%',
                transformStyle: 'preserve-3d',
                transition: 'transform 0.8s',
                border: `2px dashed transparent`,
                borderRadius: '20px',
                backgroundClip: 'padding-box'
            }}
        >
            <div className='card'
            >

                {/* Video Stream or Login Prompt */}
                {system.authenticated ? (
                    // If authenticated, render the VideoStream component
                    <VideoStream
                        streamUrl={cardData.streamUrl} // Pass the stream URL from card data
                        authToken={user.access_token} // Pass the JWT from the system context
                        onError={setVideoError} // Callback to capture errors from VideoStream
                    />
                ) : (
                    <div className="w-full aspect-video bg-gray-700 rounded-lg flex items-center justify-center text-white text-center p-4">
                        <p>Please log in to view this video stream.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default VideoCard;
