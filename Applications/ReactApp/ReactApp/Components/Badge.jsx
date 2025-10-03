import { useSystem, useTheme, useApplication } from './Context';
import Icon from './Icon'

const Badge = ({
    object = {
        name: '',
        text: ``,
        icon: {
            viewbox: ``,
            xmins: ``,
            paths: []
        },
        img: '',
        type: 'icon',
        size: `small`,
        link: `page`,
        action: {
            type: ``,
            content: []
        },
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
    },
    hover,
    setHover,
}) => {
    const { theme } = useTheme();
    const { system, setSystem } = useSystem();
    const { application, setApplication, action } = useApplication();
    let slotSize = { height: `6.3vh`, width: `6.3vh`, fontSize: 9 };


    const Name = object.name
    const Text = object.text

    const Img = object.img
    const Type = object.type
    const Size = object.size

    const Hovered = (hover === Name) ? true : false
    const Active = (application.page.current === Name) ? true : false

    const width = ``
    const height = ``
    const fontSize = ``

    const IconColor = `${(Hovered ? object.colors.icon : Active ? object.colors.icon : object.colors.icon || theme.primaryColor)}`
    const BorderColor = `${(Hovered ? object.colors.border : Active ? object.colors.border : object.colors.border || theme.primaryColor)}`
    const BackgroundColor = `${theme.backgroundColor}`
    const TextColor = `${Hovered ? theme.primaryColor : Active ? `${theme.primaryColor}` : object.colors.text || theme.primaryColor}`
    const TextBorderColor = `${Hovered ? theme.primaryColor : Active ? `${theme.primaryColor}` : object.colors.textBorder || theme.primaryColor}`

    function capitalizeFirstLetter(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }
    function formatNumber(number) {
        return number.toLocaleString();
    }
    function GenerateSlot({ setHover }) {
        return (
            <>
                <button
                    style={{
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        zIndex: 1,
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                    }}
                    aria-label="Slot"
                    onClick={() => {
                        if (object.link === 'page') {
                            console.log('clicked = ' + Name)
                            setApplication((prev) => ({
                                ...prev,
                                page: { current: Name, content: object.action.content },
                            }));
                        }
                        if (object.link === 'popover') {
                            console.log('clicked = ' + Name)
                            setApplication((prev) => ({
                                ...prev,
                                popover: { show: true, ...object },
                            }));
                        }
                    }}
                    onMouseEnter={() => { setHover(Name); }}
                    onMouseLeave={() => { setHover('none'); }}
                >

                    {Text ?
                        <div
                            style={{
                                color: TextColor,
                                fontSize: slotSize.fontSize,
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center',
                                alignItems: 'center',
                                height: slotSize.height,
                                width: slotSize.width,
                                marginTop: 3,
                                marginLeft: 10,
                                gap: '5px',
                                padding: '5px 4px',
                                borderRadius: '16px',
                                boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                                border: `1px solid ${BorderColor}`,
                            }}
                        >
                            <GenerateIcon />
                            <div
                                style={{
                                    width: '90%',
                                    backgroundColor: theme.backgroundColor,
                                    borderRadius: '5px',
                                    overflow: 'hidden',
                                    border: `1px solid ${TextBorderColor}`,
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                }}
                            >
                                <GenerateText />
                            </div>
                        </div>
                        : <>
                            <div
                                style={{
                                    color: TextColor,
                                    fontSize: slotSize.fontSize,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    height: slotSize.height,
                                    width: slotSize.width,
                                    marginTop: 3,
                                    marginLeft: 10,
                                    gap: '5px',
                                    padding: '5px 4px',
                                }}
                            >
                                <GenerateIcon />
                            </div>
                        </>}


                </button>
            </>
        )
    }
    function GenerateIcon() {
        return (
            <div >
                <Icon
                    viewbox={object.icon.viewbox}
                    xmins={object.icon.xmins}
                    paths={object.icon.paths}
                    fill={IconColor}
                />
            </div>
        );
    }
    function GenerateImage() {
        return (<></>)
    }
    function GenerateText() {
        return (<>
            <p
                style={{
                    color: `${TextColor}`,
                    fontSize: 8,
                    margin: 0, // Remove default margin
                    textAlign: 'center', // Center text horizontally
                }}
            >
                {Number.isInteger(Number(Text)) ? (
                    formatNumber(Number(Text)) // Format the number before displaying
                ) : (
                    capitalizeFirstLetter(Text) // Capitalize if it's not a number
                )}
            </p>
        </>)
    }
    return (
        <>
            <GenerateSlot setHover={setHover} />
        </>
    );
};

export default Badge;