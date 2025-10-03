import { useSystem, useTheme, usePage } from '../Context';
import Icon from '../Assets/Icon'

const Slot = ({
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
    const { page, setPage } = usePage();

    const getSlotConfig = (baseObject, size) => {
        const allConfig = baseObject.all || {};
        const sizeConfig = baseObject[size] || {};
        return {
            ...baseObject,
            ...allConfig,
            ...sizeConfig,
        };
    };

    const currentConfig = getSlotConfig(object, object.size);

    const Name = currentConfig.name
    const Text = currentConfig.text

    const Img = currentConfig.img ? currentConfig.img : currentConfig.image
    const Type = currentConfig.type
    const Size = currentConfig.size

    const Hovered = (hover === Name) ? true : false
    const Active = (page?.current === Name) ? true : false

    let slotSize = {};

    switch (Size) {
        case 'small':
            slotSize = { height: `6.3vh`, width: `6.3vh`, fontSize: 9 };
            break;
        case 'medium':
            slotSize = { height: `10vh`, width: `10vh`, fontSize: 12 };
            break;
        case 'large':
            slotSize = { height: `15vh`, width: `15vh`, fontSize: 16 };
            break;
        default:
            slotSize = { height: `6.3vh`, width: `6.3vh`, fontSize: 9 };
            break;
    }

    const IconColor = `${(Hovered ? `${theme.primaryColor}` : Active ? `${theme.primaryColor}` : currentConfig.colors?.icon || theme.primaryColor)}`
    const BorderColor = `${(Hovered ? `${theme.primaryColor}` : Active ? `${theme.primaryColor}` : currentConfig.colors?.border || theme.primaryColor)}`
    const BackgroundColor = `${theme.backgroundColor}`
    const TextColor = `${Hovered ? theme.primaryColor : Active ? `${theme.primaryColor}` : currentConfig.colors?.text || theme.primaryColor}`
    const TextBorderColor = `${Hovered ? theme.primaryColor : Active ? `${theme.primaryColor}` : currentConfig.colors?.textBorder || theme.primaryColor}`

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
                                backgroundColor: theme.backgroundColor,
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
                    viewbox={currentConfig.icon?.viewbox}
                    xmins={currentConfig.icon?.xmins}
                    paths={currentConfig.icon?.paths}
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

export default Slot;