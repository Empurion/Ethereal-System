import React, { useState, useRef, useEffect } from 'react';
import { useTheme, usePage, useSystem } from '../Context.jsx';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import PageEntityList from '../Components/PageEntityList.jsx';
import PixelCard from '../Assets/PixelCard.jsx';
import DecryptedText from '../Assets/DecryptedText';
import CountUp from '../Assets/CountUp.jsx';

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
function formatTitle(name) {
    if (typeof name !== 'string') {
        return '';
    }
    return name
        .replace(/([a-z])([A-Z])/g, '$1 $2')
        .replace(/[_-]/g, ' ')
        .replace(/\b\w/g, (char) => char.toUpperCase());
}

const object_structure = {
    title: ``,
    description: ``,
    text: [``, ``],
    actions: [
        {
            name: ``,
            icon: {},
            type: ``,
        }
    ],
    icon: {}
}

const PageCard = ({ data, list }) => {
    const [isFlipped, setIsFlipped] = useState(false);
    const { theme } = useTheme();
    if (!data) {
        return (
            <div className='card-wrapper' style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                minWidth: '350px', // Ensure it still takes space
                height: '200px', // Ensure it still takes space
                border: `2px dashed ${theme.primaryColor}`,
                borderRadius: '20px',
                color: 'white',
                background: theme.backgroundColor,
                padding: '20px',
                boxSizing: 'border-box'
            }}>
                <p>No card data available.</p>
            </div>
        );
    }

    return (
        <PixelCard variant='blue' >
            <div
                className='card-wrapper'
                style={{
                    position: 'absolute',
                    zIndex: 3,
                    height: '100%',
                    width: '100%',
                    transformStyle: 'preserve-3d',
                    transition: 'transform 0.8s',
                    border: `2px dashed transparent`,
                    borderRadius: '20px',
                    backgroundClip: 'padding-box',
                    transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                }}
            >
                {/* FRONT */}
                <CardFront data={data} setIsFlipped={setIsFlipped} list={list} />

                {/* BACK */}
                <CardBack data={data} setIsFlipped={setIsFlipped} />
            </div >
        </PixelCard >
    );
};


