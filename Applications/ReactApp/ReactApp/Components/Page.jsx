import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useSystem, useConfig, useUser, useTheme, usePage } from '../Context.jsx';
import { motion } from "framer-motion";
import Icon from '../Assets/Icon.jsx'
import Widget from './Widget.jsx'
import { SmallSVG } from '../Components/Logo.jsx'


import PageCard from '../Cards/PageCard.jsx'
import PortfolioCard from '../Cards/PortfolioCard.jsx'
import TimelineCard from '../Cards/TimelineCard.jsx'
import GridCard from '../Cards/GridCard.jsx'

import LoadingPanel from './LoadingPanel.jsx';
import EtherealSystemModal from './Modal.jsx'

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

const Page = ({ }) => {
    const { login, checkUser, system, setSystem, communicate } = useSystem();
    const { theme, setTheme } = useTheme();
    const { page, setPage } = usePage();
    const { user, setUser } = useUser();

    // State to hold the orientation status
    const [isPortrait, setIsPortrait] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            setIsPortrait(window.innerHeight > window.innerWidth);
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);


    if (!page || !page.type) return;
    if (isPortrait) return (
        <>
            {system.isLoading && system && (
                <>
                    <LoadingPanel />
                </>
            )}
            <div >
                <MobileContent page={page} />
            </div>
        </>
    )
    return (
        <>
            {system.isLoading && system && (
                <>
                    <LoadingPanel />
                </>
            )}
            <div >
                <Content page={page} />
            </div>
        </>
    );
};

const leftSideSection = ({ }) => {
    const { login, checkUser, system, setSystem, communicate } = useSystem();
    const { theme, setTheme } = useTheme();
    const { page, setPage } = usePage();
    const { user, setUser } = useUser();
    return (
        <>
            <div
                style={{

                }}>

            </div>
        </>
    )
}

