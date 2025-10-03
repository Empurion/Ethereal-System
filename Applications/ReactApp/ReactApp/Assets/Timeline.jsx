import React from 'react';
import DecryptedText from './DecryptedText';

const Timeline = ({ data }) => {
    const sortedTimelineData = [...data].sort((a, b) => {
        const dateA = new Date(a.details.start);
        const dateB = new Date(b.details.start);
        return dateB - dateA; // For descending order (most recent first)
    });

    // CSS as a string, kept within the component file as requested
    const timelineStyles = `
        .timeline-component-container {
            position: relative;
            width: 100%;
            margin: 0 auto;
            padding: 20px 0;
        }

        .timeline-component-container::after {
            content: '';
            position: absolute;
            width: 6px;
            background-color: white; /* Main timeline line color */
            top: 0;
            bottom: 0;
            left: 50%;
            margin-left: -3px;
        }

        .timeline-item-container {
            padding: 10px 40px;
            position: relative;
            background-color: inherit;
            width: 50%;
            display: flex;
            align-items: center;
            min-height: 120px;
        }

        /* Base style for the circular icon with image */
        .timeline-item-container::after {
            content: '';
            position: absolute;
            width: 40px; /* Increased size for the image */
            height: 40px; /* Increased size for the image */
            background-color: black;
            border: 0.3px solid white; /* Circle border color */
            top: 50%;
            transform: translateY(-50%);
            border-radius: 50%;
            z-index: 1;
            background-size: cover; /* Ensure image covers the circle */
            background-position: center; /* Center the image */
            background-repeat: no-repeat; /* Prevent image repetition */
            /* Use the CSS variable for the background image */
            background-image: var(--timeline-item-image, none);
        }

        /* Left container specifics */
        .timeline-left-aligned {
            left: 0;
            padding-right: 60px;
        }

        .timeline-left-aligned::before {
            content: " ";
            height: 0;
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            width: 0;
            z-index: 1;
            right: 40px;
            border: medium solid white;
            border-width: 10px 0 10px 10px;
            border-color: transparent transparent transparent white; /* Pointer color */
        }

        .timeline-left-aligned::after {
            right: -20px; /* Adjusted to fit larger circle */
        }

        /* Right container specifics */
        .timeline-right-aligned {
            left: 50%;
            padding-left: 60px;
        }

        .timeline-right-aligned::before {
            content: " ";
            height: 0;
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            width: 0;
            z-index: 1;
            left: 40px;
            border: medium solid white;
            border-width: 10px 10px 10px 0;
            border-color: transparent white transparent transparent; /* Pointer color */
        }

        .timeline-right-aligned::after {
            left: -20px; /* Adjusted to fit larger circle */
        }

        /* Content box styles */
        .timeline-content-box {
            padding: 15px 20px;
            position: relative;
            border-radius: 6px;
            border: 3px solid cyan;
            box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
            align-text: center;
            width: 100%;
        }

        .timeline-content-box h2 {
            text-align: center;
            font-size: 1.3em;
            margin-top: 0;
            margin-bottom: 5px;
        }

        .timeline-content-box p {
            font-size: 0.9em;
            margin-bottom: 5px;
        }

        .timeline-content-box ul {
            font-size: 0.9em;
            padding-left: 20px;
            margin-top: 5px;
            margin-bottom: 5px;
        }

        .timeline-content-box li {
            margin-bottom: 3px;
        }

        /* Media queries - Responsive timeline on screens less than 600px wide */
        @media screen and (max-width: 600px) {
            .timeline-component-container::after {
                left: 31px;
            }

            .timeline-item-container {
                width: 100%;
                padding-left: 70px;
                padding-right: 25px;
                justify-content: flex-start;
            }

            .timeline-item-container::before {
                left: 50px;
                border-width: 10px 10px 10px 0;
                border-color: transparent white transparent transparent;
                transform: translateY(-50%);
            }

            .timeline-left-aligned::after,
            .timeline-right-aligned::after {
                left: 20px;
                transform: translateY(-50%);
            }

            .timeline-right-aligned {
                left: 0%;
                padding-left: 70px;
            }
        }
    `;

    return (
        <div className="timeline-component-container">
            {/* Inject the styles into a style tag */}
            <style>{timelineStyles}</style>

            {sortedTimelineData.map((item, index) => (
                <div
                    key={item.id}
                    className={`timeline-item-container ${index % 2 === 0 ? 'timeline-left-aligned' : 'timeline-right-aligned'}`}
                    style={item.image ? { '--timeline-item-image': `url(${item.image})` } : {}}
                >
                    <div className="timeline-content-box">
                        <DecryptedText
                            text={item.title}
                            speed={50 + (index * 2 / 4)}
                            animateOn="view"
                            revealDirection="center"
                        />
                        <p style={{ marginTop: '12px' }}>
                            <DecryptedText
                                text={item.details.role}
                                speed={50 + (index * 2 / 4)}
                                animateOn="view"
                                revealDirection="center"
                            />
                        </p>
                        <p>
                            <DecryptedText
                                text={item.description}
                                speed={50 + (index * 2 / 4)}
                                animateOn="view"
                                revealDirection="left"
                            />
                        </p>
                        <p>
                            <DecryptedText
                                text={`${item.details.start} / ${item.details.end}`}
                                speed={50 + (index * 2 / 4)}
                                animateOn="view"
                                revealDirection="right"
                            />
                        </p>
                    </div>
                </div>
            ))
            }
        </div >
    );
};

export default Timeline;