import React, { useState, useRef, useEffect } from 'react';
import Icon from '../Assets/Icon';
import { useSystem, useConfig, useUser, useTheme, usePage } from '../Context.jsx';
import VideoStream from '../Components/VideoStream';

function formatTitle(name) {
    if (typeof name !== 'string') {
        return '';
    }
    return name
        .replace(/([a-z])([A-Z])/g, '$1 $2')
        .replace(/[_-]/g, ' ')
        .replace(/\b\w/g, (char) => char.toUpperCase());
}

const baseCardStyles = {
    borderRadius: '16px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.4)',
    overflow: 'hidden',
    fontFamily: "'Segoe UI', 'Roboto', sans-serif",
    color: '#E0E0E0',
    border: '1px solid #333',
    transition: 'all 0.3s ease-in-out',
    backgroundColor: '#2a2a2a',
    textAlign: 'center',
};

const cardHeaderStyles = {
    padding: '15px 20px',
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer',
    gap: '10px',
    borderBottom: '1px solid #333',
    backgroundColor: '#2a2a2a',
    flexShrink: 0,
};

const cardTitleStyles = {
    margin: 0,
    fontSize: '1.2em',
    fontWeight: '600',
    color: '#00F0FF',
};

const cardDescriptionStyles = {
    margin: '5px 0 0',
    fontSize: '0.9em',
    color: '#AAA',
};

const cardContentStyles = {
    padding: '5px',
    overflowY: 'auto',
    backgroundColor: '#1a1a1a',
    borderRadius: '20px / 10px',
    boxSizing: 'border-box',
    display: 'flex',
    gap: '15px',
};

const cardFooterStyles = {
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: '10px',
    borderTop: '1px solid #333',
    backgroundColor: '#2a2a2a',
    flexShrink: 0,
    fontSize: '0.85em',
    color: '#999',
};

const VideoWidget = ({ data }) => {
    const { system } = useSystem();
    const { user } = useUser();
    const { theme } = useTheme();
    const [videoError, setVideoError] = useState(null);
    const cardData = {
        title: 'Loading Video',
        description: 'No video data available yet.',
        url: '',
        icon: null,
        footerContent: 'testing footer here',
        ...data,
    };

    return (
        <div className='card-wrapper' style={baseCardStyles}>
            <div className='card-top-left' style={cardHeaderStyles}
                onClick={async (data) => {
                    console.log(`clicked`)
                }}>
                <Icon
                    height={'30px'}
                    width={'30px'}
                    iconName={'Cctv'}
                    fill={'white'}
                />
            </div>
            <div className='card-top-middle' style={cardHeaderStyles}>
                <p >
                    <h3 style={cardTitleStyles}>{cardData.title}</h3>
                    <p style={cardDescriptionStyles}>{cardData.description}</p>
                </p>
            </div>
            <div className='card-top-right' style={{
                ...cardHeaderStyles,
            }}
                onClick={async (data) => {
                    console.log(`clicked`)
                }}>
                <Icon
                    height={'30px'}
                    width={'30px'}
                    iconName={'ArrowRightBold'}
                    fill={'white'}
                />
            </div>
            <div className='card-big-middle' style={{ ...cardContentStyles, overflow: 'hidden', padding: 20, display: 'block', flexGrow: 1 }}>
                {system.authenticated ? (
                    <VideoStream
                        streamUrl={cardData.url}
                        // authToken={user.access_token} // VideoStream already uses useUser context
                        onError={setVideoError}
                    />
                ) : (
                    <div className="w-full aspect-video bg-gray-700 rounded-lg flex items-center justify-center text-white text-center p-4">
                        <p>Please log in to view this video stream.</p>
                    </div>
                )}
                {videoError && (
                    <div style={{
                        backgroundColor: 'rgba(255, 0, 0, 0.2)',
                        color: '#FFDCDC',
                        padding: '10px 20px',
                        fontSize: '0.9em',
                        borderTop: '1px solid rgba(255, 0, 0, 0.4)',
                        flexShrink: 0,
                    }}>
                        Error: {videoError}
                    </div>
                )}
            </div>
            <div className='card-footer-left' style={cardHeaderStyles}
                onClick={async (data) => {
                    console.log(`clicked`)
                }}>
                <Icon
                    height={'20px'}
                    width={'20px'}
                    iconName={'ArrowLeftBold'}
                    fill={'white'}
                />
            </div>
            <div className='card-footer-middle' style={cardHeaderStyles}
                onClick={async (data) => {
                    console.log(`clicked`)
                }}>
                <Icon
                    height={'20px'}
                    width={'20px'}
                    iconName={'widgets'}
                    fill={'white'}
                />
            </div>
            <div className='card-footer-right' style={{
                ...cardHeaderStyles,
            }}
                onClick={async (data) => {
                    console.log(`clicked`)
                }}>
                <Icon
                    height={'20px'}
                    width={'20px'}
                    iconName={'ArrowRightBold'}
                    fill={'white'}
                />
            </div>
        </div>
    );
};