const rightSideSection = ({ }) => {
    const { login, checkUser, system, setSystem, communicate } = useSystem();
    const { theme, setTheme } = useTheme();
    const { page, setPage } = usePage();
    const { user, setUser } = useUser();
    return (
        <>
            <div
                style={{

                }}>

            </div>
        </>
    )
}
const SectionMap = {
    PageCard: PageCard,
    PortfolioCard: PortfolioCard,
    TimelineCard: TimelineCard,
    GridCard: GridCard
};
const Content = () => {
    const { page, setPage, setViewmode } = usePage();
    const { theme, setTheme } = useTheme();
    const { user, setUser } = useUser();
    const {
        system,
        onButtonClick,
        closeModal
    } = useSystem();
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredData, setFilteredData] = useState(page[page.field]);
    const [selectedDropdownOption, setSelectedDropdownOption] = useState(null);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [highlightedIndex, setHighlightedIndex] = useState(-1);
    const searchInputRef = useRef(null);
    const suggestionsRef = useRef(null);
    const preventBodyScroll = useCallback((event) => {
        if (suggestionsRef.current && suggestionsRef.current.contains(event.target)) {
            return;
        }
        event.preventDefault();
    }, []);
    var data = page[page.field]
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                searchInputRef.current && !searchInputRef.current.contains(event.target) &&
                suggestionsRef.current && !suggestionsRef.current.contains(event.target)
            ) {
                setShowSuggestions(false);
                setHighlightedIndex(-1); // Reset highlight when closing
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('touchstart', handleClickOutside); // For mobile taps

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('touchstart', handleClickOutside);
        };
    }, []);
    useEffect(() => {
        if (showSuggestions) {
            document.body.style.overflow = 'hidden'; // Prevent body scroll
            document.addEventListener('touchmove', preventBodyScroll, { passive: false });
        } else {
            document.body.style.overflow = ''; // Restore body scroll
            document.removeEventListener('touchmove', preventBodyScroll);
        }
        // Clean up on component unmount
        return () => {
            document.body.style.overflow = '';
            document.removeEventListener('touchmove', preventBodyScroll);
        };
    }, [showSuggestions, preventBodyScroll]);
    useEffect(() => {
        let currentFiltered = data;
        Object.entries(system.filters).forEach(([field, criterion]) => {
            if (criterion.active && criterion.value) {
                currentFiltered = currentFiltered.filter(item => {
                    let itemValue = item[field];
                    if ((itemValue === undefined || itemValue === null) && item.details && typeof item.details === 'object') {
                        itemValue = item.details[field];
                    }
                    if (itemValue === undefined || itemValue === null) return false;
                    const lowerCaseItemValue = String(itemValue).toLowerCase();
                    const lowerCaseCriterionValue = String(criterion.value).toLowerCase();
                    switch (criterion.type) {
                        case 'text':
                            return lowerCaseItemValue.includes(lowerCaseCriterionValue);
                        case 'exact':
                            return lowerCaseItemValue === lowerCaseCriterionValue;
                        case 'present':
                            return itemValue !== undefined && itemValue !== null && itemValue !== '';
                        default:
                            return true;
                    }
                });
            }
        });
        if (searchTerm) {
            const lowerCaseSearchTerm = searchTerm.toLowerCase();
            currentFiltered = currentFiltered.filter(item => {
                const itemValues = Object.values(item);
                if (item.details && typeof item.details === 'object') {
                    itemValues.push(...Object.values(item.details));
                }
                return itemValues.some(value =>
                    String(value).toLowerCase().includes(lowerCaseSearchTerm)
                );
            });
        }

        setFilteredData(currentFiltered);
        setHighlightedIndex(-1);
        if (selectedDropdownOption && !currentFiltered.some(item => item.id === selectedDropdownOption.id)) {
            setSelectedDropdownOption(null);
            setSearchTerm('');
        } else if (!selectedDropdownOption && currentFiltered.length > 0 && !searchTerm) {
        }
    }, [searchTerm, data, system.filters, selectedDropdownOption]);

    const widgetSlots = [
        { name: 'left-top', className: 'left-top' },
        { name: 'right-top', className: 'right-top' },
        { name: 'left-middle', className: 'left-middle' },
        { name: 'right-middle', className: 'right-middle' },
        { name: 'left-bottom', className: 'left-bottom' },
        { name: 'right-bottom', className: 'right-bottom' },
    ];
    const renderWidgetWrapper = (content, index) => {
        if (theme) {
            return (
                <div
                    key={`wrapper-${index}`} // Add a key for list rendering
                    className='content-wrapper' // Apply the base wrapper styles
                    style={{
                        height: '100%', // Crucial: Make this wrapper fill its parent (.grid-item)
                        width: '100%',  // Crucial: Make this wrapper fill its parent (.grid-item)
                        display: 'flex', // Make it a flex container
                        background: `linear-gradient(270deg,${theme.primaryColor}, ${theme.secondaryColor}, ${theme.primaryColor})`,
                        backgroundSize: '400% 400%',
                        animation: 'gradientBorder 6s ease infinite',
                    }}
                >
                    <div // Apply the base wrapper styles
                        style={{
                            height: '100%', // Crucial: Make this wrapper fill its parent (.grid-item)
                            width: '100%',  // Crucial: Make this wrapper fill its parent (.grid-item)
                            display: 'flex', // Make it a flex container
                        }}> {/* Inner div for solid background */}
                        {content}
                    </div>
                </div>
            );
        }
    };


    if (!page || !page.type) {
        return <p style={{ color: 'white' }}>No content to display.</p>;
    }
    const Section = SectionMap[page.type];
    return (
        <div className='page'>
            {system.authenticated && user?.isAuthenticated ? (
                <>
                    {widgetSlots.map((slot, index) => {
                        if (user.widgets) {
                            const widgetData = user?.widgets[index];
                            return (
                                <div key={slot.name} className={`grid-item ${slot.className}`}>
                                    {widgetData ? (
                                        renderWidgetWrapper(<Widget widgetData={widgetData} />, index)
                                    ) : (
                                        <></>
                                    )}
                                </div>
                            );
                        }
                    })}
                </>
            ) : (
                <></>
            )}
            <div class="grid-item header"></div>
            <motion.div
                className="grid-item main-content-area"
                variants={pageCenterMotion()}
                initial="hidden"
                animate="show"
            >
                <div
                    style={{
                        zindex: 1,
                        height: '100%',
                        width: '100%',
                        transformStyle: 'preserve-3d',
                        transition: 'transform 0.8s',
                        borderRadius: '20px',
                        border: `2px dashed transparent`,
                        background: `linear-gradient(270deg,${theme.primaryColor}, ${theme.secondaryColor}, ${theme.primaryColor})`,
                        backgroundSize: '400% 400%',
                        animation: 'gradientBorder 6s ease infinite',
                    }}
                >
                    <div
                        style={{
                            zindex: 2,
                            height: '100%',
                            width: '100%',
                            border: `2px dashed transparent`,
                            borderRadius: '20px',
                            backgroundClip: 'padding-box',
                            backgroundColor: '#2a2a2a',
                        }}
                    >
                        <Section key={'0'} {...{ ['data']: page }} index={'0'} list={page[page.field]} />
                    </div>
                </div>
            </motion.div>
            <div class="grid-item right-sidebar"></div>
            <div class="grid-item footer-middle">
                <button onClick={() => {
                    setPage((prev) => ({
                        ...prev,
                        current: 'Home'
                    }));
                }} style={{
                    background: 'transparent',
                    border: `1px solid transparent`,
                    borderRadius: '6px',
                    padding: '6px 12px',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    zIndex: 6,
                }}>
                    <SmallSVG state={'default'} hovered={true} loading={false} />
                </button>
            </div>
            <div class="grid-item footer">Empurion.net - Personal developed cloud network.</div>

        </div >
    );
};

