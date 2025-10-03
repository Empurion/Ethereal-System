import React, { useState, useRef, useEffect, useCallback } from 'react';
import ReactDOM from 'react-dom';
import { useSystem, useConfig, useUser, useTheme, usePage } from '../Context.jsx';

import LoadingPanel from './LoadingPanel.jsx';
export const pageCenterMotion = (delay) => {
    return {
        hidden: {
            opacity: 0,
        },
        show: {
            opacity: 1,
            transition: {
                type: "spring",
                duration: 10,
                delay: delay,
            },
        },
    };
};
export const pageLoadingMotion = (delay) => {
    return {
        hidden: {
            opacity: 0,
        },
        show: {
            opacity: 1,
            transition: {
                type: "spring",
                duration: 1,
                delay: delay,
            },
        },
    };
};

const EtherealSystemModal = ({ data }) => {
    const {
        system,
        setSystem,
        communicate,
        setActiveFilters,
        setCurrentEntity,
        onButtonClick,
        setCurrentModal,
        openModal,
        closeModal
    } = useSystem();
    const { theme } = useTheme()

    const modalData = data || system.modal;

    if (!modalData) {
        return <LoadingPanel />;
    }

    if (!modalData.size || modalData.size === 'default') {
        var classname = `grid-item center`;
    } else if (modalData.size === 'small') {
        var classname = `grid-item center`;
    } else if (modalData.size === 'medium') {
        var classname = `grid-item big-center`;
    } else if (modalData.size === 'fullscreen') {
        var classname = `grid-item fullscreen`;
    } else if (modalData.size === 'tiny') {
        var classname = `grid-item tiny`;
    }
    if (!modalData.name) {
        modalData.name = modalData.title || '';
    }

    const [editabledata, setEditabledata] = useState(() => {
        if (typeof modalData === 'object' && modalData !== null) {
            return { ...modalData };
        }
        return modalData;
    });

    if (system.modal_parent?.JSONBuilder) {
        return <JsonBuilderModal />;
    }

    const [editableFields, setEditableFields] = useState(() => {
        const fields = {};
        if (typeof modalData === 'object' && modalData !== null) {
            for (const key in modalData) {
                if (typeof modalData[key] === 'string' && modalData[key].trim() === '') {
                    fields[key] = true;
                }
            }
        }
        return fields;
    });

    const handleInputChange = (key, value) => {
        setEditabledata(prev => ({
            ...prev,
            [key]: value
        }));
    };
    const outerModalStyle = {
        background: 'linear-gradient(270deg, cyan, #1466FFFF, cyan)',
        backgroundSize: '400% 400%',
        animation: 'gradientBorder 6s ease infinite',
        borderRadius: '12px',
        padding: '2px',
        boxShadow: '0 8px 30px rgba(0, 0, 0, 0.6)',
        zIndex: 1002,
        color: 'white',
        overflowY: 'auto',
        fontFamily: "'Segoe UI', 'Roboto', sans-serif",
        transition: 'all 0.3s ease-in-out',
    };

    const modalStyle = {
        borderRadius: '10px',
        height: '100%',
        width: '100%',
        backgroundColor: '#1a1a1a',
        zIndex: 1003,
        padding: '25px',
        fontFamily: "'Segoe UI', 'Roboto', sans-serif",
        display: 'flex',
        flexDirection: 'column',
    };

    const overlayStyle = {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        backdropFilter: 'blur(5px)',
        zIndex: 1001,
    };

    const inputStyle = {
        padding: '8px 12px',
        backgroundColor: '#2a2a2a',
        color: '#E0E0E0',
        border: '1px solid #00BCD4',
        borderRadius: '6px',
        fontSize: '1em',
        outline: 'none',
        transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
        width: '100%',
        boxSizing: 'border-box',
        flexGrow: 1,
        minHeight: '40px',
    };

    const selectStyle = {
        ...inputStyle,
        cursor: 'pointer',
    };

    const buttonStyle = {
        padding: '10px 20px',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '1em',
        fontWeight: 'bold',
        transition: 'background-color 0.2s ease, transform 0.1s ease',
        minWidth: '100px',
        boxShadow: '0 2px 5px rgba(0,0,0,0.3)',
        whiteSpace: 'nowrap',
    };

    const renderDataFields = (dataToRender) => {
        if (typeof dataToRender === 'string') {
            return <p style={{ color: '#E0E0E0', lineHeight: '1.6', fontSize: '1.05em' }}>{dataToRender}</p>;
        }

        if (typeof dataToRender === 'object' && dataToRender !== null) {
            const items = [];

            if (dataToRender.title) items.push(<h3 key="title" style={{ color: '#00F0FF', marginBottom: '15px' }}>{dataToRender.title}</h3>);
            if (dataToRender.name && !dataToRender.title) items.push(<h3 key="name" style={{ color: '#00F0FF', marginBottom: '15px' }}>{dataToRender.name}</h3>);
            if (dataToRender.description) items.push(<p key="desc" style={{ color: '#AAA', marginBottom: '20px' }}>{dataToRender.description}</p>);

            const keysToRender = Object.entries(dataToRender).filter(
                ([key]) => !['title', 'name', 'description', 'icon', 'image', 'img', 'actions'].includes(key)
            );

            if (keysToRender.length > 0) {
                items.push(
                    <ul key="fields" style={{ listStyle: 'none', padding: 0 }}>
                        {keysToRender.map(([key, value]) => (
                            <li key={key} style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <strong style={{ color: '#EEE', minWidth: '100px' }}>
                                    {key.charAt(0).toUpperCase() + key.slice(1)}:
                                </strong>
                                {editableFields[key] ? (
                                    <input
                                        type="text"
                                        value={editabledata[key] || ''}
                                        onChange={(e) => handleInputChange(key, e.target.value)}
                                        style={inputStyle}
                                        placeholder={`Enter ${key}`}
                                    />
                                ) : Array.isArray(value) && value.every(v => typeof v === 'string' || typeof v === 'number') ? (
                                    <select
                                        value={editabledata[key] || (value.length > 0 ? value[0] : '')}
                                        onChange={(e) => handleInputChange(key, e.target.value)}
                                        style={selectStyle}
                                    >
                                        {value.map((option, idx) => (
                                            <option key={idx} value={option}>{String(option)}</option>
                                        ))}
                                    </select>
                                ) : typeof value === 'object' && value !== null ? (
                                    <pre style={{
                                        backgroundColor: '#2a2a2a',
                                        padding: '8px',
                                        borderRadius: '6px',
                                        overflowX: 'auto',
                                        fontSize: '0.9em',
                                        color: '#AAA',
                                        flexGrow: 1,
                                        whiteSpace: 'pre-wrap',
                                        wordBreak: 'break-all',
                                        minHeight: '40px', // Retain height
                                        display: 'flex', // Use flex to center text vertically if it's small
                                        alignItems: 'center',
                                    }}>
                                        {JSON.stringify(value, null, 2)}
                                    </pre>
                                ) : (
                                    <span style={{ color: '#E0E0E0', flexGrow: 1, minHeight: '40px', display: 'flex', alignItems: 'center' }}>{String(value)}</span>
                                )}
                            </li>
                        ))}
                    </ul>
                );
            }

            return items;
        }

        return <p style={{ color: '#AAA' }}>No data to display.</p>;
    };

    const actions = Array.isArray(modalData?.actions) ? modalData.actions : [];

    return (
        <>
            <div
                className={classname}
                style={{
                    padding: '6px',
                    borderRadius: '20px',
                    background: `linear-gradient(270deg, 
                        cyan, 
                        blue, 
                        cyan)`,
                    backgroundSize: '400% 400%',
                    animation: 'gradientBorder 6s ease infinite',
                    zIndex: 109,
                    width: '100%',
                    height: '100%',
                    boxSizing: 'border-box',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                }}
            >
                <div style={{
                    width: '100%',
                    height: '100%',
                    background: '#1a1a1a',
                    padding: '6px',
                    borderRadius: '20px',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: 110,
                }}>

                    <div style={{
                        position: 'relative',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        marginBottom: '20px',
                    }}>
                        <h2 style={{ color: '#00F0FF', margin: 0, paddingRight: '40px' }}>{modalData.name}</h2>
                        <button
                            onClick={closeModal}
                            style={{
                                background: 'none',
                                border: 'none',
                                color: '#AAA',
                                fontSize: '1.8em',
                                cursor: 'pointer',
                                position: 'absolute',
                                top: '0',
                                right: '0',
                                zIndex: 1,
                            }}
                            onMouseEnter={e => e.currentTarget.style.color = '#00F0FF'}
                            onMouseLeave={e => e.currentTarget.style.color = '#AAA'}
                        >
                            &times;
                        </button>
                    </div>

                    <div style={{
                        flexGrow: 1,
                        overflowY: 'auto',
                        paddingRight: '10px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'flex-end',
                        marginBottom: actions.length > 0 ? '20px' : '0px',
                    }}>
                        {renderDataFields(modalData)}
                    </div>

                    {actions.length > 0 && (
                        <div style={{
                            display: 'flex',
                            justifyContent: 'flex-start',
                            gap: '15px',
                            paddingTop: '20px',
                            borderTop: '1px solid #333',
                            flexShrink: 0,
                            flexWrap: 'wrap',
                        }}>
                            {actions.map((action, index) => (
                                <button
                                    key={index}
                                    onClick={() => {
                                        if (action.url) {
                                            onButtonClick(action, `link`)
                                        } else {
                                            closeModal()
                                            action.action = editabledata
                                            onButtonClick(action, `action`)
                                        }
                                    }}
                                    style={{
                                        ...buttonStyle,
                                        background: action.type === 'primary'
                                            ? `linear-gradient(45deg, ${theme.primaryColor}, ${theme.secondaryColor})`
                                            : 'linear-gradient(45deg, #6c757d, #5a6268)',
                                        color: 'white',
                                        boxShadow: action.type === 'primary'
                                            ? '0 4px 10px rgba(0, 123, 255, 0.4)'
                                            : '0 4px 10px rgba(108, 117, 125, 0.4)'
                                    }}
                                >
                                    {action.text}
                                </button>
                            ))}
                        </div>
                    )}
                </div >
            </div>
        </>
    );
}
const JsonBuilderModal = ({ onClose, onSave }) => {
    const {
        system,
        setSystem,
        communicate,
        closeModal,
        openModal,
        setCurrentModal,
    } = useSystem();

    const [jsonObject, setJsonObject] = useState(system.modal || {});
    const [currentPath, setCurrentPath] = useState([]);
    const [popOutEditor, setPopOutEditor] = useState({
        isOpen: false,
        path: [],
        value: '',
        isTextArea: false,
        isKey: false,
        originalKey: '',
        currentType: 'string',
    });
    const truncateString = (str, maxLength) => {
        if (typeof str !== 'string') return String(str);
        if (str.length <= maxLength) return str;
        return str.substring(0, maxLength - 3) + '...';
    };
    const inferType = (value) => {
        if (typeof value === 'boolean') return 'boolean';
        if (typeof value === 'number') return 'number';
        if (value === null) return 'null';
        return 'string';
    };
    const modalStyle = {
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        backgroundColor: '#1a1a1a',
        backgroundImage: 'linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%)',
        border: '1px solid #00BCD4',
        borderRadius: '12px',
        padding: '30px',
        boxShadow: '0 8px 30px rgba(0, 0, 0, 0.6)',
        zIndex: 1002,
        color: 'white',
        maxHeight: '90vh',
        overflowY: 'auto',
        width: 'clamp(300px, 90vw, 1600px)',
        fontFamily: "'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif",
        transition: 'all 0.3s ease-in-out',
        display: 'flex',
        flexDirection: 'column',
    };

    const overlayStyle = {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        backdropFilter: 'blur(5px)',
        zIndex: 1001,
    };

    const buttonStyle = {
        padding: '10px 20px',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '1em',
        fontWeight: 'bold',
        transition: 'background-color 0.2s ease, transform 0.1s ease',
        minWidth: '100px',
        boxShadow: '0 2px 5px rgba(0,0,0,0.3)'
    };

    const baseInputDisplayStyles = {
        padding: '8px 12px',
        backgroundColor: '#2a2a2a',
        color: '#E0E0E0',
        border: '1px solid #00BCD4',
        borderRadius: '6px',
        fontSize: '1em',
        outline: 'none',
        transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
        boxSizing: 'border-box',
        minHeight: '40px',
        display: 'flex',
        alignItems: 'center',
    };

    const inputStyle = {
        ...baseInputDisplayStyles,
        flexGrow: 1,
        width: '100%',
    };

    const popOutModalStyle = {
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        backgroundColor: '#1a1a1a',
        border: '1px solid #00BCD4',
        borderRadius: '12px',
        padding: '20px',
        boxShadow: '0 8px 30px rgba(0, 0, 0, 0.7)',
        zIndex: 1004,
        width: 'clamp(280px, 95vw, 600px)',
        maxHeight: '80vh',
        display: 'flex',
        flexDirection: 'column',
        gap: '15px',
    };

    const popOutInputStyle = {
        ...baseInputDisplayStyles,
        height: 'auto',
        minHeight: '100px',
        resize: 'vertical',
        flexGrow: 1,
        whiteSpace: 'pre-wrap',
        overflow: 'auto',
    };

    const typeSelectStyle = {
        ...baseInputDisplayStyles,
        width: 'auto',
        flexGrow: 0,
        minWidth: '100px',
        backgroundColor: '#3a3a3a',
        color: '#E0E0E0',
        border: '1px solid #00BCD4',
        cursor: 'pointer',
    };


    const getCurrentViewObject = useCallback(() => {
        let current = jsonObject;
        for (const key of currentPath) {
            if (typeof current === 'object' && current !== null && current.hasOwnProperty(key)) {
                current = current[key];
            } else {
                return jsonObject;
            }
        }
        return current;
    }, [jsonObject, currentPath]);

    const drillInto = (key) => {
        setCurrentPath(prev => [...prev, key]);
    };

    const goBack = () => {
        setCurrentPath(prev => prev.slice(0, -1));
    };

    const updateValue = (path, value) => {
        setJsonObject(prev => {
            const newObj = JSON.parse(JSON.stringify(prev));
            let current = newObj;
            for (let i = 0; i < path.length - 1; i++) {
                if (typeof current[path[i]] !== 'object' || current[path[i]] === null) {
                    current[path[i]] = {};
                }
                current = current[path[i]];
            }
            current[path[path.length - 1]] = value;
            return newObj;
        });
    };

    const updateKey = (path, originalKey, newKey) => {
        if (originalKey === newKey || newKey === '') return;

        setJsonObject(prev => {
            const newObj = JSON.parse(JSON.stringify(prev));
            let current = newObj;
            for (let i = 0; i < path.length - 1; i++) {
                current = current[path[i]];
            }

            if (typeof current === 'object' && current !== null && !Array.isArray(current)) {
                if (current.hasOwnProperty(newKey)) {
                    console.warn(`Key "${newKey}" already exists. Cannot rename "${originalKey}".`);
                    return prev;
                }
                const valueToMove = current[originalKey];
                delete current[originalKey];
                current[newKey] = valueToMove;
            }
            return newObj;
        });
    };

    const updateNodeName = (path, newName) => {
        setJsonObject(prev => {
            const newObj = JSON.parse(JSON.stringify(prev));
            let current = newObj;
            for (let i = 0; i < path.length; i++) {
                if (typeof current[path[i]] !== 'object' || current[path[i]] === null) {
                    return prev;
                }
                current = current[path[i]];
            }
            if (typeof current === 'object' && current !== null) {
                current['_name'] = newName;
            }
            return newObj;
        });
    };

    const addField = (path, type) => {
        setJsonObject(prev => {
            const newObj = JSON.parse(JSON.stringify(prev));
            let current = newObj;
            for (let i = 0; i < path.length; i++) {
                if (typeof current[path[i]] !== 'object' || current[path[i]] === null) {
                    current[path[i]] = {};
                }
                current = current[path[i]];
            }

            if (Array.isArray(current)) {
                const newItem = type === 'object' ? { _name: 'New Object' } : type === 'array' ? { _name: 'New Array', _is_array: true } : '';
                current.push(newItem);
            } else {
                let newKey = 'newField';
                let counter = 0;
                while (current.hasOwnProperty(newKey + (counter > 0 ? counter : ''))) {
                    counter++;
                }
                newKey = newKey + (counter > 0 ? counter : '');
                const newValue = type === 'object' ? { _name: 'New Object' } : type === 'array' ? { _name: 'New Array', _is_array: true } : '';
                current[newKey] = newValue;
            }
            return newObj;
        });
    };

    const deleteField = (path) => {
        setJsonObject(prev => {
            const newObj = JSON.parse(JSON.stringify(prev));
            let current = newObj;
            for (let i = 0; i < path.length - 1; i++) {
                current = current[path[i]];
            }
            if (Array.isArray(current)) {
                current.splice(path[path.length - 1], 1);
            } else {
                delete current[path[path.length - 1]];
            }
            return newObj;
        });
    };

    const openPopOut = (path, value, isKey = false, originalKey = '') => {
        setPopOutEditor({
            isOpen: true,
            path: path,
            value: String(value),
            isTextArea: String(value).length > 30 || String(value).includes('\n'),
            isKey: isKey,
            originalKey: originalKey,
            currentType: isKey ? 'string' : inferType(value),
        });
    };

    const closePopOut = (save = false) => {
        if (save) {
            if (popOutEditor.isKey) {
                const parentPath = popOutEditor.path.slice(0, popOutEditor.path.length - 1);
                updateKey(parentPath, popOutEditor.originalKey, popOutEditor.value);
            } else {
                let finalValue = popOutEditor.value;
                switch (popOutEditor.currentType) {
                    case 'number':
                        finalValue = parseFloat(finalValue);
                        if (isNaN(finalValue)) finalValue = 0;
                        break;
                    case 'boolean':
                        finalValue = finalValue === 'true';
                        break;
                    case 'null':
                        finalValue = null;
                        break;
                }
                updateValue(popOutEditor.path, finalValue);
            }
        }
        setPopOutEditor({
            isOpen: false,
            path: [],
            value: '',
            isTextArea: false,
            isKey: false,
            originalKey: '',
            currentType: 'string',
        });
    };


    const renderFields = (obj, path = [], isDrilledDown = false) => {
        if (typeof obj !== 'object' || obj === null) {
            const displayValue = truncateString(obj, 30);
            return (
                <div
                    onClick={() => openPopOut(path, obj, false)}
                    style={{
                        ...baseInputDisplayStyles,
                        flexGrow: 1,
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                    }}
                >
                    {displayValue}
                </div>
            );
        }

        const isCurrentObjAnArray = Array.isArray(obj);
        const entries = isCurrentObjAnArray
            ? obj.map((item, idx) => [`${idx}`, item])
            : Object.entries(obj).filter(([key]) => !['_name', '_is_array', 'action'].includes(key));

        return (
            <div style={{
                marginLeft: isDrilledDown ? '0px' : '20px',
                borderLeft: isDrilledDown ? 'none' : '1px solid #444',
                paddingLeft: isDrilledDown ? '0px' : '15px',
                paddingTop: '5px'
            }}>
                {entries.map(([key, value], index) => {
                    const currentItemPath = [...path, key];
                    const isNestedObject = typeof value === 'object' && value !== null;
                    const isArrayValue = Array.isArray(value);

                    let nodeDisplayName = '';
                    if (isNestedObject) {
                        nodeDisplayName = value._name || (isArrayValue ? `Array (${Object.keys(value).filter(k => !['_name', '_is_array'].includes(k)).length} items)` : `Object (${Object.keys(value).filter(k => !['_name', '_is_array'].includes(k)).length} fields)`);
                        nodeDisplayName = truncateString(nodeDisplayName, 25);
                    }

                    const displayKey = isCurrentObjAnArray ? `[${key}]` : truncateString(key, 15);

                    return (
                        <div key={currentItemPath.join('-')} style={{ marginBottom: '15px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'nowrap' }}>
                                <div
                                    onClick={() => isCurrentObjAnArray ? null : openPopOut(currentItemPath, key, true, key)}
                                    style={{
                                        ...baseInputDisplayStyles,
                                        minWidth: '80px',
                                        maxWidth: '120px',
                                        flexBasis: '25%',
                                        flexGrow: 0,
                                        flexShrink: 1,
                                        color: isCurrentObjAnArray ? '#00F0FF' : '#00F0FF',
                                        fontWeight: 'bold',
                                        cursor: isCurrentObjAnArray ? 'default' : 'pointer',
                                        whiteSpace: 'nowrap',
                                        overflow: 'hidden',
                                        textOverflow: 'ellipsis',
                                        opacity: isCurrentObjAnArray ? 0.8 : 1,
                                    }}
                                >
                                    {displayKey}
                                </div>
                                <div style={{ flexGrow: 1, display: 'flex', alignItems: 'center', gap: '10px', minWidth: '50px' }}>
                                    {isNestedObject ? (
                                        <>
                                            {!isArrayValue && (
                                                <input
                                                    type="text"
                                                    value={truncateString(obj[key]?._name || 'Object', 20)}
                                                    onChange={(e) => updateNodeName(currentItemPath, e.target.value)}
                                                    placeholder={"Object Name"}
                                                    style={{
                                                        ...inputStyle,
                                                        width: 'auto',
                                                        minWidth: '80px',
                                                        flexGrow: 1,
                                                        color: '#90EE90',
                                                        flexShrink: 1,
                                                    }}
                                                />
                                            )}
                                            <button
                                                onClick={() => drillInto(key)}
                                                style={{
                                                    ...buttonStyle,
                                                    background: isArrayValue
                                                        ? 'linear-gradient(45deg, #17a2b8, #138496)'
                                                        : 'linear-gradient(45deg, #ffc107, #e0a800)',
                                                    color: isArrayValue ? 'white' : 'black',
                                                    flexGrow: 1,
                                                    textAlign: 'left',
                                                    paddingLeft: '15px',
                                                    minWidth: 'unset',
                                                    whiteSpace: 'nowrap',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                }}
                                            >
                                                {nodeDisplayName}
                                                <span style={{ float: 'right', fontSize: '1.2em' }}>&raquo;</span>
                                            </button>
                                        </>
                                    ) : (
                                        renderFields(value, currentItemPath)
                                    )}
                                </div>
                                <button
                                    onClick={() => deleteField(currentItemPath)}
                                    style={{
                                        ...buttonStyle,
                                        background: 'linear-gradient(45deg, #dc3545, #c82333)',
                                        color: 'white',
                                        minWidth: '70px',
                                        fontSize: '0.85em',
                                        flexShrink: 0,
                                        marginLeft: 'auto',
                                    }}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    );
                })}

                <div style={{ display: 'flex', gap: '10px', marginTop: '15px', flexWrap: 'wrap' }}>
                    <button
                        onClick={() => addField(currentPath, 'string')}
                        style={{ ...buttonStyle, background: 'linear-gradient(45deg, #007bff, #0056b3)', color: 'white', fontSize: '0.9em', flexGrow: 1 }}
                    >
                        Add Field
                    </button>
                    <button
                        onClick={() => addField(currentPath, 'object')}
                        style={{ ...buttonStyle, background: 'linear-gradient(45deg, #ffc107, #e0a800)', color: 'black', fontSize: '0.9em', flexGrow: 1 }}
                    >
                        Add Object
                    </button>
                    <button
                        onClick={() => addField(currentPath, 'array')}
                        style={{ ...buttonStyle, background: 'linear-gradient(45deg, #17a2b8, #138496)', color: 'white', fontSize: '0.9em', flexGrow: 1 }}
                    >
                        Add Array
                    </button>
                </div>
            </div>
        );
    };

    const currentView = getCurrentViewObject();

    return ReactDOM.createPortal(
        <>
            <div style={overlayStyle} onClick={closeModal}></div>
            <div style={modalStyle}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
                    <h2 style={{ color: '#00F0FF', textShadow: '0 0 8px rgba(0, 240, 255, 0.5)', margin: 0 }}>JSON Builder 🛠️</h2>
                    {currentPath.length > 0 && (
                        <button
                            onClick={goBack}
                            style={{
                                ...buttonStyle,
                                background: 'linear-gradient(45deg, #6c757d, #5a6268)',
                                color: 'white',
                                boxShadow: '0 4px 10px rgba(108, 117, 125, 0.4)',
                                minWidth: 'unset',
                                padding: '8px 15px',
                            }}
                        >
                            &larr; Back
                        </button>
                    )}
                </div>

                {currentPath.length > 0 && (
                    <div style={{ marginBottom: '15px', color: '#BBB', fontSize: '0.9em' }}>
                        Path: {currentPath.map((key, idx) => (
                            <span key={idx} style={{ color: '#00F0FF' }}>
                                {idx > 0 && ' > '}
                                {typeof key === 'number' ? `[${key}]` : key}
                            </span>
                        ))}
                    </div>
                )}


                <div style={{
                    marginBottom: '25px',
                    border: '1px solid #333',
                    borderRadius: '8px',
                    padding: '15px',
                    backgroundColor: '#1c1c1c',
                    boxShadow: 'inset 0 0 8px rgba(0,0,0,0.3)',
                    flexGrow: 1,
                    overflowY: 'auto',
                }}>
                    {renderFields(currentView, currentPath, true)}
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '15px', flexShrink: 0 }}>
                    <button
                        onClick={async () => {
                            const cleanJsonObject = (obj) => {
                                if (Array.isArray(obj)) {
                                    return obj.map(item => cleanJsonObject(item));
                                } else if (typeof obj === 'object' && obj !== null) {
                                    const newObj = {};
                                    for (const key in obj) {
                                        if (key !== '_name' && key !== '_is_array' && obj.hasOwnProperty(key)) {
                                            newObj[key] = cleanJsonObject(obj[key]);
                                        }
                                    }
                                    return newObj;
                                }
                                return obj;
                            };

                            const objectToSave = cleanJsonObject(jsonObject);
                            console.log("Saving JSON:", objectToSave);

                            const response = await communicate({ name: `Web`, action: `Insert-Object`, object: objectToSave });
                            console.log(response)
                            if (response) {
                                closeModal();
                                setSystem(prev => ({ ...prev, loading: false, status: `Awaiting action response` }));
                                setCurrentModal(response.data.object);
                                openModal(`Reponse`);
                            }
                        }}
                        style={{
                            ...buttonStyle,
                            background: 'linear-gradient(45deg, #28a745, #218838)',
                            color: 'white',
                            boxShadow: '0 4px 10px rgba(40, 167, 69, 0.4)'
                        }}
                    >
                        Save JSON
                    </button>
                    <button
                        onClick={closeModal}
                        style={{
                            ...buttonStyle,
                            background: 'linear-gradient(45deg, #6c757d, #5a6268)',
                            color: 'white',
                            boxShadow: '0 4px 10px rgba(108, 117, 125, 0.4)'
                        }}
                    >
                        Cancel
                    </button>
                </div>
            </div>
            {popOutEditor.isOpen && ReactDOM.createPortal(
                <>
                    <div style={overlayStyle} onClick={() => closePopOut(false)}></div>
                    <div style={popOutModalStyle}>
                        <h3 style={{ color: '#00F0FF', margin: 0 }}>
                            Edit {popOutEditor.isKey ? 'Field Name' : 'Value'}
                        </h3>
                        {!popOutEditor.isKey && (
                            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                <span style={{ color: '#EEE', flexShrink: 0 }}>Type:</span>
                                <select
                                    value={popOutEditor.currentType}
                                    onChange={(e) => setPopOutEditor(prev => ({ ...prev, currentType: e.target.value }))}
                                    style={typeSelectStyle}
                                >
                                    <option value="string">String</option>
                                    <option value="number">Number</option>
                                    <option value="boolean">Boolean</option>
                                    <option value="null">Null</option>
                                </select>
                            </div>
                        )}
                        {popOutEditor.currentType === 'boolean' ? (
                            <select
                                value={popOutEditor.value === 'true' ? 'true' : 'false'}
                                onChange={(e) => setPopOutEditor(prev => ({ ...prev, value: e.target.value }))}
                                style={popOutInputStyle}
                            >
                                <option value="true">true</option>
                                <option value="false">false</option>
                            </select>
                        ) : popOutEditor.currentType === 'null' ? (
                            <div style={{
                                ...popOutInputStyle,
                                cursor: 'not-allowed',
                                backgroundColor: '#333',
                                justifyContent: 'center',
                                fontStyle: 'italic',
                                color: '#AAA'
                            }}>
                                null
                            </div>
                        ) : popOutEditor.isTextArea ? (
                            <textarea
                                value={popOutEditor.value}
                                onChange={(e) => setPopOutEditor(prev => ({ ...prev, value: e.target.value }))}
                                style={popOutInputStyle}
                            />
                        ) : (
                            <input
                                type={popOutEditor.currentType === 'number' ? 'number' : 'text'}
                                value={popOutEditor.value}
                                onChange={(e) => setPopOutEditor(prev => ({ ...prev, value: e.target.value }))}
                                style={popOutInputStyle}
                            />
                        )}
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                            <button
                                onClick={() => closePopOut(true)}
                                style={{
                                    ...buttonStyle,
                                    background: 'linear-gradient(45deg, #28a745, #218838)',
                                    color: 'white'
                                }}
                            >
                                Apply
                            </button>
                            <button
                                onClick={() => closePopOut(false)}
                                style={{
                                    ...buttonStyle,
                                    background: 'linear-gradient(45deg, #dc3545, #c82333)',
                                    color: 'white'
                                }}
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </>,
                document.body
            )}
        </>,
        document.body
    );
};

export default EtherealSystemModal;