const CardFront = ({ data, setIsFlipped, list }) => {
    const { theme } = useTheme();
    const { system, setSystem, onButtonClick, communicate } = useSystem();
    const { page, setPage } = usePage();
    const [isOpen, setIsOpen] = useState(false);
    const [selectedOption, setSelectedOption] = useState(null);
    const [selectedIndex, setSelectedIndexLocal] = useState(0);
    const [isPortrait, setIsPortrait] = useState(false);
    const [showIndexOnSwipe, setShowIndexOnSwipe] = useState(false);
    const [showMoreOnSwipe, setShowMoreOnSwipe] = useState(false);
    const [selected, setSelected] = useState(null)
    const touchStartX = useRef(0);
    const swipeThreshold = 50;
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(Array.isArray(page.text) ? page.text.join('\n\n') : ''); // Join lines for textarea


    console.log(page)
    useEffect(() => {
        let refreshIntervalId;
        const refreshPage = async () => {
            try {
                const response = await communicate({ name: `Web`, action: `Get-Page`, page: page._id });
                if (response) {
                    setSystem(prev => ({ ...prev, isLoading: false, status: `Retrieving page` }));
                    setPage((prev) => ({
                        ...prev,
                        synced: true,
                        ...response.data,
                        status: `Sync successful `,
                    }));
                }
            } catch (error) {
                console.error('Error retrieving page:', error);
                setSystem(prev => ({ ...prev, isLoading: false, status: `Error retrieving page.` }));
            }
        };
        refreshPage();

        refreshIntervalId = setInterval(refreshPage, 1 * 5 * 1000);
        return () => {
            if (refreshIntervalId) {
                clearInterval(refreshIntervalId);
            }
        };
    }, [])

    useEffect(() => {
        const checkOrientation = () => {
            setIsPortrait(window.matchMedia('(orientation: portrait)').matches);
        };
        checkOrientation();
        const mediaQuery = window.matchMedia('(orientation: portrait)');
        mediaQuery.addEventListener('change', checkOrientation);
        return () => mediaQuery.removeEventListener('change', checkOrientation);
    }, []);

    const setSelectedIndex = (index) => {
        setSelectedIndexLocal(index);
        setShowIndexOnSwipe(false);
        setShowMoreOnSwipe(false);
    };

    const handleToggle = () => {
        setIsOpen(!isOpen);
    };

    const handleSelect = (option) => {
        setSelectedOption(option);
        setIsOpen(false);
    };

    const handleOptionSelect = (option) => {
        console.log('Selected:', option);
    };
    const handleTouchStart = (e) => {
        touchStartX.current = e.touches[0].clientX;
        setShowIndexOnSwipe(false);
        setShowMoreOnSwipe(false);
    };

    const handleTouchMove = (e) => {
    };

    const handleTouchEnd = (e) => {
        const touchEndX = e.changedTouches[0].clientX;
        const diffX = touchEndX - touchStartX.current;

        if (isPortrait) {
            if (diffX > swipeThreshold) {
                setShowIndexOnSwipe(true);
                setShowMoreOnSwipe(false);
            } else if (diffX < -swipeThreshold) {
                setShowMoreOnSwipe(true);
                setShowIndexOnSwipe(false);
            }
        }
    };
    const renderUl = ({ node, ...props }) => (
        <ul
            style={{
                listStylePosition: 'inside',
                paddingLeft: '0.25em',
                marginLeft: '0',
            }}
            {...props}
        />
    );
    const renderLi = ({ node, ...props }) => (
        <li
            style={{
                marginTop: '0.25em',
                marginBottom: '0.25em',
                textIndent: '-1em',
                paddingLeft: '1.5em',
            }}
            {...props}
        />
    );
    const handleEditClick = () => {
        setIsEditing(true);
        setEditText(Array.isArray(page.text) ? page.text.join('\n\n') : ''); // Reset editText to current page.text
    };

    const handleSaveClick = () => {
        page.text = editText.split('\n\n');
        setIsEditing(false);
        console.log("Text saved:", page.text);
    };

    const handleCancelClick = () => {
        setIsEditing(false);
        setEditText(Array.isArray(page.text) ? page.text.join('\n\n') : ''); // Revert to original text
    };

    const handleTextChange = (e) => {
        setEditText(e.target.value);
    };
    const showIndexPanel = !isPortrait || showIndexOnSwipe;
    const showMorePanel = !isPortrait || showMoreOnSwipe;


    return (
        <>
            <div className='card-top' style={{
                textAlign: 'center',
                backgroundImage: data.banner ? `url(${data.banner})` : 'none',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                borderRadius: '12px',
                border: `2px solid ${theme.primaryColor}`,
                justifyContent: 'center',
                alignItems: 'center',
            }} >

            </div>
            <div className='card-top-middle' style={{
                textAlign: 'center',
                borderRadius: '12px',
                justifyContent: 'center',
                alignItems: 'center',
            }}>
                <h2 style={{
                    color: 'white',
                    fontSize: '3rem',
                    marginTop: -5,
                    padding: '10px 20px',
                }}>
                    <DecryptedText
                        text={formatTitle(data.title)}
                        animateOn="view"
                        revealDirection="center"
                    /></h2>
                <br></br>
                <div style={{ color: 'white', fontSize: '0.95rem', marginTop: 20 }}>
                    <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>
                        {data.description || ''}
                    </ReactMarkdown>
                </div>
                <br />

            </div >
            {(showIndexPanel) && (
                <div className={`${isPortrait ? showIndexPanel ? 'card-middle' : 'card-left' : 'card-left'}`} style={{
                    padding: 20,
                    textAlign: 'left',
                    boxSizing: 'border-box',
                    width: '60%',
                    transition: 'opacity 0.3s ease, transform 0.3s ease',
                    opacity: showIndexPanel ? 1 : 0,
                    transform: showIndexPanel ? 'translateX(0)' : 'translateX(-100%)',
                    position: isPortrait ? 'absolute' : 'static',
                    left: 0,
                    overflowY: 'auto',
                    top: 0,
                    height: '100%',
                    width: isPortrait ? '50%' : 'auto',
                    zIndex: isPortrait ? 2 : 'auto',
                    borderRight: isPortrait ? `2px solid ${theme.primaryColor}` : 'none'
                }}>
                    {/* Use PageEntityList for left-side navigation pages */}
                    {page.entities && <PageEntityList entities={page.entities} type="pages" />}
                </div >
            )}

            {(showMorePanel) && (
                <div className={`${isPortrait ? showMorePanel ? 'card-middle' : 'card-right' : 'card-right'}`} style={{
                    padding: 20,
                    textAlign: 'right',
                    boxSizing: 'border-box',
                    width: '60%',
                    // Optional: Add transition for smooth appearance/disappearance if needed
                    transition: 'opacity 0.3s ease, transform 0.3s ease',
                    opacity: showMorePanel ? 1 : 0,
                    transform: showMorePanel ? 'translateX(0)' : 'translateX(100%)',
                    position: isPortrait ? 'absolute' : 'static', // Position absolutely in portrait
                    right: 0,
                    top: 0,
                    overflowY: 'auto',
                    height: '100%',
                    width: isPortrait ? '50%' : 'auto', // Adjust width in portrait
                    zIndex: isPortrait ? 2 : 'auto', // Bring to front in portrait
                    borderLeft: isPortrait ? `2px solid ${theme.primaryColor}` : 'none' // Add border if it's an overlay
                }}>
                    {/* Use PageEntityList for right-side actions/links/more */}
                    {page.entities && <PageEntityList entities={page.entities} type="actions-links-more" />}
                </div >
            )}
            <div className={`${isPortrait ? 'card-middle' : 'card-middle-middle'}`} style={{
                textAlign: 'left',
                position: isPortrait ? 'absolute' : 'static',
                height: '100%',
                transition: 'left 0.3s ease, width 0.3s ease', // Smooth transition for shifting
                top: 0,
                overflowY: 'auto',
                zIndex: isPortrait ? 1 : 'auto', // Keep behind side panels in portrait
            }}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
            >
                {page.grid && (
                    <>
                        <center>
                            <div style={{ color: 'cyan', fontSize: '1.4rem', marginTop: 20 }}>
                                <DecryptedText
                                    text={`Overview`}
                                    animateOn="view"
                                    revealDirection="center"
                                />
                            </div>
                        </center>
                        <table style={{ width: '100%' }} >
                            <tbody style={{ width: '100%' }}>
                                <tr style={{ borderRadius: '12px', fontSize: '1.2rem', border: `2px solid cyan`, width: '100%' }}>
                                    <td>
                                        <center>
                                            <p >
                                                <DecryptedText
                                                    text={`Electricity`}
                                                    animateOn="view"
                                                    revealDirection="center"
                                                />
                                            </p>
                                        </center>
                                    </td>
                                    <td>
                                        <center>
                                            <p >
                                                <DecryptedText
                                                    text={`Gas`}
                                                    animateOn="view"
                                                    revealDirection="center"
                                                />
                                            </p>
                                        </center>
                                    </td>
                                    <td>
                                        <center>
                                            <p >
                                                <DecryptedText
                                                    text={`Atmosphere`}
                                                    animateOn="view"
                                                    revealDirection="center"
                                                />
                                            </p>
                                        </center>
                                    </td>
                                    <td>
                                        <center>
                                            <p >
                                                <DecryptedText
                                                    text={`Network`}
                                                    animateOn="view"
                                                    revealDirection="center"
                                                />
                                            </p>
                                        </center>
                                    </td>
                                </tr>
                                <tr style={{ width: '100%' }}>
                                    <td>
                                        <center>
                                            <p style={{ color: page.grid.electrical.status === `Consuming` ? 'red' : `green` }}>
                                                <DecryptedText
                                                    text={
                                                        `${page.grid.electrical.status}`
                                                    }
                                                    animateOn="view"
                                                    revealDirection="center"
                                                />
                                            </p>
                                        </center>
                                    </td>
                                    <td>
                                        <center>
                                            <p style={{ color: page.grid.gas.status === `Consuming` ? 'red' : `green` }}>
                                                <DecryptedText
                                                    text={`${page.grid.gas.status}`}
                                                    animateOn="view"
                                                    revealDirection="center"
                                                />
                                            </p>
                                        </center>
                                    </td>
                                    <td>
                                        <center>
                                            <p style={{
                                                color:
                                                    page.grid.atmosphere.state === `Default` ?
                                                        page.grid.atmosphere.state === `Sleeping` ?
                                                            page.grid.atmosphere.state === `Armed` ?
                                                                `red` : `yellow` : `cyan` : `green`
                                            }}>
                                                <DecryptedText
                                                    text={`${page.grid.atmosphere.state}`}
                                                    animateOn="view"
                                                    revealDirection="center"
                                                />
                                            </p>
                                        </center>
                                    </td>
                                    <td>
                                        <center>
                                            <p style={{ color: 'red' }}>
                                                <DecryptedText
                                                    text={`Status`}
                                                    animateOn="view"
                                                    revealDirection="center"
                                                />
                                            </p>
                                        </center>
                                    </td>
                                </tr>
                            </tbody>
                        </table>

                        <div style={{ color: 'cyan', fontSize: '1.4rem', marginTop: 20, marginBottom: 20 }}>
                            <DecryptedText
                                text={`Electrical`}
                                animateOn="view"
                                revealDirection="center"
                            />
                        </div>
                        <table >
                            <tbody >
                                <tr>
                                    <td style={{ marginRight: 30 }}>
                                        <p>
                                            <DecryptedText
                                                text={`Tariff`}
                                                animateOn="view"
                                                revealDirection="center"
                                            />
                                        </p>
                                    </td>
                                    <td style={{ marginLeft: 30 }}>
                                        <p style={{
                                            marginLeft: 30,
                                            color: page.grid.electrical.current_tarif === 1 ? `red` : `green`
                                        }}>
                                            <CountUp
                                                from={0}
                                                to={page.grid.electrical.current_tarif}
                                                separator=","
                                                direction="up"
                                                duration={0.5}
                                                className="count-up-text"
                                            />
                                        </p>
                                    </td>
                                </tr>
                                <tr>
                                    <td style={{ marginRight: 30 }}>
                                        <p>
                                            <DecryptedText
                                                text={`W/h`}
                                                animateOn="view"
                                                revealDirection="center"
                                            />
                                        </p>
                                    </td>
                                    <td style={{ marginLeft: 30 }}>
                                        <p style={{
                                            marginLeft: 30,
                                            color: page.grid.electrical.currently_consuming_w === 0 ?
                                                page.grid.electrical.currently_consuming_w >= 0 && page.grid.electrical.currently_consuming_w <= 1000 ?
                                                    page.grid.electrical.currently_consuming_w >= 0 && page.grid.electrical.currently_consuming_w >= 1000 ? `red` : `orange` : `green` : `cyan`
                                        }}>
                                            <CountUp
                                                from={0}
                                                to={page.grid.electrical.currently_consuming_w}
                                                separator=","
                                                direction="up"
                                                duration={0.5}
                                                className="count-up-text"
                                            />
                                        </p>
                                    </td>
                                </tr>
                                <tr>
                                    <td style={{ marginRight: 30 }}>
                                        <p>
                                            <DecryptedText
                                                text={`kW/h`}
                                                animateOn="view"
                                                revealDirection="center"
                                            />
                                        </p>
                                    </td>
                                    <td style={{ marginLeft: 30 }}>
                                        <p style={{
                                            marginLeft: 30,
                                            color: page.grid.electrical.currently_consuming_kw === 0 ?
                                                page.grid.electrical.currently_consuming_kw >= 0 && page.grid.electrical.currently_consuming_kw <= 1000 ?
                                                    page.grid.electrical.currently_consuming_kw >= 0 && page.grid.electrical.currently_consuming_kw >= 1000 ? `red` : `orange` : `green` : `cyan`
                                        }}>
                                            <CountUp
                                                from={0}
                                                to={page.grid.electrical.currently_consuming_kw}
                                                separator=","
                                                direction="up"
                                                duration={0.5}
                                                className="count-up-text"
                                            />
                                        </p>
                                    </td>
                                </tr>
                                <tr>
                                    <td style={{ marginRight: 30 }}>
                                        <p>
                                            <DecryptedText
                                                text={`Total`}
                                                animateOn="view"
                                                revealDirection="center"
                                            />
                                        </p>
                                    </td>
                                    <td style={{ marginLeft: 30 }}>
                                        <p style={{
                                            marginLeft: 30,
                                            color: `cyan`
                                        }}>
                                            <CountUp
                                                from={0}
                                                to={page.grid.electrical.total_tariff_1_produced_kwh}
                                                separator=","
                                                direction="up"
                                                duration={0.5}
                                                className="count-up-text"
                                            />
                                        </p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>

                        <div style={{ color: 'cyan', fontSize: '1.4rem', marginTop: 20, marginBottom: 20 }}>
                            <DecryptedText
                                text={`Gas`}
                                animateOn="view"
                                revealDirection="center"
                            />
                        </div>
                        <table >
                            <tbody >
                                <tr>
                                    <td style={{ marginRight: 30 }}>
                                        <p>
                                            <DecryptedText
                                                text={`m3`}
                                                animateOn="view"
                                                revealDirection="center"
                                            />
                                        </p>
                                    </td>
                                    <td style={{ marginLeft: 30 }}>
                                        <p style={{
                                            marginLeft: 30,
                                            color: page.grid.electrical.currently_consuming_w === 0 ?
                                                page.grid.electrical.currently_consuming_w >= 0 && page.grid.electrical.currently_consuming_w <= 1000 ?
                                                    page.grid.electrical.currently_consuming_w >= 0 && page.grid.electrical.currently_consuming_w >= 1000 ? `red` : `orange` : `green` : `cyan`
                                        }}>
                                            <CountUp
                                                from={0}
                                                to={page.grid.gas.current}
                                                separator=","
                                                direction="up"
                                                duration={0.5}
                                                className="count-up-text"
                                            />
                                        </p>
                                    </td>
                                </tr>
                                <tr>
                                    <td style={{ marginRight: 30 }}>
                                        <p>
                                            <DecryptedText
                                                text={`Daily`}
                                                animateOn="view"
                                                revealDirection="center"
                                            />
                                        </p>
                                    </td>
                                    <td style={{ marginLeft: 30 }}>
                                        <p style={{
                                            marginLeft: 30,
                                            color: page.grid.electrical.currently_consuming_w === 0 ?
                                                page.grid.electrical.currently_consuming_w >= 0 && page.grid.electrical.currently_consuming_w <= 1000 ?
                                                    page.grid.electrical.currently_consuming_w >= 0 && page.grid.electrical.currently_consuming_w >= 1000 ? `red` : `orange` : `green` : `cyan`
                                        }}>
                                            <CountUp
                                                from={0}
                                                to={page.grid.gas.daily}
                                                separator=","
                                                direction="up"
                                                duration={0.5}
                                                className="count-up-text"
                                            />
                                        </p>
                                    </td>
                                </tr>
                                <tr>
                                    <td style={{ marginRight: 30 }}>
                                        <p>
                                            <DecryptedText
                                                text={`Total`}
                                                animateOn="view"
                                                revealDirection="center"
                                            />
                                        </p>
                                    </td>
                                    <td style={{ marginLeft: 30 }}>
                                        <p style={{
                                            marginLeft: 30,
                                            color: page.grid.electrical.currently_consuming_kw === 0 ?
                                                page.grid.electrical.currently_consuming_kw >= 0 && page.grid.electrical.currently_consuming_kw <= 1000 ?
                                                    page.grid.electrical.currently_consuming_kw >= 0 && page.grid.electrical.currently_consuming_kw >= 1000 ? `red` : `orange` : `green` : `cyan`
                                        }}>
                                            <CountUp
                                                from={0}
                                                to={page.grid.gas.last_total}
                                                separator=","
                                                direction="up"
                                                duration={0.5}
                                                className="count-up-text"
                                            />
                                        </p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </>
                )}
            </div>

        </>
    )
}
const CardBack = ({ data, setIsFlipped }) => {
    const [error, setError] = useState(null);
    const { theme } = useTheme();
    return (
        <>
            <div style={{
                position: 'absolute',
                width: '100%',
                height: '100%',
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
                padding: '20px',
                borderRadius: '20px',
                backgroundColor: `${theme.backgroundColor}`,
                overflowY: 'auto',
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
                WebkitOverflowScrolling: 'touch',
            }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '15px',
                }}>
                    <h2 style={{
                        color: 'white',
                        fontSize: '1.2rem',
                        margin: 0,
                    }}>{formatTitle(data.title)} Details</h2>
                    <button onClick={() => setIsFlipped(false)} style={{
                        background: 'transparent',
                        border: `1px solid ${theme.secondaryColor}`,
                        color: `${theme.secondaryColor}`,
                        borderRadius: '6px',
                        padding: '6px 12px',
                        cursor: 'pointer',
                        fontSize: '0.9rem',
                    }}>Back</button>
                </div>
                <div style={{ color: 'white', padding: '10px' }}>

                    {/* Markdown for more array */}
                    {Array.isArray(data.more) && data.more.length > 0 ? (
                        <div>
                            {data.more.map((line, index) => (
                                <React.Fragment key={index}>
                                    <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>
                                        {line}
                                    </ReactMarkdown>
                                    {index < data.more.length - 1 && <br />}
                                </React.Fragment>
                            ))}
                        </div>
                    ) : (
                        null
                    )}
                </div>
            </div>
        </>
    )
}



export default PageCard;