const MobileContent = () => {
    const { page, setPage, setViewmode } = usePage();
    const { theme, setTheme } = useTheme();
    const { user, setUser } = useUser();
    const {
        system,
        onButtonClick,
        closeModal
    } = useSystem();
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredData, setFilteredData] = useState(page[page.field]);
    const [selectedDropdownOption, setSelectedDropdownOption] = useState(null);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [highlightedIndex, setHighlightedIndex] = useState(-1);
    const searchInputRef = useRef(null);
    const suggestionsRef = useRef(null);
    const preventBodyScroll = useCallback((event) => {
        if (suggestionsRef.current && suggestionsRef.current.contains(event.target)) {
            return;
        }
        event.preventDefault();
    }, []);
    var data = page[page.field]
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                searchInputRef.current && !searchInputRef.current.contains(event.target) &&
                suggestionsRef.current && !suggestionsRef.current.contains(event.target)
            ) {
                setShowSuggestions(false);
                setHighlightedIndex(-1); // Reset highlight when closing
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('touchstart', handleClickOutside); // For mobile taps

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('touchstart', handleClickOutside);
        };
    }, []);
    useEffect(() => {
        if (showSuggestions) {
            document.body.style.overflow = 'hidden'; // Prevent body scroll
            document.addEventListener('touchmove', preventBodyScroll, { passive: false });
        } else {
            document.body.style.overflow = ''; // Restore body scroll
            document.removeEventListener('touchmove', preventBodyScroll);
        }
        // Clean up on component unmount
        return () => {
            document.body.style.overflow = '';
            document.removeEventListener('touchmove', preventBodyScroll);
        };
    }, [showSuggestions, preventBodyScroll]);
    useEffect(() => {
        let currentFiltered = data;
        Object.entries(system.filters).forEach(([field, criterion]) => {
            if (criterion.active && criterion.value) {
                currentFiltered = currentFiltered.filter(item => {
                    let itemValue = item[field];
                    if ((itemValue === undefined || itemValue === null) && item.details && typeof item.details === 'object') {
                        itemValue = item.details[field];
                    }
                    if (itemValue === undefined || itemValue === null) return false;
                    const lowerCaseItemValue = String(itemValue).toLowerCase();
                    const lowerCaseCriterionValue = String(criterion.value).toLowerCase();
                    switch (criterion.type) {
                        case 'text':
                            return lowerCaseItemValue.includes(lowerCaseCriterionValue);
                        case 'exact':
                            return lowerCaseItemValue === lowerCaseCriterionValue;
                        case 'present':
                            return itemValue !== undefined && itemValue !== null && itemValue !== '';
                        default:
                            return true;
                    }
                });
            }
        });
        if (searchTerm) {
            const lowerCaseSearchTerm = searchTerm.toLowerCase();
            currentFiltered = currentFiltered.filter(item => {
                const itemValues = Object.values(item);
                if (item.details && typeof item.details === 'object') {
                    itemValues.push(...Object.values(item.details));
                }
                return itemValues.some(value =>
                    String(value).toLowerCase().includes(lowerCaseSearchTerm)
                );
            });
        }

        setFilteredData(currentFiltered);
        setHighlightedIndex(-1);
        if (selectedDropdownOption && !currentFiltered.some(item => item.id === selectedDropdownOption.id)) {
            setSelectedDropdownOption(null);
            setSearchTerm('');
        } else if (!selectedDropdownOption && currentFiltered.length > 0 && !searchTerm) {
        }
    }, [searchTerm, data, system.filters, selectedDropdownOption]);


    if (!page || !page.type) {
        return <p style={{ color: 'white' }}>No content to display.</p>;
    }
    const Section = SectionMap[page.type];
    return (
        <div className='page'>
            <motion.div
                className="grid-item main-content-area"
                variants={pageCenterMotion()}
                initial="hidden"
                animate="show"
            >
                <div
                    style={{
                        zindex: 1,
                        height: '100%',
                        width: '100%',
                        transformStyle: 'preserve-3d',
                        transition: 'transform 0.8s',
                        borderRadius: '20px',
                        border: `2px dashed transparent`,
                        background: `linear-gradient(270deg,${theme.primaryColor}, ${theme.secondaryColor}, ${theme.primaryColor})`,
                        backgroundSize: '400% 400%',
                        animation: 'gradientBorder 6s ease infinite',
                    }}
                >
                    <div
                        style={{
                            zindex: 2,
                            height: '100%',
                            width: '100%',
                            border: `2px dashed transparent`,
                            borderRadius: '20px',
                            backgroundClip: 'padding-box',
                            backgroundColor: '#2a2a2a',
                        }}
                    >
                        <Section key={'0'} {...{ ['data']: page }} index={'0'} list={page[page.field]} />
                    </div>
                </div>
            </motion.div>
            <div class="grid-item footer-middle">
                <button onClick={() => {
                    setPage((prev) => ({
                        ...prev,
                        current: 'Home'
                    }));
                }} style={{
                    background: 'transparent',
                    border: `1px solid transparent`,
                    borderRadius: '6px',
                    padding: '6px 12px',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    zIndex: 6,
                }}>
                    <SmallSVG state={'default'} hovered={true} loading={false} />
                </button>
            </div>
            {
                !system.modal_open === false && (
                    <EtherealSystemModal
                        content={system.modal}
                        onApply={() => {

                        }}
                        onClose={() => {
                            closeModal()
                        }}
                    />
                )
            }
        </div >
    );
};

