import React, { useState, useRef, useEffect } from 'react';
import { useTheme, usePage, useSystem } from '../Context.jsx';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import PixelCard from '../Assets/PixelCard.jsx';
import DecryptedText from '../Assets/DecryptedText';
import SkillsRadarGraph from '../Assets/SkillRadarGraph.jsx';
import Timeline from '../Assets/Timeline.jsx';

function formatTitle(name) {
    if (typeof name !== 'string') {
        return '';
    }
    return name
        .replace(/([a-z])([A-Z])/g, '$1 $2')
        .replace(/[_-]/g, ' ')
        .replace(/\b\w/g, (char) => char.toUpperCase());
}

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
const PortfolioCard = ({ data, list }) => {
    const [isFlipped, setIsFlipped] = useState(false);
    const { theme } = useTheme();
    const [hover, setHover] = useState();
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
    const { system, setSystem, onButtonClick } = useSystem();
    const { page, setPage } = usePage();
    const [isPortrait, setIsPortrait] = useState(false);
    const touchStartX = useRef(0);
    const swipeThreshold = 50;
    const [hover, setHover] = useState();


    const [workEntiies, setWorkEntities] = useState([])
    const [projectEntities, setProjectEntities] = useState([])
    const [skillEntiies, setSkillEntities] = useState([])




    useEffect(() => {
        const newWorkEntities = [];
        const newProjectEntities = [];
        const newSkillEntities = [];

        if (Array.isArray(page.entities)) {
            console.log(page.entities)
            for (let entity of page.entities) {
                if (entity && entity.id || entity && entity._id) {
                    if (entity.id?.startsWith('SKIL') || entity._id?.startsWith('SKIL')) {
                        newSkillEntities.push(entity);
                    } else if (entity.id?.startsWith('WORK') || entity._id?.startsWith('WORK')) {
                        newWorkEntities.push(entity);
                    } else if (entity.id?.startsWith('PROJ') || entity._id?.startsWith('PROJ')) {
                        newProjectEntities.push(entity);
                    }
                }
            }
        }

        setSkillEntities(newSkillEntities);
        setWorkEntities(newWorkEntities);
        setProjectEntities(newProjectEntities);

    }, [page.entities]);
    useEffect(() => {
        const checkOrientation = () => {
            setIsPortrait(window.matchMedia('(orientation: portrait)').matches);
        };
        checkOrientation();
        const mediaQuery = window.matchMedia('(orientation: portrait)');
        mediaQuery.addEventListener('change', checkOrientation);
        return () => mediaQuery.removeEventListener('change', checkOrientation);
    }, []);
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
    const skillsData = {
        labels: ['Development', 'Cloud & Infrastructure', 'Networking & Security', 'Administration', 'IT Support & Operations', 'Data Science & Analytics', 'IoT & Automation'],
        name: 'My Skills',
        data: [50, 80, 45, 80, 40, 70, 40],
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        borderColor: 'rgba(75, 192, 192, 1)',
        icons: [
            {
                viewbox: "0 0 122.88 101.57",
                paths: ["M44.97,12.84h-17.2L0,49.37L27.77,85.9h17.2L17.2,49.37L44.97,12.84L44.97,12.84z M77.91,12.84h17.2l27.77,36.53 L95.11,85.9h-17.2l27.77-36.53L77.91,12.84L77.91,12.84z M70.17,0.04l5.96,1.39c0.94,0.22,1.52,1.16,1.31,2.1l-22.5,96.69 c-0.22,0.93-1.16,1.52-2.1,1.31l-5.95-1.39c-0.94-0.22-1.52-1.16-1.31-2.1l22.5-96.69C68.3,0.42,69.24-0.17,70.17,0.04L70.17,0.04 L70.17,0.04z"]
            },
            {
                viewbox: '0 0 122.88 122.88',
                paths: ["M5.794,62.906c2.755,2.456,5.508,4.778,8.266,6.964c3.64-5.528,7.606-10.597,11.917-15.178 c-0.814-1.533-1.274-3.284-1.274-5.139c0-0.916,0.111-1.805,0.324-2.658c-4.504-2.918-9.139-6.172-13.965-9.798 c-3.569,7.36-5.567,15.617-5.567,24.341h0.012l0,0v0.003H5.494c0,0.592,0.012,1.182,0.03,1.769L5.794,62.906L5.794,62.906z M13.726,32.231c4.831,3.644,9.454,6.91,13.938,9.831c2-2.134,4.846-3.467,7.999-3.467c2.501,0,4.805,0.839,6.65,2.25 c1.32-0.875,2.667-1.719,4.037-2.524c5.708-3.356,11.833-6.093,18.41-8.177c-0.048-0.436-0.07-0.878-0.07-1.322 c0-1.674,0.335-3.27,0.945-4.721c-6.681-5.661-14.593-10.674-23.7-15.103c-7.599,2.83-14.416,7.264-20.044,12.892 C18.783,24.995,16.039,28.467,13.726,32.231L13.726,32.231z M49.604,6.753c7.202,3.876,13.627,8.15,19.251,12.867 c1.88-1.648,4.27-2.732,6.9-2.982c0.59-2.889,1.147-5.826,1.676-8.819c-5.068-1.511-10.434-2.327-15.989-2.327v0.012l0,0h-0.005 V5.492C57.377,5.492,53.42,5.93,49.604,6.753L49.604,6.753z M82.68,9.679c-0.465,2.599-0.952,5.159-1.462,7.678 c3.667,1.376,6.499,4.46,7.526,8.284c4.964-0.365,10.127-0.436,15.504-0.2c-1.036-1.229-2.12-2.417-3.256-3.554 C95.794,16.692,89.583,12.516,82.68,9.679L82.68,9.679z M108.505,31.204c-6.871-0.515-13.387-0.528-19.562-0.063 c-0.506,2.642-1.864,4.982-3.773,6.724c1.624,2.503,3.096,5.097,4.411,7.785c1.916,3.921,3.494,8.039,4.739,12.354 c0.379-0.039,0.764-0.061,1.156-0.061c4.919,0,9.082,3.24,10.468,7.708c3.626,0.127,7.375,0.194,11.267,0.218 c0.115-1.463,0.177-2.938,0.177-4.427h-0.012v-0.003v-0.002h0.012C117.385,50.302,114.124,39.925,108.505,31.204L108.505,31.204z M116.508,71.345c-3.545-0.025-6.974-0.087-10.303-0.197c-0.889,4.27-4.266,7.631-8.547,8.497 c0.188,5.117,0.012,10.467-0.542,16.053c3.139-0.331,6.322-0.787,9.561-1.36C111.56,87.64,114.99,79.823,116.508,71.345 L116.508,71.345z M109.836,99.284l0.012,0.057l-0.066,0.012c-1.521,1.941-3.156,3.787-4.9,5.531 c-11.109,11.109-26.469,17.982-43.438,17.984v0.012h-0.002h-0.003v-0.012c-16.969,0-32.328-6.875-43.442-17.987 C6.887,93.77,0.013,78.41,0.011,61.441H0v-0.003l0,0h0.011c0-16.971,6.876-32.33,17.988-43.442S44.467,0.011,61.437,0.011V0h0.005 l0,0v0.011c16.971,0,32.33,6.874,43.441,17.988c11.112,11.109,17.985,26.468,17.985,43.438h0.012v0.002v0.003h-0.012 C122.868,75.721,118,88.857,109.836,99.284L109.836,99.284z M101.239,100.735c-1.608,0.214-3.202,0.399-4.785,0.552 c-0.197,1.415-0.419,2.844-0.66,4.29c1.826-1.422,3.563-2.952,5.198-4.587L101.239,100.735L101.239,100.735z M89.42,109.882 c0.56-2.785,1.036-5.511,1.429-8.18c-10.021,0.521-19.598-0.202-28.866-2.159c-1.812,2.149-4.521,3.52-7.551,3.52 c-0.225,0-0.447-0.009-0.665-0.022c-1.749,4.461-3.442,8.801-4.994,12.9c4.07,0.943,8.312,1.445,12.665,1.445v-0.012h0.003h0.002 v0.012C71.632,117.386,81.188,114.653,89.42,109.882L89.42,109.882z M43.483,114.436c1.699-4.516,3.395-8.876,5.118-13.278 c-2.17-1.589-3.667-4.045-3.982-6.859c-9.941-3.939-19.579-9.404-29.108-16.404c-1.528,2.574-2.991,5.242-4.393,8.005 c2.739,5.619,6.397,10.717,10.772,15.092C27.899,106.999,35.263,111.648,43.483,114.436L43.483,114.436z M8.406,79.288 c0.882-1.61,1.787-3.188,2.714-4.735c-1.63-1.283-3.259-2.612-4.885-3.984C6.728,73.56,7.458,76.477,8.406,79.288L8.406,79.288z M45.71,45.173c0.587,1.342,0.914,2.823,0.914,4.381c0,1.048-0.149,2.063-0.424,3.023c6.021,2.88,11.939,5.166,17.937,6.971 c2.18-6.527,4.275-13.305,6.226-20.396c-1.533-0.976-2.833-2.282-3.801-3.819c-6.245,1.964-12.046,4.547-17.439,7.717 C47.969,43.728,46.828,44.438,45.71,45.173L45.71,45.173z M43.39,57.325c-1.981,1.973-4.712,3.191-7.728,3.191 c-2.202,0-4.254-0.651-5.974-1.767c-4.07,4.359-7.816,9.191-11.266,14.463c8.935,6.604,17.935,11.79,27.171,15.565 c1.622-3.236,4.971-5.459,8.837-5.459c0.372,0,0.737,0.021,1.1,0.062c2.297-6.002,4.599-12.19,6.833-18.629 C56.01,62.831,49.751,60.396,43.39,57.325L43.39,57.325z M80.367,40.572c-1.091,0.317-2.245,0.487-3.44,0.487 c-0.462,0-0.92-0.023-1.369-0.075c-1.923,6.962-3.978,13.62-6.116,20.03c5.25,1.327,10.606,2.32,16.195,3.051 c0.813-1.649,2.027-3.062,3.518-4.114c-1.175-4.168-2.683-8.13-4.52-11.89C83.369,45.472,81.945,42.979,80.367,40.572 L80.367,40.572z M92.146,79.347c-4.257-1.355-7.386-5.24-7.617-9.889c-5.808-0.773-11.386-1.821-16.86-3.223 c-2.309,6.662-4.688,13.06-7.062,19.257c2.252,1.81,3.694,4.588,3.694,7.699c0,0.41-0.027,0.813-0.075,1.211 c8.756,1.741,17.821,2.329,27.323,1.757C92.175,90.272,92.37,84.671,92.146,79.347L92.146,79.347z"]
            },
            {
                viewbox: '0 0 122.88 101.878',
                paths: ["M64.406,12.143c-2.672-1.042-5.431-1.586-8.276-1.586 c-4.279,0-7.798,1.369-10.557,4.084L21.765,38.427l2.477,2.499l-9.037,9.101L0,34.799l9.036-9.037l2.802,2.737L35.515,4.844 C38.773,1.608,42.271,0,46.007,0C52.285,0,58.411,4.041,64.406,12.143L64.406,12.143z M100.535,5.408 c2.588,0,5.072,0.441,7.384,1.25l-5.874,6.358c-13.345,14.437,1.715,22.79,14.986,12.879l5.119-3.822 c0.475,1.813,0.729,3.717,0.729,5.679c0,12.341-10.003,22.345-22.345,22.345c-4.026,0-7.804-1.065-11.066-2.929L78.616,58.689 c10.214,9.778,20.431,19.554,30.646,29.33l-13.858,13.858C85.74,91.8,76.08,81.718,66.422,71.635L47.394,91.833 c-1.445,2.471-4.126,4.132-7.194,4.132c-4.599,0-8.329-3.729-8.329-8.329c0-1.988,0.699-3.815,1.862-5.247l-0.012-0.012 l0.073-0.063c0.601-0.723,1.322-1.342,2.132-1.828L57.327,62.14L30.941,34.504L41.89,23.556 c10.157,9.756,18.402,17.582,28.572,27.324l11.864-10.172c-2.604-3.654-4.136-8.125-4.136-12.955 C78.19,15.411,88.193,5.408,100.535,5.408L100.535,5.408z M28.63,10.362L17.747,21.245l-2.086-2.085L26.544,8.276L28.63,10.362 L28.63,10.362z"],
            },
            {
                viewbox: '0 0 122.88 122.88',
                paths: ["M122.88,61.44C122.88,27.51,95.37,0,61.44,0C27.51,0,0,27.51,0,61.44c0,33.93,27.51,61.44,61.44,61.44 C95.37,122.88,122.88,95.37,122.88,61.44L122.88,61.44z M68.79,74.58H51.3v-1.75c0-2.97,0.32-5.39,1-7.25 c0.68-1.87,1.68-3.55,3.01-5.1c1.34-1.54,4.35-4.23,9.01-8.11c2.48-2.03,3.73-3.88,3.73-5.56c0-1.71-0.51-3.01-1.5-3.95 c-1-0.93-2.51-1.4-4.54-1.4c-2.19,0-3.98,0.73-5.4,2.16c-1.43,1.44-2.34,3.97-2.74,7.56l-17.88-2.22c0.61-6.57,3-11.86,7.15-15.85 c4.17-4.02,10.55-6.01,19.14-6.01c6.7,0,12.1,1.4,16.21,4.19c5.6,3.78,8.38,8.82,8.38,15.1c0,2.62-0.73,5.14-2.16,7.56 c-1.44,2.44-4.39,5.39-8.85,8.88c-3.09,2.48-5.05,4.44-5.86,5.93C69.19,70.24,68.79,72.19,68.79,74.58L68.79,74.58z M50.68,79.25 h18.76v16.53H50.68V79.25L50.68,79.25z"]
            },
            {
                paths: ["M52.53,0c28.87,0,52.27,10.96,52.27,24.46c0,13.51-23.41,24.46-52.27,24.46c-28.86,0-52.27-10.96-52.27-24.46 C0.26,10.96,23.67,0,52.53,0L52.53,0z M0.26,81.83v18.78c9.3,33.03,101.18,26.65,104.55-1.69V80.16 C100.22,111.27,7.61,113.51,0.26,81.83L0.26,81.83L0.26,81.83z M0,32.94v18.34c9.3,32.26,101.69,27.9,105.07,0.23V33.18 C100.47,63.57,7.35,63.88,0,32.94L0,32.94z M0,56.64v18.78c9.3,33.03,101.69,28.57,105.07,0.23V56.89C100.47,88,7.35,88.32,0,56.64 L0,56.64z"],
                viewbox: '0 0 105.07 122.88',
            },
            {
                viewbox: '0 0 122.88 79.13',
                paths: ["M86.35,29.93c-0.75,0.37-1.51,0.78-2.26,1.21c-2.25,1.32-4.47,2.93-6.74,4.78l-4.84-5.54c1.67-1.55,3.48-2.96,5.4-4.21 c1.53-1,3.13-1.89,4.78-2.65c0.66-0.33,1.32-0.64,2-0.93c-3.19-5.65-7.78-9.7-12.98-12.2c-5.2-2.49-11.02-3.45-16.69-2.9 c-5.63,0.54-11.1,2.59-15.62,6.1c-5.23,4.05-9.2,10.11-10.73,18.14l-0.48,2.51l-2.5,0.44c-2.45,0.43-4.64,1.02-6.56,1.77 c-1.86,0.72-3.52,1.61-4.97,2.66c-1.16,0.84-2.16,1.78-3.01,2.8c-2.63,3.15-3.85,7.1-3.82,11.1c0.03,4.06,1.35,8.16,3.79,11.53 c0.91,1.25,1.96,2.4,3.16,3.4c1.22,1.01,2.59,1.85,4.13,2.48c1.53,0.63,3.22,1.08,5.09,1.34l72.55,0c3.53-0.85,6.65-2,9.3-3.48 c2.63-1.47,4.78-3.26,6.39-5.41c2.5-3.33,3.73-8.04,3.78-12.87c0.06-5.07-1.18-10.16-3.59-13.86c-0.69-1.07-1.45-2.03-2.25-2.89 c-3.61-3.89-8.19-5.59-12.95-5.62C93.3,27.6,89.73,28.43,86.35,29.93L86.35,29.93L86.35,29.93z M91.99,20.65 c1.6-0.25,3.2-0.38,4.79-0.36c6.72,0.05,13.2,2.45,18.3,7.95c1.07,1.15,2.08,2.45,3.03,3.9c3.2,4.92,4.84,11.49,4.77,17.92 c-0.07,6.31-1.77,12.59-5.25,17.21c-2.27,3.01-5.18,5.47-8.67,7.42c-3.36,1.88-7.28,3.31-11.68,4.33l-0.82,0.1l-73.08,0l-0.46-0.04 c-2.67-0.34-5.09-0.97-7.29-1.88c-2.27-0.94-4.28-2.15-6.05-3.63c-1.68-1.4-3.15-2.99-4.4-4.72C1.84,64.25,0.04,58.63,0,53.03 c-0.04-5.66,1.72-11.29,5.52-15.85c1.23-1.48,2.68-2.84,4.34-4.04c1.93-1.4,4.14-2.58,6.64-3.55c1.72-0.67,3.56-1.23,5.5-1.68 c2.2-8.74,6.89-15.47,12.92-20.14c5.64-4.37,12.43-6.92,19.42-7.59c6.96-0.67,14.12,0.51,20.55,3.6 C81.9,7.15,88.02,12.76,91.99,20.65L91.99,20.65L91.99,20.65z"],
            },
            {
                viewbox: '0 0 122.88 79.13',
                paths: ["M86.35,29.93c-0.75,0.37-1.51,0.78-2.26,1.21c-2.25,1.32-4.47,2.93-6.74,4.78l-4.84-5.54c1.67-1.55,3.48-2.96,5.4-4.21 c1.53-1,3.13-1.89,4.78-2.65c0.66-0.33,1.32-0.64,2-0.93c-3.19-5.65-7.78-9.7-12.98-12.2c-5.2-2.49-11.02-3.45-16.69-2.9 c-5.63,0.54-11.1,2.59-15.62,6.1c-5.23,4.05-9.2,10.11-10.73,18.14l-0.48,2.51l-2.5,0.44c-2.45,0.43-4.64,1.02-6.56,1.77 c-1.86,0.72-3.52,1.61-4.97,2.66c-1.16,0.84-2.16,1.78-3.01,2.8c-2.63,3.15-3.85,7.1-3.82,11.1c0.03,4.06,1.35,8.16,3.79,11.53 c0.91,1.25,1.96,2.4,3.16,3.4c1.22,1.01,2.59,1.85,4.13,2.48c1.53,0.63,3.22,1.08,5.09,1.34l72.55,0c3.53-0.85,6.65-2,9.3-3.48 c2.63-1.47,4.78-3.26,6.39-5.41c2.5-3.33,3.73-8.04,3.78-12.87c0.06-5.07-1.18-10.16-3.59-13.86c-0.69-1.07-1.45-2.03-2.25-2.89 c-3.61-3.89-8.19-5.59-12.95-5.62C93.3,27.6,89.73,28.43,86.35,29.93L86.35,29.93L86.35,29.93z M91.99,20.65 c1.6-0.25,3.2-0.38,4.79-0.36c6.72,0.05,13.2,2.45,18.3,7.95c1.07,1.15,2.08,2.45,3.03,3.9c3.2,4.92,4.84,11.49,4.77,17.92 c-0.07,6.31-1.77,12.59-5.25,17.21c-2.27,3.01-5.18,5.47-8.67,7.42c-3.36,1.88-7.28,3.31-11.68,4.33l-0.82,0.1l-73.08,0l-0.46-0.04 c-2.67-0.34-5.09-0.97-7.29-1.88c-2.27-0.94-4.28-2.15-6.05-3.63c-1.68-1.4-3.15-2.99-4.4-4.72C1.84,64.25,0.04,58.63,0,53.03 c-0.04-5.66,1.72-11.29,5.52-15.85c1.23-1.48,2.68-2.84,4.34-4.04c1.93-1.4,4.14-2.58,6.64-3.55c1.72-0.67,3.56-1.23,5.5-1.68 c2.2-8.74,6.89-15.47,12.92-20.14c5.64-4.37,12.43-6.92,19.42-7.59c6.96-0.67,14.12,0.51,20.55,3.6 C81.9,7.15,88.02,12.76,91.99,20.65L91.99,20.65L91.99,20.65z"],
            },
        ]
    };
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
            <div className={'card-left'} style={{
                marginTop: 20,
                padding: 20,
                textAlign: 'left',
                boxSizing: 'border-box',
            }}>
                {Array.isArray(page.text) && page.text.length > 0 ? (
                    <>
                        {page.text
                            .reduce((blocks, line) => {
                                if (!line.trim()) {
                                    blocks.push([]);
                                } else {
                                    if (blocks.length === 0) blocks.push([]);
                                    blocks[blocks.length - 1].push(line);
                                }
                                return blocks;
                            }, [])
                            .map((block, index) => (
                                <div key={index} style={{ color: 'white', fontSize: '0.95rem', marginTop: 20, padding: '0 20px' }}> {/* Added padding for better visual */}
                                    <ReactMarkdown
                                        remarkPlugins={[remarkGfm]}
                                        rehypePlugins={[rehypeRaw]}
                                        components={{
                                            ul: renderUl,
                                            li: renderLi,
                                        }}
                                    >
                                        {block.join('\n')}
                                    </ReactMarkdown>
                                </div>
                            ))}
                    </>
                ) : null}
            </div>
            <div className={'card-right'} style={{
                marginTop: 20,
                padding: 5,
                textAlign: 'left',
                boxSizing: 'border-box',
            }}>
                <SkillsRadarGraph
                    height={`50%`}
                    width={`50%`}
                    radius={110}
                    data={skillsData} />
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

            <div className={`${isPortrait ? 'card-middle' : 'card-middle-middle'}`} style={{
                textAlign: 'left',
                position: isPortrait ? 'absolute' : 'static',
                height: '100%',
                transition: 'left 0.3s ease, width 0.3s ease', // Smooth transition for shifting
                top: 0,
                overflowY: 'auto',
                msOverflowStyle: 'none', // For IE and Edge
                scrollbarWidth: 'none',  // For Firefox
                zIndex: isPortrait ? 1 : 'auto', // Keep behind side panels in portrait
            }}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
            >
                <Timeline data={workEntiies} />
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





export default PortfolioCard;