const UserWidget = ({ data }) => {
    const { theme } = useTheme();
    const cardData = {
        title: 'User Details',
        description: 'Information about the current user.',
        details: {},
        icon: null,
        footerContent: 'testing footer here',
        ...data,
    };

    return (
        <div className='card-wrapper' style={baseCardStyles}>
            <div className='card-top-left' style={cardHeaderStyles}
                onClick={async (data) => {
                    console.log(`clicked`)
                }}>
                <Icon
                    height={'30px'}
                    width={'30px'}
                    iconName={'ArrowLeftBold'}
                    fill={'white'}
                />
            </div>
            <div className='card-top-middle' style={cardHeaderStyles}>
                <p >
                    <h3 style={cardTitleStyles}>{cardData.title}</h3>
                    <p style={cardDescriptionStyles}>{cardData.description}</p>
                </p>
            </div>
            <div className='card-top-right' style={{
                ...cardHeaderStyles,
            }}
                onClick={async (data) => {
                    console.log(`clicked`)
                }}>
                <Icon
                    height={'30px'}
                    width={'30px'}
                    iconName={'ArrowRightBold'}
                    fill={'white'}
                />
            </div>
            <div className='card-big-middle' style={{ ...cardContentStyles, overflow: 'hidden', padding: 20, display: 'block', flexGrow: 1 }}>
                {Object.keys(cardData.details).length > 0 ? (
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                        {Object.entries(cardData.details).map(([key, value]) => (
                            <li key={key} style={{ marginBottom: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <strong style={{ color: '#EEE' }}>{formatTitle(key)}:</strong>
                                <span style={{ color: '#C0C0C0' }}>{String(value)}</span>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p style={{ color: '#AAA', fontStyle: 'italic' }}>No user details available.</p>
                )}
            </div>

            <div className='card-footer-left' style={cardHeaderStyles}
                onClick={async (data) => {
                    console.log(`clicked`)
                }}>
                <Icon
                    height={'20px'}
                    width={'20px'}
                    iconName={'ArrowLeftBold'}
                    fill={'white'}
                />
            </div>
            <div className='card-footer-middle' style={cardHeaderStyles}
                onClick={async (data) => {
                    console.log(`clicked`)
                }}>
                <Icon
                    height={'20px'}
                    width={'20px'}
                    iconName={'widgets'}
                    fill={'white'}
                />
            </div>
            <div className='card-footer-right' style={{
                ...cardHeaderStyles,
            }}
                onClick={async (data) => {
                    console.log(`clicked`)
                }}>
                <Icon
                    height={'20px'}
                    width={'20px'}
                    iconName={'ArrowRightBold'}
                    fill={'white'}
                />
            </div>
        </div>
    );
};

const ChatWidget = ({ data }) => {
    const { theme } = useTheme();
    const cardData = {
        title: 'Chat',
        description: 'Recent messages.',
        messages: [],
        icon: null,
        footerContent: 'testing footer here',
        ...data,
    };

    return (
        <div className='card-wrapper' style={baseCardStyles}>
            <div className='card-top-left' style={cardHeaderStyles}
                onClick={async (data) => {
                    console.log(`clicked`)
                }}>
                <Icon
                    height={'30px'}
                    width={'30px'}
                    iconName={'ArrowLeftBold'}
                    fill={'white'}
                />
            </div>
            <div className='card-top-middle' style={cardHeaderStyles}>
                <p >
                    <h3 style={cardTitleStyles}>{cardData.title}</h3>
                    <p style={cardDescriptionStyles}>{cardData.description}</p>
                </p>
            </div>
            <div className='card-top-right' style={{
                ...cardHeaderStyles,
            }}
                onClick={async (data) => {
                    console.log(`clicked`)
                }}>
                <Icon
                    height={'30px'}
                    width={'30px'}
                    iconName={'ArrowRightBold'}
                    fill={'white'}
                />
            </div>
            <div className='card-big-middle' style={{ ...cardContentStyles, padding: 20, display: 'block', flexGrow: 1 }}>
                {cardData.messages.length > 0 ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {cardData.messages.map((msg, index) => (
                            <div key={index} style={{
                                backgroundColor: index % 2 === 0 ? '#222' : '#2c2c2c',
                                padding: '10px 15px',
                                borderRadius: '8px',
                                border: `1px solid ${theme.primaryColor}50`,
                            }}>
                                <p style={{ margin: 0, fontSize: '0.95em', color: '#E0E0E0' }}>
                                    <strong style={{ color: theme.secondaryColor }}>{msg.sender || 'Unknown'}:</strong> {msg.text}
                                </p>
                                {msg.timestamp && (
                                    <span style={{ fontSize: '0.75em', color: '#888', float: 'right' }}>
                                        {new Date(msg.timestamp).toLocaleTimeString()}
                                    </span>
                                )}
                            </div>
                        ))}
                    </div>
                ) : (
                    <p style={{ color: '#AAA', fontStyle: 'italic' }}>No messages yet.</p>
                )}
            </div>

            <div className='card-footer-left' style={cardHeaderStyles}
                onClick={async (data) => {
                    console.log(`clicked`)
                }}>
                <Icon
                    height={'20px'}
                    width={'20px'}
                    iconName={'ArrowLeftBold'}
                    fill={'white'}
                />
            </div>
            <div className='card-footer-middle' style={cardHeaderStyles}
                onClick={async (data) => {
                    console.log(`clicked`)
                }}>
                <Icon
                    height={'20px'}
                    width={'20px'}
                    iconName={'widgets'}
                    fill={'white'}
                />
            </div>
            <div className='card-footer-right' style={{
                ...cardHeaderStyles,
            }}
                onClick={async (data) => {
                    console.log(`clicked`)
                }}>
                <Icon
                    height={'20px'}
                    width={'20px'}
                    iconName={'ArrowRightBold'}
                    fill={'white'}
                />
            </div>
        </div>
    );
};

const NotificationWidget = ({ data }) => {
    const { theme } = useTheme();
    const cardData = {
        title: 'Notifications',
        description: 'Your recent alerts.',
        notifications: [],
        icon: null,
        footerContent: 'testing footer here',
        ...data,
    };

    return (
        <div className='card-wrapper' style={baseCardStyles}>
            <div className='card-top-left' style={cardHeaderStyles}
                onClick={async (data) => {
                    console.log(`clicked`)
                }}>
                <Icon
                    height={'30px'}
                    width={'30px'}
                    iconName={'ArrowLeftBold'}
                    fill={'white'}
                />
            </div>
            <div className='card-top-middle' style={cardHeaderStyles}>
                <p >
                    <h3 style={cardTitleStyles}>{cardData.title}</h3>
                    <p style={cardDescriptionStyles}>{cardData.description}</p>
                </p>
            </div>
            <div className='card-top-right' style={{
                ...cardHeaderStyles,
            }}
                onClick={async (data) => {
                    console.log(`clicked`)
                }}>
                <Icon
                    height={'30px'}
                    width={'30px'}
                    iconName={'ArrowRightBold'}
                    fill={'white'}
                />
            </div>
            <div className='card-big-middle' style={{ ...cardContentStyles, padding: 20, display: 'block', flexGrow: 1 }}>
                {cardData.notifications.length > 0 ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {cardData.notifications.map((notif, index) => (
                            <div key={index} style={{
                                backgroundColor: '#222',
                                padding: '10px 15px',
                                borderRadius: '8px',
                                borderLeft: `4px solid ${notif.read ? '#666' : theme.primaryColor}`,
                            }}>
                                <p style={{ margin: 0, fontSize: '0.95em', color: notif.read ? '#AAA' : '#E0E0E0' }}>
                                    <strong>{notif.subject || 'Notification'}:</strong> {notif.message}
                                </p>
                                {notif.timestamp && (
                                    <span style={{ fontSize: '0.75em', color: '#888', float: 'right' }}>
                                        {new Date(notif.timestamp).toLocaleString()}
                                    </span>
                                )}
                            </div>
                        ))}
                    </div>
                ) : (
                    <p style={{ color: '#AAA', fontStyle: 'italic' }}>No new notifications.</p>
                )}
            </div>

            <div className='card-footer-left' style={cardHeaderStyles}
                onClick={async (data) => {
                    console.log(`clicked`)
                }}>
                <Icon
                    height={'20px'}
                    width={'20px'}
                    iconName={'ArrowLeftBold'}
                    fill={'white'}
                />
            </div>
            <div className='card-footer-middle' style={cardHeaderStyles}
                onClick={async (data) => {
                    console.log(`clicked`)
                }}>
                <Icon
                    height={'20px'}
                    width={'20px'}
                    iconName={'widgets'}
                    fill={'white'}
                />
            </div>
            <div className='card-footer-right' style={{
                ...cardHeaderStyles,
            }}
                onClick={async (data) => {
                    console.log(`clicked`)
                }}>
                <Icon
                    height={'20px'}
                    width={'20px'}
                    iconName={'ArrowRightBold'}
                    fill={'white'}
                />
            </div>
        </div>
    );
};

const SystemWidget = ({ data }) => {
    const { theme } = useTheme();
    const cardData = {
        title: 'System Status',
        description: 'Overview of system health.',
        details: {},
        icon: null,
        footerContent: 'testing footer here',
        ...data,
    };

    return (
        <div className='card-wrapper' style={baseCardStyles}>
            <div className='card-top-left' style={cardHeaderStyles}
                onClick={async (data) => {
                    console.log(`clicked`)
                }}>
                <Icon
                    height={'30px'}
                    width={'30px'}
                    iconName={'ArrowLeftBold'}
                    fill={'white'}
                />
            </div>
            <div className='card-top-middle' style={cardHeaderStyles}>
                <p >
                    <h3 style={cardTitleStyles}>{cardData.title}</h3>
                    <p style={cardDescriptionStyles}>{cardData.description}</p>
                </p>
            </div>
            <div className='card-top-right' style={{
                ...cardHeaderStyles,
            }}
                onClick={async (data) => {
                    console.log(`clicked`)
                }}>
                <Icon
                    height={'30px'}
                    width={'30px'}
                    iconName={'ArrowRightBold'}
                    fill={'white'}
                />
            </div>
            <div className='card-big-middle' style={{ ...cardContentStyles, padding: 20, display: 'block', flexGrow: 1 }}>
                {Object.keys(cardData.details).length > 0 ? (
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                        {Object.entries(cardData.details).map(([key, value]) => (
                            <li key={key} style={{ marginBottom: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <strong style={{ color: '#EEE' }}>{formatTitle(key)}:</strong>
                                <span style={{ color: '#C0C0C0' }}>{String(value)}</span>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p style={{ color: '#AAA', fontStyle: 'italic' }}>No system details available.</p>
                )}
            </div>

            <div className='card-footer-left' style={cardHeaderStyles}
                onClick={async (data) => {
                    console.log(`clicked`)
                }}>
                <Icon
                    height={'20px'}
                    width={'20px'}
                    iconName={'ArrowLeftBold'}
                    fill={'white'}
                />
            </div>
            <div className='card-footer-middle' style={cardHeaderStyles}
                onClick={async (data) => {
                    console.log(`clicked`)
                }}>
                <Icon
                    height={'20px'}
                    width={'20px'}
                    iconName={'widgets'}
                    fill={'white'}
                />
            </div>
            <div className='card-footer-right' style={{
                ...cardHeaderStyles,
            }}
                onClick={async (data) => {
                    console.log(`clicked`)
                }}>
                <Icon
                    height={'20px'}
                    width={'20px'}
                    iconName={'ArrowRightBold'}
                    fill={'white'}
                />
            </div>
        </div>
    );
};

const Widget = ({ widgetData }) => {
    if (!widgetData || !widgetData.type) {
        return (
            <div style={{ ...baseCardStyles, justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '20px' }}>
                <h3 style={{ color: '#FF6347' }}>Error: Invalid Widget Data</h3>
                <p style={{ color: '#AAA' }}>No widget type specified or data is missing.</p>
            </div>
        );
    }

    switch (widgetData.type) {
        case 'Video':
            return <VideoWidget data={widgetData} />;
        case 'User':
            return <UserWidget data={widgetData} />;
        case 'Chat':
            return <ChatWidget data={widgetData} />;
        case 'Notification':
            return <NotificationWidget data={widgetData} />;
        case 'System':
            return <SystemWidget data={widgetData} />;
        default:
            return (
                <div style={{ ...baseCardStyles, justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '20px' }}>
                    <h3 style={{ color: '#FFD700' }}>Unknown Widget Type</h3>
                    <p style={{ color: '#AAA' }}>The widget type "{widgetData.type}" is not supported.</p>
                </div>
            );
    }
};

export default Widget;