const SectionOne = ({ entity, data, list }) => {
    const [startIndex, setStartIndex] = useState(0);
    const itemsPerPage = 5;
    const Section = SectionMap[entity];

    const itemWidthWithGap = 370;

    return (
        <>
            <div >
                <div
                >
                    <div
                        style={{
                            height: '100%',
                            gap: '20px',
                            transition: 'transform 0.5s ease-in-out',
                            transform: `translateX(-${startIndex * itemWidthWithGap}px)`,
                        }}
                    >

                    </div>
                </div>
            </div>
        </>
    )
}
const SectionTwo = ({ entity, data }) => {
    const { page, setPage, setViewmode } = usePage();
    const {
        system,
        onButtonClick,
        closeModal
    } = useSystem();
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredData, setFilteredData] = useState(data);
    const [selectedDropdownOption, setSelectedDropdownOption] = useState(null);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [highlightedIndex, setHighlightedIndex] = useState(-1);
    const searchInputRef = useRef(null);
    const suggestionsRef = useRef(null);
    const preventBodyScroll = useCallback((event) => {
        if (suggestionsRef.current && suggestionsRef.current.contains(event.target)) {
            // Allow scrolling within the suggestions list itself
            return;
        }
        event.preventDefault();
    }, []);
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                searchInputRef.current && !searchInputRef.current.contains(event.target) &&
                suggestionsRef.current && !suggestionsRef.current.contains(event.target)
            ) {
                setShowSuggestions(false);
                setHighlightedIndex(-1); // Reset highlight when closing
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('touchstart', handleClickOutside); // For mobile taps

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('touchstart', handleClickOutside);
        };
    }, []);
    useEffect(() => {
        if (showSuggestions) {
            document.body.style.overflow = 'hidden'; // Prevent body scroll
            document.addEventListener('touchmove', preventBodyScroll, { passive: false });
        } else {
            document.body.style.overflow = ''; // Restore body scroll
            document.removeEventListener('touchmove', preventBodyScroll);
        }
        // Clean up on component unmount
        return () => {
            document.body.style.overflow = '';
            document.removeEventListener('touchmove', preventBodyScroll);
        };
    }, [showSuggestions, preventBodyScroll]);
    useEffect(() => {
        let currentFiltered = data;
        Object.entries(system.filters).forEach(([field, criterion]) => {
            if (criterion.active && criterion.value) {
                currentFiltered = currentFiltered.filter(item => {
                    let itemValue = item[field];
                    if ((itemValue === undefined || itemValue === null) && item.details && typeof item.details === 'object') {
                        itemValue = item.details[field];
                    }
                    if (itemValue === undefined || itemValue === null) return false;
                    const lowerCaseItemValue = String(itemValue).toLowerCase();
                    const lowerCaseCriterionValue = String(criterion.value).toLowerCase();
                    switch (criterion.type) {
                        case 'text':
                            return lowerCaseItemValue.includes(lowerCaseCriterionValue);
                        case 'exact':
                            return lowerCaseItemValue === lowerCaseCriterionValue;
                        case 'present':
                            return itemValue !== undefined && itemValue !== null && itemValue !== '';
                        default:
                            return true;
                    }
                });
            }
        });
        if (searchTerm) {
            const lowerCaseSearchTerm = searchTerm.toLowerCase();
            currentFiltered = currentFiltered.filter(item => {
                const itemValues = Object.values(item);
                if (item.details && typeof item.details === 'object') {
                    itemValues.push(...Object.values(item.details));
                }
                return itemValues.some(value =>
                    String(value).toLowerCase().includes(lowerCaseSearchTerm)
                );
            });
        }

        setFilteredData(currentFiltered);
        setHighlightedIndex(-1);
        if (selectedDropdownOption && !currentFiltered.some(item => item.id === selectedDropdownOption.id)) {
            setSelectedDropdownOption(null);
            setSearchTerm('');
        } else if (!selectedDropdownOption && currentFiltered.length > 0 && !searchTerm) {
        }
    }, [searchTerm, data, system.filters, selectedDropdownOption]);


    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setShowSuggestions(true);
        setHighlightedIndex(-1);
    };

    const handleSuggestionClick = (item) => {
        setSelectedDropdownOption(item);
        setSearchTerm(item.title || item.name || '');
        setShowSuggestions(false);
        setHighlightedIndex(-1);
    };

    const handleSelectEntityFromList = (entityToSelect) => {
        setSelectedDropdownOption(entityToSelect);
        setSearchTerm(entityToSelect.title || entityToSelect.name || '');
        setViewmode('card');
    };

    const Section = SectionMap[entity] || SectionMap.default;
    const allKeys = Array.from(new Set(data?.flatMap(item => Object.keys(item)) || []));
    return (
        <>
            <div style={{
                marginTop: 10,
                overflowX: 'hidden',
            }}>
                <div style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
                    <button
                        onClick={() => { setViewmode(`badge`) }}
                        title="Viewmode: Badge"
                        style={{
                            cursor: 'pointer',
                            background: 'transparent',
                            border: 'transparent',
                            padding: '0',
                            margin: '0',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <span role="img" aria-label="Menu">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                width="24"
                                height="24"
                                fill={system.view_mode === 'badge' ? 'cyan' : 'white'}
                            >
                                <path d="M23.25 7.5h-9.5c-.414 0-.75.336-.75.75s.336.75.75.75h9.5c.414 0 .75-.336.75-.75s-.336-.75-.75-.75z"></path>
                                <path d="M23.25 10.5h-9.5c-.414 0-.75.336-.75.75s.336.75.75.75h9.5c.414 0 .75-.336.75-.75s-.336-.75-.75-.75z"></path>
                                <path d="M23.25 13.5h-9.5c-.414 0-.75.336-.75.75s.336.75.75.75h9.5c.414 0 .75-.336.75-.75s-.336-.75-.75-.75z"></path>
                                <path d="M23.25 16.5h-9.5c-.414 0-.75.336-.75.75s.336.75.75.75h9.5c.414 0 .75-.336.75-.75s-.336-.75-.75-.75z"></path>
                                <path d="M23.25 19.5h-9.5c-.414 0-.75.336-.75.75s.336.75.75.75h9.5c.414 0 .75-.336.75-.75s-.336-.75-.75-.75z"></path>
                                <path d="M1.75 15h7.5c.965 0 1.75-.785 1.75-1.75v-4c0-.965-.785-1.75-1.75-1.75h-7.5c-.965 0-1.75.785-1.75 1.75v4c0 .965.785 1.75 1.75 1.75z"></path>
                                <path d="M1.75 24h7.5c.965 0 1.75-.785 1.75-1.75v-4c0-.965-.785-1.75-1.75-1.75h-7.5c-.965 0-1.75.785-1.75 1.75v4c0 .965.785 1.75 1.75 1.75z"></path>
                                <path d="M23.25 22.5h-9.5c-.414 0-.75.336-.75.75s.336.75.75.75h9.5c.414 0 .75-.336.75-.75s-.336-.75-.75-.75z"></path>
                                <path d="M22.25 0h-12.5c-.965 0-1.75.785-1.75 1.75v2.5c0 .965.785 1.75 1.75 1.75h12.5c.965 0 1.75-.785 1.75-1.75v-2.5c0-.965-.785-1.75-1.75-1.75z"></path>
                                <path d="M3 3m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"></path>
                            </svg>
                        </span>
                    </button>
                    <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <input
                            ref={searchInputRef}
                            type="text"
                            placeholder=""
                            value={searchTerm}
                            onChange={handleSearchChange}
                            onFocus={() => setShowSuggestions(true)}
                            onKeyDown={(e) => {
                                if (!showSuggestions || filteredData.length === 0) return;
                                if (e.key === 'ArrowDown') {
                                    e.preventDefault();
                                    setHighlightedIndex(prevIndex =>
                                        (prevIndex + 1) % filteredData.length
                                    );
                                    if (suggestionsRef.current) {
                                        const itemElement = suggestionsRef.current.children[highlightedIndex + 1];
                                        if (itemElement) {
                                            itemElement.scrollIntoView({ block: 'nearest' });
                                        }
                                    }
                                } else if (e.key === 'ArrowUp') {
                                    e.preventDefault();
                                    setHighlightedIndex(prevIndex =>
                                        (prevIndex - 1 + filteredData.length) % filteredData.length
                                    );
                                    if (suggestionsRef.current) {
                                        const itemElement = suggestionsRef.current.children[highlightedIndex - 1];
                                        if (itemElement) {
                                            itemElement.scrollIntoView({ block: 'nearest' });
                                        }
                                    }
                                } else if (e.key === 'Enter') {
                                    if (highlightedIndex !== -1) {
                                        handleSuggestionClick(filteredData[highlightedIndex]);
                                    } else if (searchTerm && filteredData.length === 1 && (filteredData[0].title || filteredData[0].name)?.toLowerCase() === searchTerm.toLowerCase()) {
                                        handleSuggestionClick(filteredData[0]);
                                    } else {
                                        setShowSuggestions(false);
                                    }
                                    e.preventDefault();
                                } else if (e.key === 'Escape') {
                                    setShowSuggestions(false);
                                    setHighlightedIndex(-1);
                                }
                            }}
                            style={{
                                padding: '8px',
                                fontSize: '1em',
                                borderRadius: '4px',
                                border: '1px solid #ccc',
                                width: '250px',
                                backgroundColor: '#444',
                                color: 'white',
                            }}
                        />
                        <button
                            onClick={() => {
                                setSearchTerm(' ')
                                if (system.view_mode === 'card') {
                                    setViewmode('badge')
                                }
                            }}
                            style={{
                                position: 'absolute',
                                right: '10px',
                                cursor: 'pointer',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                background: 'transparent',
                                border: 'transparent',
                                padding: '0',
                                margin: '0',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}>
                            &times;
                        </button>
                        {showSuggestions && searchTerm && filteredData.length > 0 && (
                            <div
                                ref={suggestionsRef}
                                style={{
                                    position: 'absolute',
                                    bottom: 'calc(100% + 5px)',
                                    left: '0',
                                    zIndex: 10,
                                    backgroundColor: '#333',
                                    border: '1px solid #555',
                                    borderRadius: '4px',
                                    maxHeight: '200px',
                                    overflowY: 'scroll',
                                    width: '250px',
                                    WebkitOverflowScrolling: 'touch',
                                    touchAction: 'pan-y',
                                }}
                            >
                                {filteredData.map((item, index) => (
                                    <div
                                        key={item.id || item.name || item.title || index}
                                        onClick={() => handleSuggestionClick(item)}
                                        style={{
                                            padding: '8px 12px',
                                            cursor: 'pointer',
                                            color: 'white',
                                            borderBottom: '1px solid #444',
                                            backgroundColor: index === highlightedIndex ? '#555' : 'transparent',
                                        }}
                                        onMouseOver={() => setHighlightedIndex(index)}
                                        onMouseOut={() => setHighlightedIndex(-1)}
                                    >
                                        {item.title || item.name || item.id || JSON.stringify(item)}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                    <button
                        onClick={() => { setViewmode(`list`) }}
                        title="Viewmode: List"
                        style={{
                            cursor: 'pointer',
                            background: 'transparent',
                            border: 'transparent',
                            padding: '0',
                            margin: '0',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <span role="img" aria-label="Badges">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                width="30"
                                height="30"
                                fill={system.view_mode === 'list' ? 'cyan' : 'white'}                            >
                                <path d="M15 17.75a6.75 6.75 0 1 1 6.75-6.75 6.758 6.758 0 0 1 -6.75 6.75zm0-12a5.25 5.25 0 1 0 5.25 5.25 5.256 5.256 0 0 0 -5.25-5.25z"></path>
                                <path d="M22 19.75a.751.751 0 0 1 -.565-.256l-3.05-3.494a.75.75 0 0 1 1.13-.987l3.05 3.49a.75.75 0 0 1 -.565 1.247z"></path>
                                <path d="M8 6.75h-6a.75.75 0 0 1 0-1.5h6a.75.75 0 0 1 0 1.5z"></path>
                                <path d="M6 10.75h-4a.75.75 0 0 1 0-1.5h4a.75.75 0 0 1 0 1.5z"></path>
                                <path d="M7 14.75h-5a.75.75 0 0 1 0-1.5h5a.75.75 0 0 1 0 1.5z"></path>
                            </svg>
                        </span>
                    </button>
                    <button
                        title="Notifications"
                        onClick={() => {

                        }}
                        onMouseEnter={() => {

                        }}
                        onMouseLeave={() => {

                        }}
                        style={{
                            cursor: 'pointer',
                            background: 'transparent',
                            border: 'none',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: 0,
                            margin: 0,
                        }}
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 512 512"
                            width="28"
                            height="28"
                        >
                            <circle
                                cx="192"
                                cy="192"
                                r="200"
                                fill={"#444"}
                            />
                            <path
                                d="M261.492162,362.667219 C256.316141,398.851421 225.197231,426.666667 187.581722,426.666667 
          C149.966213,426.666667 118.847303,398.851421 113.671282,362.667219 Z 
          M0,341.333333 L42.6666667,219.52 L42.6666667,170.666667 
          C42.6666667,76.3733333 109.44,0 192,0 
          C203.232451,0.712633806 214.336364,2.79014004 225.066667,6.18666667 
          C294.186667,21.9733333 341.333333,96 341.333333,176.853333 
          L341.333333,219.52 L384,341.333333 L0,341.333333 Z"
                                fill="#fff"
                            />
                        </svg>
                    </button>
                </div>
                <div className='section-two-content' style={{
                    overflowY: 'auto',
                    WebkitOverflowScrolling: 'touch',
                    touchAction: 'pan-y',
                    display: 'flex',
                    overflowX: 'hidden',
                    alignItems: 'center',
                    gap: '10px',
                    justifyContent: system.view_mode === 'card' ? 'center' : 'flex-start',
                    flexGrow: 1,
                    width: '100%'
                }}>
                    {/* Conditional Rendering for Views */}
                    {system.view_mode === 'card' && selectedDropdownOption && (
                        <div
                            style={{
                                display: 'flex',
                                width: '100%',
                                boxSizing: 'border-box',
                            }}
                        >
                            <Section key={selectedDropdownOption.id} data={selectedDropdownOption} />
                        </div>
                    )}
                    {system.view_mode === 'list' && filteredData.length > 0 && (
                        <div
                            style={{
                                flexGrow: 1,
                                maxHeight: '100%',
                                maxWidth: '99%',
                                border: 'none',
                                padding: '0',
                                backgroundColor: 'transparent',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'flex-start',
                                height: '100%',
                                overflowX: 'hidden',
                                overflowY: 'auto',
                                WebkitOverflowScrolling: 'touch',
                                touchAction: 'pan-y',
                            }}
                        >
                            <table style={{
                                maxWidth: '99%',
                                width: '99%',
                                overflowX: 'hidden',
                                borderCollapse: 'collapse',
                                color: 'white',
                            }}>
                                <thead>
                                    <tr style={{ width: 30, textAlign: 'right', alignItems: 'right', }}>
                                        <th style={{ border: '1px solid #555', padding: '8px', textAlign: 'left', backgroundColor: 'transparent' }}>

                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 24 24"
                                                width="30"
                                                height="30"
                                                fill={'white'}                            >
                                                <path d="M15 17.75a6.75 6.75 0 1 1 6.75-6.75 6.758 6.758 0 0 1 -6.75 6.75zm0-12a5.25 5.25 0 1 0 5.25 5.25 5.256 5.256 0 0 0 -5.25-5.25z"></path>
                                                <path d="M22 19.75a.751.751 0 0 1 -.565-.256l-3.05-3.494a.75.75 0 0 1 1.13-.987l3.05 3.49a.75.75 0 0 1 -.565 1.247z"></path>
                                                <path d="M8 6.75h-6a.75.75 0 0 1 0-1.5h6a.75.75 0 0 1 0 1.5z"></path>
                                                <path d="M6 10.75h-4a.75.75 0 0 1 0-1.5h4a.75.75 0 0 1 0 1.5z"></path>
                                                <path d="M7 14.75h-5a.75.75 0 0 1 0-1.5h5a.75.75 0 0 1 0 1.5z"></path>
                                            </svg>
                                        </th>
                                        {system.authenticated && (
                                            <th style={{ border: '1px solid #555', padding: '8px', textAlign: 'left', backgroundColor: 'transparent' }}>Actions</th>
                                        )}
                                        <th style={{ border: '1px solid #555', padding: '8px', textAlign: 'left', backgroundColor: 'transparent' }}>Type</th>
                                        <th style={{ border: '1px solid #555', padding: '8px', textAlign: 'left', backgroundColor: 'transparent' }}>Title</th>
                                        <th style={{ border: '1px solid #555', padding: '8px', textAlign: 'left', backgroundColor: 'transparent' }}>Description</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredData.map((item, itemIndex) => (
                                        <tr key={item.id || `row-${itemIndex}`} style={{ textAlign: 'right', alignItems: 'right', width: 30, backgroundColor: 'transparent' }}>

                                            <td style={{ width: 30, border: '1px solid #555', padding: '8px', textAlign: 'center' }}>
                                                {item.icon && (
                                                    <>
                                                        <div
                                                            key={item.id || item.name || item.title}
                                                            onClick={() => {
                                                                if (item.link) {
                                                                    onButtonClick(item, `link`)
                                                                } else if (item.modal) {
                                                                    onButtonClick(item, `modal`)
                                                                } else if (item.JSONBuilder) {
                                                                    onButtonClick(item, `JSONBuilder`)
                                                                } else if (item.page) {
                                                                    onButtonClick(item, `page`)
                                                                } else {
                                                                    onButtonClick(item, `badge`)
                                                                    setSelectedDropdownOption(item)
                                                                    setViewmode('card');
                                                                    setSearchTerm(item.title || item.name || '');
                                                                }
                                                            }}
                                                            style={{
                                                                border: item.id === selectedDropdownOption?.id ? '2px solid cyan' : '1px solid #555',
                                                                borderRadius: '50%',
                                                                width: '50px',
                                                                height: '50px',
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                justifyContent: 'center',
                                                                backgroundColor: 'transparent',
                                                                cursor: 'pointer',
                                                                boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                                                                transition: 'border-color 0.2s ease',
                                                                flexShrink: 0,
                                                            }}
                                                            title={item.title || item.name || item.id}
                                                        >
                                                            {item.icon ? (
                                                                <div
                                                                    style={{
                                                                        display: 'flex',
                                                                        alignItems: 'center',
                                                                        justifyContent: 'center',
                                                                        width: '70%',
                                                                        height: '70%',
                                                                        borderRadius: '50%',
                                                                        objectFit: 'cover',
                                                                    }}
                                                                >
                                                                    <Icon
                                                                        viewbox={item.icon.viewbox}
                                                                        xmins={item.icon.xmins}
                                                                        paths={item.icon.paths}
                                                                        fill={item.id === selectedDropdownOption?.id ? 'cyan' : 'white'}
                                                                    />
                                                                </div>
                                                            ) : item.image ? (
                                                                <img
                                                                    src={item.image}
                                                                    alt={item.title || item.name || 'Image'}
                                                                    style={{ width: '70%', height: '70%', borderRadius: '50%', objectFit: 'cover' }}
                                                                />
                                                            ) : item.img ? (
                                                                <img
                                                                    src={item.img}
                                                                    alt={item.title || item.name || 'Image'}
                                                                    style={{ width: '70%', height: '70%', borderRadius: '50%', objectFit: 'cover' }}
                                                                />
                                                            ) : (
                                                                <span style={{ color: 'white', fontSize: '0.8em', textAlign: 'center', padding: '2px' }}>
                                                                    {(item.title || item.name || 'N/A').substring(0, 3)}
                                                                </span>
                                                            )}
                                                        </div>
                                                    </>
                                                )}
                                            </td>
                                            <td key={`${item.id}-title`} style={{ textAlign: 'left', border: '1px solid #555', padding: '8px', backgroundColor: 'transparent' }}>
                                                {item.actions && (
                                                    item.actions.map((action, index) => (
                                                        <div key={index} onClick={() => {
                                                            console.log(action)
                                                            if (action.link) {
                                                                onButtonClick(item, `link`)
                                                            } else if (action.modal) {
                                                                onButtonClick(item, `modal`)
                                                            } else if (action.JSONBuilder) {
                                                                onButtonClick(action, `JSONBuilder`)
                                                            } else if (action.payload) {
                                                                action.action = item
                                                                onButtonClick(action, `action`)
                                                            } else if (action.page) {
                                                                onButtonClick(action, `page`)
                                                            } else {
                                                                onButtonClick(action, `badge`)
                                                                setSelectedDropdownOption(action)
                                                                setViewmode('card');
                                                                setSearchTerm(action.title || action.name || '');
                                                            }
                                                        }}
                                                            style={{
                                                                border: action.id === selectedDropdownOption?.id ? '2px solid cyan' : '1px solid #555',
                                                                borderRadius: '50%',
                                                                width: '50px',
                                                                height: '50px',
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                justifyContent: 'center',
                                                                backgroundColor: 'transparent',
                                                                cursor: 'pointer',
                                                                boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                                                                transition: 'border-color 0.2s ease',
                                                                flexShrink: 0,
                                                            }}
                                                            title={action.title || action.name || action.id}
                                                        >
                                                            {action.icon ? (
                                                                <div
                                                                    style={{
                                                                        display: 'flex',
                                                                        alignItems: 'center',
                                                                        justifyContent: 'center',
                                                                        width: '70%',
                                                                        height: '70%',
                                                                        borderRadius: '50%',
                                                                        objectFit: 'cover',
                                                                    }}
                                                                >
                                                                    <Icon
                                                                        viewbox={action.icon.viewbox}
                                                                        xmins={action.icon.xmins}
                                                                        paths={action.icon.paths}
                                                                        fill={action.id === selectedDropdownOption?.id ? 'cyan' : 'white'}
                                                                    />
                                                                </div>
                                                            ) : action.image ? (
                                                                <img
                                                                    src={action.image}
                                                                    alt={action.title || action.name || 'Image'}
                                                                    style={{ width: '70%', height: '70%', borderRadius: '50%', objectFit: 'cover' }}
                                                                />
                                                            ) : action.img ? (
                                                                <img
                                                                    src={action.img}
                                                                    alt={action.title || action.name || 'Image'}
                                                                    style={{ width: '70%', height: '70%', borderRadius: '50%', objectFit: 'cover' }}
                                                                />
                                                            ) : (
                                                                <span style={{ color: 'white', fontSize: '0.8em', textAlign: 'center', padding: '2px' }}>
                                                                    {(action.title || action.name || 'N/A').substring(0, 3)}
                                                                </span>
                                                            )}
                                                        </div>
                                                    ))
                                                )}
                                            </td>
                                            <td key={`${item.id}-title`} style={{ textAlign: 'left', border: '1px solid #555', padding: '8px', backgroundColor: 'transparent' }}>
                                                {item.link && (
                                                    <>
                                                        Link
                                                    </>
                                                )}
                                                {item.JSONBuilder && (
                                                    <>
                                                        JSONBuilder
                                                    </>
                                                )}
                                                {item.modal && (
                                                    <>
                                                        Window
                                                    </>
                                                )}
                                                {item.page && (
                                                    <>
                                                        Page
                                                    </>
                                                )}
                                                {!item.page && !item.modal && !item.link && (
                                                    <>
                                                        Details
                                                    </>
                                                )}
                                            </td>

                                            <td key={`${item.id}-title`} style={{ textAlign: 'left', border: '1px solid #555', padding: '8px', backgroundColor: 'transparent' }}>
                                                {String(item.title)}
                                            </td>
                                            <td key={`${item.id}-description`} style={{ textAlign: 'left', border: '1px solid #555', padding: '8px', backgroundColor: 'transparent' }}>
                                                {String(item.description)}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                    {system.view_mode === 'badge' && (
                        <div style={{
                            justifyContent: 'center',
                            alignItems: 'center',
                            height: '100%',
                            WebkitOverflowScrolling: 'touch',
                            touchAction: 'pan-y',
                            overflowY: 'auto',
                            width: '100vh',
                        }}>
                            <div style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                gap: '10px',
                                justifyContent: 'center',
                                alignItems: 'center',
                                padding: '15px',
                                boxSizing: 'border-box'
                            }}>
                                {filteredData.length > 0 ? (
                                    filteredData.map((item) => (
                                        <div
                                            key={item.id || item.name || item.title}
                                            onClick={() => {
                                                if (item.link) {
                                                    onButtonClick(item, `link`)
                                                } else if (item.modal) {
                                                    onButtonClick(item, `modal`)
                                                } else if (item.JSONBuilder) {
                                                    onButtonClick(item, `JSONBuilder`)
                                                } else if (item.page) {
                                                    onButtonClick(item, `page`)
                                                } else {
                                                    onButtonClick(item, `badge`)
                                                    setSelectedDropdownOption(item)
                                                    setViewmode('card');
                                                    setSearchTerm(item.title || item.name || '');
                                                }
                                            }}
                                            style={{
                                                border: item.id === selectedDropdownOption?.id ? '2px solid cyan' : '1px solid #555',
                                                borderRadius: '50%',
                                                width: '50px',
                                                height: '50px',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                backgroundColor: 'transparent',
                                                cursor: 'pointer',
                                                boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                                                transition: 'border-color 0.2s ease',
                                                flexShrink: 0,
                                            }}
                                            title={item.title || item.name || item.id}
                                        >
                                            {item.icon ? (
                                                <div
                                                    style={{
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        width: '70%',
                                                        height: '70%',
                                                        borderRadius: '50%',
                                                        objectFit: 'cover',
                                                    }}
                                                >
                                                    <Icon
                                                        viewbox={item.icon.viewbox}
                                                        xmins={item.icon.xmins}
                                                        paths={item.icon.paths}
                                                        fill={item.id === selectedDropdownOption?.id ? 'cyan' : 'white'}
                                                    />
                                                </div>
                                            ) : item.image ? (
                                                <img
                                                    src={item.image}
                                                    alt={item.title || item.name || 'Image'}
                                                    style={{ width: '70%', height: '70%', borderRadius: '50%', objectFit: 'cover' }}
                                                />
                                            ) : item.img ? (
                                                <img
                                                    src={item.img}
                                                    alt={item.title || item.name || 'Image'}
                                                    style={{ width: '70%', height: '70%', borderRadius: '50%', objectFit: 'cover' }}
                                                />
                                            ) : (
                                                <span style={{ color: 'white', fontSize: '0.8em', textAlign: 'center', padding: '2px' }}>
                                                    {(item.title || item.name || 'N/A').substring(0, 3)}
                                                </span>
                                            )}
                                        </div>
                                    ))
                                ) : (
                                    <p style={{ color: 'white', textAlign: 'center', width: '100%' }}>No entities found..</p>
                                )}
                            </div>
                        </div>
                    )}

                    {filteredData.length === 0 && (system.view_mode === 'list' || (system.view_mode === 'badge' && searchTerm)) && (
                        <p style={{ color: 'white', textAlign: 'center', width: '100%' }}></p>
                    )}
                </div>
            </div >

            {!system.modal_open === false && (
                <EtherealSystemModal
                    content={system.modal}
                    onApply={() => {

                    }}
                    onClose={() => {
                        closeModal()
                    }}
                />
            )
            }
        </>
    );
};
export default Page;