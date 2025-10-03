import React, { useState, useRef, useEffect } from 'react';
import Icon from '../Assets/Icon'; // Assuming Icon component is correctly imported
import { useTheme, usePage, useSystem } from '../Context.jsx';



const PageEntityList = ({ entities, type }) => {
    const { page, setPage } = usePage();
    const { theme } = useTheme();
    const { onButtonClick } = useSystem();
    const [isPortrait, setIsPortrait] = useState(false);
    const [selected, setSelected] = useState(null); // State to manage selected item for styling

    useEffect(() => {
        // Function to check orientation
        const checkOrientation = () => {
            setIsPortrait(window.matchMedia('(orientation: portrait)').matches);
        };

        // Initial check
        checkOrientation();

        // Listen for orientation changes
        const mediaQuery = window.matchMedia('(orientation: portrait)');
        mediaQuery.addEventListener('change', checkOrientation);

        // Cleanup listener
        return () => mediaQuery.removeEventListener('change', checkOrientation);
    }, []);

    const handleItemClick = (item) => {
        if (item.link) {
            onButtonClick(item, `link`);
        } else if (item.modal) {
            onButtonClick(item, `modal`);
        } else if (item.JSONBuilder) {
            onButtonClick(item, `JSONBuilder`);
        } else if (item.payload) {
            item.action = item; // Ensure action payload is passed
            onButtonClick(item, `action`);
        } else if (item.page) {
            onButtonClick(item, `page`);
        } else {
            onButtonClick(item, `badge`);
        }
        setSelected(item.id || item.title || item.name); // Set selected item ID for styling
    };

    const renderListItems = (items, categoryType) => {
        if (!items || items.length === 0) {
            return <p style={{ color: 'gray', textAlign: 'center', padding: '10px' }}>No items found.</p>;
        }

        return items.map((item, index) => (
            <tr key={item.id || item.name || item.title || index} style={{}}>
                <td style={{ padding: 0, border: 'none' }}>
                    <button
                        onClick={() => handleItemClick(item)}
                        style={{
                            backgroundColor: '#1d1d1d',
                            border: `2px solid ${selected === (item.id || item.title || item.name) ? '#7281D8FF' : theme.secondaryColor}`,
                            color: selected === (item.id || item.title || item.name) ? '#7281D8FF' : theme.secondaryColor,
                            cursor: 'pointer',
                            fontSize: isPortrait ? '0.7em' : '1em',
                            padding: '10px 15px',
                            textAlign: 'left',
                            width: '100%',
                            fontWeight: 'bold',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            borderRadius: '8px',
                            transition: 'all 0.3s ease-in-out',
                            boxSizing: 'border-box',
                            margin: '0',
                        }}
                        onMouseEnter={(e) => {
                            const iconElement = e.currentTarget.querySelector('svg');
                            e.currentTarget.style.border = `2px solid #7281D8FF`;
                            if (iconElement) {
                                iconElement.style.fill = '#7281D8FF';
                            }
                        }}
                        onMouseLeave={(e) => {
                            const iconElement = e.currentTarget.querySelector('svg');
                            e.currentTarget.style.border = `2px solid ${selected === (item.id || item.title || item.name) ? '#7281D8FF' : theme.secondaryColor}`;
                            if (iconElement) {
                                iconElement.style.fill = selected === (item.id || item.title || item.name) ? '#7281D8FF' : theme.secondaryColor;
                            }
                        }}
                    >
                        {item.icon ? (
                            <div
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    width: '1.8em',
                                    height: '1.8em',
                                    flexShrink: 0,
                                }}
                            >
                                <Icon
                                    viewbox={item.icon.viewbox}
                                    xmlns={item.icon.xmlns}
                                    paths={item.icon.paths}
                                    fill={selected === (item.id || item.title || item.name) ? '#7281D8FF' : theme.secondaryColor}
                                    height={'100%'}
                                    width={'100%'}
                                />
                            </div>
                        ) : item.image ? (
                            <img
                                src={item.image}
                                alt={item.title || item.name || 'Image'}
                                style={{
                                    width: '1.8em',
                                    height: '1.8em',
                                    borderRadius: '50%',
                                    objectFit: 'cover',
                                    flexShrink: 0,
                                }}
                            />
                        ) : item.img ? (
                            <img
                                src={item.img}
                                alt={item.title || item.name || 'Image'}
                                style={{
                                    width: '1.8em',
                                    height: '1.8em',
                                    borderRadius: '50%',
                                    objectFit: 'cover',
                                    flexShrink: 0,
                                }}
                            />
                        ) : (
                            <span style={{ color: 'white', fontSize: '0.8em', textAlign: 'center', padding: '2px' }}>
                                {(item.title || item.name || 'N/A').substring(0, 3)}
                            </span>
                        )}
                        {item.name ? item.name : item.title}
                    </button>
                </td>
            </tr>
        ));
    };

    // Filter entities based on type for Pages, Actions, Links, and More
    const pages = entities.filter(item => item.page);
    const actions = entities.filter(item => item.modal || item.payload || item.JSONBuilder);
    const links = entities.filter(item => item.link);
    const more = entities.filter(item => item.details); // Assuming 'details' implies "more info"

    return (
        <div style={{
            width: '100%',
            height: '100%',
            overflowY: 'auto',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch',
            padding: '10px',
            boxSizing: 'border-box'
        }}>
            {/* Pages Section */}
            {pages.length > 0 && type === 'pages' && (
                <table style={{
                    width: '100%',
                    borderCollapse: 'separate',
                    borderSpacing: '0 8px',
                    borderRadius: '10px',
                    overflow: 'hidden',
                    marginBottom: '20px'
                }}>
                    <tbody>
                        <tr style={{
                            backgroundColor: '#1d1d1d',
                            border: `2px solid #7281D8FF`,
                            color: '#7281D8FF',
                            cursor: 'default',
                            fontSize: isPortrait ? '1em' : '1.3em',
                            padding: '10px 15px',
                            textAlign: 'center',
                            width: '100%',
                            fontWeight: 'bold',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '12px',
                            borderRadius: '8px',
                            boxSizing: 'border-box',
                            margin: '0',
                        }}>
                            <td>Pages</td>
                        </tr>
                        {renderListItems(pages, 'page')}
                    </tbody>
                </table>
            )}

            {/* Actions Section */}
            {actions.length > 0 && type === 'actions-links-more' && (
                <table style={{
                    width: '100%',
                    borderCollapse: 'separate',
                    borderSpacing: '0 8px',
                    borderRadius: '10px',
                    overflow: 'hidden',
                    marginBottom: '20px'
                }}>
                    <tbody>
                        <tr style={{
                            backgroundColor: '#1d1d1d',
                            border: `2px solid #D3B142FF`,
                            color: '#D3B142FF',
                            cursor: 'default',
                            fontSize: isPortrait ? '1em' : '1.3em',
                            padding: '10px 15px',
                            textAlign: 'center',
                            width: '100%',
                            fontWeight: 'bold',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '12px',
                            borderRadius: '8px',
                            boxSizing: 'border-box',
                            margin: '0',
                        }}>
                            <td>Actions</td>
                        </tr>
                        {renderListItems(actions, 'action')}
                    </tbody>
                </table>
            )}

            {/* Links Section */}
            {links.length > 0 && type === 'actions-links-more' && (
                <table style={{
                    width: '100%',
                    borderCollapse: 'separate',
                    borderSpacing: '0 8px',
                    borderRadius: '10px',
                    overflow: 'hidden',
                    marginBottom: '20px'
                }}>
                    <tbody>
                        <tr style={{
                            backgroundColor: '#1d1d1d',
                            border: `2px solid #73BDFEFF`,
                            color: '#73BDFEFF',
                            cursor: 'default',
                            fontSize: isPortrait ? '1em' : '1.3em',
                            padding: '10px 15px',
                            textAlign: 'center',
                            width: '100%',
                            fontWeight: 'bold',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '12px',
                            borderRadius: '8px',
                            boxSizing: 'border-box',
                            margin: '0',
                        }}>
                            <td>Links</td>
                        </tr>
                        {renderListItems(links, 'link')}
                    </tbody>
                </table>
            )}

            {/* More Section */}
            {more.length > 0 && type === 'actions-links-more' && (
                <table style={{
                    width: '100%',
                    borderCollapse: 'separate',
                    borderSpacing: '0 8px',
                    borderRadius: '10px',
                    overflow: 'hidden',
                    marginBottom: '20px'
                }}>
                    <tbody>
                        <tr style={{
                            backgroundColor: '#1d1d1d',
                            border: `2px solid #7281D8FF`,
                            color: '#7281D8FF',
                            cursor: 'default',
                            fontSize: isPortrait ? '1em' : '1.3em',
                            padding: '10px 15px',
                            textAlign: 'center',
                            width: '100%',
                            fontWeight: 'bold',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '12px',
                            borderRadius: '8px',
                            boxSizing: 'border-box',
                            margin: '0',
                        }}>
                            <td>More Details</td>
                        </tr>
                        {renderListItems(more, 'details')}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default PageEntityList;
