import { useApplication, useTheme } from './Context';
import React, { useRef, useEffect, useState } from 'react';
import Slot from './Slot'

const Popover = () => {
    const { application, setApplication } = useApplication();
    const { theme } = useTheme();
    const popoverRef = useRef(null);
    const [hover, setHover] = useState()

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (popoverRef.current && !popoverRef.current.contains(event.target)) {
                setApplication((prev) => ({
                    ...prev,
                    popover: { show: false, data: null },
                }));
            }
        };

        if (application.popover.show) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [application.popover.show, setApplication]);

    if (!application.popover.show) {
        return null;
    }

    const closePopover = () => {
        setApplication((prev) => ({
            ...prev,
            popover: { show: false, data: null },
        }));
    };
    return (
        <div
            className='popover'
            ref={popoverRef}
            style={{
                position: 'fixed',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                border: `1px solid ${theme.text}`,
                padding: '20px',
                zIndex: 1000,
                minWidth: '300px',
                maxWidth: '80%',
                maxHeight: '80%',
                overflow: 'auto',
                backgroundColor: `black`,
                color: theme.text,
            }}
        >
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '10px',
                position: 'relative',
            }}>
                <h2 style={{
                    position: 'absolute',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    margin: 0,
                    whiteSpace: 'nowrap',
                }}>
                    {application.popover.name}
                </h2>
                <button
                    onClick={closePopover}
                    style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        color: theme.text,
                        marginLeft: 'auto',
                    }}
                >
                    X
                </button>
            </div>
            <div>
                <p>{<GenerateTableFromObject object={application.popover} />}</p>


                <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                        {application.popover.actions.map((action, columnIndex) => {
                            return (
                                <>
                                    <Slot
                                        key={action}
                                        object={{
                                            name: action,
                                            text: action,
                                            icon: {
                                                name: ``
                                            },
                                            img: '',
                                            type: 'icon',
                                            size: `small`,
                                            link: `page`,
                                            colors: {
                                                icon: `white`,
                                                text: `white`,
                                                textBorder: `white`,
                                                border: `white`
                                            },
                                            medium: {

                                            },
                                            large: {

                                            },
                                            all: {
                                            }
                                        }}
                                        hover={hover}
                                        setHover={setHover}
                                    />
                                </>
                            );
                        })}

                    </div>
                </div>
            </div>
        </div >
    );
};

export const GenerateTableFromObject = ({ object }) => {
    const { theme } = useTheme();
    const [expanded, setExpanded] = useState({});
    const [clickedMessage, setClickedMessage] = useState('');
    const [popoverValue, setPopoverValue] = useState(null);
    const popoverRef = useRef(null);

    const toggleExpand = (key) => {
        setExpanded((prevState) => ({
            ...prevState,
            [key]: !prevState[key],
        }));
    };

    const openPopover = (value) => {
        setPopoverValue(value);
    };

    const closePopover = () => {
        setPopoverValue(null);
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (popoverRef.current && !popoverRef.current.contains(event.target)) {
                closePopover();
            }
        };

        if (popoverValue) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [popoverValue]);

    const getDataType = (val) => {
        if (val === null) return 'null';
        if (Array.isArray(val)) return 'array';
        return typeof val;
    };

    const truncateText = (text, maxLength = 50) => {
        if (typeof text !== 'string') return text;
        return text.length > maxLength ? `${text.slice(0, maxLength)}...` : text;
    };

    const renderObjectRows = (obj, parentPath = '', level = 0) => {
        return Object.keys(obj).map((key) => {
            const value = obj[key];
            const path = parentPath ? `${parentPath}.${key}` : key;
            const isObject = typeof value === 'object' && value !== null && !Array.isArray(value);
            const isArray = Array.isArray(value);
            const isExpanded = expanded[path];
            const isExpandable = isObject || isArray;

            return (
                <React.Fragment key={path}>
                    <tr style={{ height: 30, backgroundColor: level % 2 === 1 ? 'rgba(0, 0, 0, 0.02)' : 'transparent' }}>
                        <td
                            style={{
                                width: '30%',
                                paddingLeft: `${level * 20}px`,
                                cursor: isExpandable ? 'pointer' : '',
                                borderBottom: '1px solid #eee',
                                fontWeight: 'bold',
                            }}
                            onClick={() => isExpandable && toggleExpand(path)}
                            title={key}
                        >
                            {key}
                            {isExpandable && (
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        toggleExpand(path);
                                    }}
                                    style={toggleButtonStyle}
                                >
                                    {isExpanded ? '▼' : '▶'}
                                </button>
                            )}
                        </td>
                        <td
                            style={{
                                width: '70%',
                                borderBottom: '1px solid #eee',
                                cursor: typeof value !== 'object' ? 'pointer' : 'default',
                            }}
                            onClick={() => typeof value !== 'object' && openPopover(value)}
                            title={typeof value === 'string' ? value : ''}
                        >
                            {typeof value === 'object' ? (
                                isExpanded ? (isArray ? '[Array]' : '[Object]') : (isArray ? '[Array]' : '[Object]')
                            ) : (
                                truncateText(value)
                            )}
                        </td>
                    </tr>
                    {/* Data Type Row */}
                    <tr style={{ height: 20, backgroundColor: level % 2 === 1 ? 'rgba(0, 0, 0, 0.04)' : 'rgba(0, 0, 0, 0.02)', fontSize: '0.8em', color: theme.textSecondary || 'grey' }}>
                        <td
                            style={{
                                paddingLeft: `${level * 20 + 15}px`,
                                borderBottom: '1px solid #eee',
                            }}
                        >
                            <span style={{ fontWeight: 'bold' }}>Type:</span> {getDataType(value)}
                        </td>
                        <td style={{ borderBottom: '1px solid #eee' }}></td>
                    </tr>
                    {isExpanded && isObject && renderObjectRows(value, path, level + 1)}
                </React.Fragment>
            );
        });
    };

    const toggleButtonStyle = {
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        padding: 0,
        marginLeft: '5px',
        fontSize: '0.8em',
        color: 'inherit',
    };

    return (
        <div>
            <table style={{ border: '1px solid #ccc', margin: '10px 0', width: '100%', borderCollapse: 'collapse' }}>
                <tbody>
                    {renderObjectRows(object)}
                </tbody>
            </table>
            {clickedMessage && <div style={{ marginTop: '10px', color: 'green' }}>{clickedMessage}</div>}

            {popoverValue && (
                <>
                    <div
                        style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            backgroundColor: 'rgba(0, 0, 0, 0.5)',
                            zIndex: 999,
                        }}
                        onClick={closePopover}
                    />
                    <div
                        ref={popoverRef}
                        style={{
                            position: 'fixed',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            backgroundColor: 'rgba(0, 0, 0, 0.9)',
                            color: theme.text,
                            padding: '20px',
                            borderRadius: '8px',
                            zIndex: 1000,
                            maxWidth: '90vw',
                            maxHeight: '80vh',
                            overflowY: 'auto',
                            overflowX: 'hidden',
                            wordWrap: 'break-word',
                            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
                        }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                            <h3 style={{ margin: 0 }}>Full Value</h3>
                            <button
                                onClick={closePopover}
                                style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.text }}
                            >
                                X
                            </button>
                        </div>
                        <div>
                            <p style={{ margin: 0 }}>{popoverValue}</p>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

const toggleButtonStyle = {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: 0,
    marginLeft: '5px',
    fontSize: '0.8em',
    color: 'inherit',
};
export default Popover;