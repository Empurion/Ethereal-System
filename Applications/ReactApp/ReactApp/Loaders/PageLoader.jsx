import React, { useState, useEffect } from "react";
import { useSystem, useConfig, useUser, useTheme, usePage, useNotification } from '../Context.jsx'; // Add useNotification
import { motion } from "framer-motion";
import Page from '../Components/Page.jsx'
import Slot from '../Components/Slot.jsx'
import { Logo } from "../Components/Logo.jsx";
import Popup from '../Components/Popup.jsx'
import EtherealSystemModal from "../Components/Modal.jsx";
const PageLoader = () => {
  const {
    system,

    setSystem,
    communicate,
    toggleMenuButtons,
    onButtonClick,
    setCurrentModal,
    setCurrentModalParent,
    openModal
  } = useSystem();

  const {
    theme,

    setTheme
  } = useTheme();

  const {
    page,

    setPage
  } = usePage();

  const {
    user,

    setUser
  } = useUser();

  // NOTIFICATION
  const {
    notificationPermissionStatus,
    isNotificationSubscribed,
    notificationStatusMessage,
    isNotificationLoading,
    requestNotificationPermission,
    subscribeUserToPush,
    unsubscribeUserFromPush,
    displayLocalNotification,
  } = useNotification();

  const [showButtons, setShowButtons] = useState(false);
  const [hover, setHover] = useState();

  const buttons = [
    { "name": "", "img": "", "url": "" },
    { "name": "", "img": "", "url": "" },
    { "name": "", "img": "", "url": "" },
    { "name": "", "img": "", "url": "" },
    { "name": "", "img": "", "url": "" },
    { "name": "", "img": "", "url": "" },
  ];

  const handleButtonClick = () => {
    setShowButtons(!showButtons);
  };
  const circleButtons = Array.from({ length: 6 }).map((_, index) => {
    const angle = (index / 6) * 2 * Math.PI;
    const radius = 140;
    const x = radius * Math.cos(angle);
    const y = radius * Math.sin(angle);
    return { x, y };
  });

  if (!system.socket && !system.synced) return null;

  if (system.loading) return (
    <>
      <div className="page">
        <>
          <Popup text={'Loading'} state={'default'} />
        </>
      </div >
    </>
  )
  return (
    <>
      <div className="page">
        {!system.modal_open === false && (
          <EtherealSystemModal
            content={system.modal}
            onApply={() => {

            }}
            onClose={() => {
              closeModal()
            }}
          />
        )}
        {system.login_required && (
          <>
            {system.authenticated && user.synced && (
              <>
                {page.current === 'Home' &&
                  <motion.div
                    initial={{ top: '90%', left: '50%', translateX: '-50%', translateY: '-50%', opacity: 0, scale: 0.25 }}
                    animate={{ top: '50%', left: '50%', translateX: '-50%', translateY: '-50%', opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 80 }}
                    style={{
                      position: 'absolute',
                      zIndex: 0,
                    }}
                  >
                    {false ? <><img
                      src={'https://ethereal-network.com/ethereal-network_banner.png'}
                      alt={'Loading'}
                      className='logo-banner'
                      style={{
                        position: 'fixed',
                        top: '4%',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'flex-start',
                      }}
                    /></> : <></>}


                  </motion.div>
                }
                {(page.current !== 'Home') && (
                  <>
                    <motion.div
                      initial={{ top: '50%', left: '50%', translateX: '-50%', translateY: '-50%', scale: 1 }}
                      animate={{ top: '90%', left: '50%', translateX: '-50%', translateY: '-50%', opacity: 0, scale: 0.25 }}
                      transition={{ type: 'spring', stiffness: 80 }}
                      style={{
                        position: 'absolute',
                        zIndex: 0,
                      }}
                    >
                      <button
                        key={'logo'}
                        onClick={handleButtonClick}
                        onMouseEnter={() => {
                          setPage({
                            ...page,
                            hovered_button: 'logo',
                          });
                        }}
                        onMouseLeave={() => {
                          setPage({
                            ...page,
                            hovered_button: null,
                          });
                        }}
                        className="center"
                        style={{
                          backgroundColor: 'transparent',
                          border: 'none',
                          padding: 0,
                          cursor: 'pointer',
                          position: 'relative',
                          overflow: 'hidden',
                          zIndex: 2,
                        }}
                      >
                        <Logo />
                      </button>
                      {showButtons &&
                        circleButtons.map((position, index) => (
                          <motion.button
                            key={index}
                            style={{
                              position: 'absolute',
                              top: '46%',
                              left: '48%',
                              width: '80px',
                              height: '80px',
                              borderRadius: '50%',
                              backgroundColor: 'transparent',
                              border: 'none',
                              cursor: 'pointer',
                              transform: `translate(-50%, -50%) translate(${position.x}px, ${position.y}px)`,
                              zIndex: 2,
                            }}
                            onClick={() => onButtonClick(
                              buttons[index],
                              null,
                              null,
                              null,
                              null,
                              setShowButtons,
                            )}
                          >
                            <div className={`slot-small`} style={{
                              backgroundColor: '#1d1d1d',
                            }}>
                              <div className="slot-icon">
                                <img
                                  src={buttons[index].img}
                                  alt={buttons[index].name}
                                  style={{ borderRadius: '50%' }}
                                  width={40}
                                />
                              </div>
                              <>
                                <div
                                  style={{
                                    width: '90%',
                                    borderRadius: '5px',
                                    overflow: 'hidden',
                                    position: 'relative',
                                    border: `1px solid #d4d4d4}`
                                  }}
                                >
                                  <p style={{
                                    color: '#d4d4d4',
                                    fontSize: 8,
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                  }}>
                                    <center>
                                      {buttons[index].name}
                                    </center>
                                  </p>
                                  <span
                                    style={{
                                      color: '#1d1d1d',
                                      fontSize: '15px',
                                      fontWeight: 'bold',
                                      position: 'absolute',
                                      top: '58%',
                                      left: '50%',
                                      transform: 'translate(-50%, -50%)',
                                    }}
                                  >
                                  </span>
                                </div>
                              </>
                            </div>
                          </motion.button>
                        ))}
                    </motion.div>
                    <Page />
                  </>
                )}
              </>
            )}
            {system.authenticated && !user.synced && (
              <>
                <Popup text={'Loading user, please wait..'} state={'warning'} />
              </>
            )}
            {!system.authenticated && (
              <>
                <Popup text={'Login required'} state={'login'} />
              </>
            )}
          </>
        )}
        {!system.login_required && (
          <>
            {page.current === 'Home' &&
              <motion.div
                initial={{ top: '90%', left: '50%', translateX: '-50%', translateY: '-50%', opacity: 0, scale: 0.25 }}
                animate={{ top: '50%', left: '50%', translateX: '-50%', translateY: '-50%', opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 80 }}
                style={{
                  position: 'absolute',
                  zIndex: 0,
                }}
              >
                <div
                  className="center"
                >
                  <button
                    key={'logo'}
                    onClick={() => {
                      toggleMenuButtons()
                    }}
                    onMouseEnter={() => {
                      setPage({
                        ...page,
                        hovered_button: 'logo',
                      });
                    }}
                    onMouseLeave={() => {
                      setPage({
                        ...page,
                        hovered_button: null,
                      });
                    }}
                    className="center"
                    style={{
                      backgroundColor: 'transparent',
                      border: 'none',
                      padding: 0,
                      cursor: 'pointer',
                      position: 'relative',
                      zIndex: 2,
                    }}
                  >
                    <Logo />
                  </button>
                  {system.menu_buttons &&
                    circleButtons.map((position, index) => (
                      <motion.button
                        key={index}
                        style={{
                          position: 'absolute',
                          top: '46%',
                          left: '48%',
                          width: '80px',
                          height: '80px',
                          borderRadius: '50%',
                          backgroundColor: 'transparent',
                          border: 'none',
                          cursor: 'pointer',
                          transform: `translate(-50%, -50%) translate(${position.x}px, ${position.y}px)`,
                          zIndex: 2,
                        }}
                        onClick={() => {
                          toggleMenuButtons()
                          onButtonClick(
                            system.data.buttons[index],
                            `page`
                          )
                        }}
                      >
                        <Slot
                          key={system.data.buttons[index].name}
                          object={{
                            name: system.data.buttons[index].name,
                            text: system.data.buttons[index].name,
                            icon: system.data.buttons[index].icon,
                            img: system.data.buttons[index].img,
                            type: system.data.buttons[index].type,
                            size: system.data.buttons[index].size,
                            link: system.data.buttons[index].link,
                            page: {
                              content: system.data.buttons[index].content
                            },
                            action: {
                              type: ``,
                              content: system.data.buttons[index].content
                            },
                            colors: system.data.buttons[index].colors,
                            medium: system.data.buttons[index].medium,
                            large: system.data.buttons[index].large,
                            all: system.data.buttons[index].all
                          }}
                          hover={hover}
                          setHover={setHover}
                        />
                      </motion.button>
                    ))}
                </div>

              </motion.div>
            }
            {(page.current !== 'Home') && (
              <>
                <motion.div
                  initial={{ top: '50%', left: '50%', translateX: '-50%', translateY: '-50%', scale: 1 }}
                  animate={{ top: '90%', left: '50%', translateX: '-50%', translateY: '-50%', opacity: 0, scale: 0.25 }}
                  transition={{ type: 'spring', stiffness: 80 }}
                  style={{
                    position: 'absolute',
                    zIndex: 0,
                  }}
                >
                  <button
                    key={'logo'}
                    onClick={handleButtonClick}
                    onMouseEnter={() => {
                      setPage({
                        ...page,
                        hovered_button: 'logo',
                      });
                    }}
                    onMouseLeave={() => {
                      setPage({
                        ...page,
                        hovered_button: null,
                      });
                    }}
                    className="center"
                    style={{
                      backgroundColor: 'transparent',
                      border: 'none',
                      padding: 0,
                      cursor: 'pointer',
                      position: 'relative',
                      overflow: 'hidden',
                      zIndex: 2,
                    }}
                  >
                    <Logo />
                  </button>
                  {showButtons &&
                    circleButtons.map((position, index) => (
                      <motion.button
                        key={index}
                        style={{
                          position: 'absolute',
                          top: '46%',
                          left: '48%',
                          width: '80px',
                          height: '80px',
                          borderRadius: '50%',
                          backgroundColor: 'transparent',
                          border: 'none',
                          cursor: 'pointer',
                          transform: `translate(-50%, -50%) translate(${position.x}px, ${position.y}px)`,
                          zIndex: 2,
                        }}
                        onClick={() => onButtonClick(
                          buttons[index],
                          null, // Remove specific set functions if onButtonClick handles pages generally
                          null,
                          null,
                          null,
                          setShowButtons,
                        )}
                      >
                        <div className={`slot-small`} style={{
                          backgroundColor: '#1d1d1d',
                        }}>
                          <div className="slot-icon">
                            <img
                              src={buttons[index].img}
                              alt={buttons[index].name}
                              style={{ borderRadius: '50%' }}
                              width={40}
                            />
                          </div>
                          <>
                            <div
                              style={{
                                width: '90%',
                                borderRadius: '5px',
                                overflow: 'hidden',
                                position: 'relative',
                                border: `1px solid #d4d4d4}`
                              }}
                            >
                              <p style={{
                                color: '#d4d4d4',
                                fontSize: 8,
                                justifyContent: 'center',
                                alignItems: 'center',
                              }}>
                                <center>
                                  {buttons[index].name}
                                </center>
                              </p>
                              <span
                                style={{
                                  color: '#1d1d1d',
                                  fontSize: '15px',
                                  fontWeight: 'bold',
                                  position: 'absolute',
                                  top: '58%',
                                  left: '50%',
                                  transform: 'translate(-50%, -50%)',
                                }}
                              >
                              </span>
                            </div>
                          </>
                        </div>
                      </motion.button>
                    ))}
                </motion.div>
                <Page />
              </>
            )}

          </>
        )}
      </div >
    </>
  );
};

export default PageLoader