import React from 'react';
// Import all MDI icons. Note: This can increase bundle size.
// For production, consider a build-time tool to tree-shake unused icons
// or import only specific icons you know you'll use:
// import { mdiHome, mdiAccount } from '@mdi/js';
import * as mdiIcons from '@mdi/js'; // Imports all icons as named exports (e.g., mdiIcons.mdiHome)

/**
 * Icon component that renders SVG icons from provided paths or Material Design Icons (MDI).
 * It supports custom SVG paths and dynamically loaded MDI icons.
 * If an MDI icon path is not found, it falls back to rendering an <i> tag with MDI CSS classes.
 *
 * @param {object} props - Component props.
 * @param {string} [props.viewbox="0 0 24 24"] - The viewBox attribute for the SVG.
 * @param {string} [props.xmlns="http://www.w3.org/2000/svg"] - The xmlns attribute for the SVG.
 * @param {string[]} [props.paths] - An array of SVG path 'd' strings for custom icons.
 * @param {string} [props.iconName] - The name of the Material Design Icon (e.g., "mdiHome", "mdiAccount").
 * Should be in camelCase matching the @mdi/js export.
 * @param {string} [props.className=""] - Additional CSS classes for the SVG or <i> element.
 * @param {string} [props.height="3vh"] - The height of the SVG or <i> element.
 * @param {string} [props.width="3vh"] - The width of the SVG or <i> element.
 * @param {string} [props.fill="currentColor"] - The fill color for the SVG paths. Defaults to 'currentColor'
 * so it inherits text color.
 * @param {string} [props.fill2] - An optional second fill color, potentially for gradient (not directly used here for gradient, but kept for consistency).
 */
const Icon = ({
    viewbox = "0 0 24 24", // Default viewBox for MDI icons
    xmlns,
    paths,
    iconName,
    className = '',
    height = `3vh`,
    width = `3vh`,
    fill = 'currentColor',
    fill2 = '#515CFFFF'
}) => {
    let iconPaths = paths;
    if (!iconPaths && iconName) {
        const mdiKey = iconName.startsWith('mdi') ? iconName : `mdi${iconName.charAt(0).toUpperCase() + iconName.slice(1)}`;
        const mdiPath = mdiIcons[mdiKey];

        if (mdiPath) {
            iconPaths = [mdiPath];
        } else {
            console.warn(`MDI icon path for "${iconName}" (looked up as "${mdiKey}") not found in @mdi/js. Falling back to class-based icon.`);
        }
    }
    if (!iconPaths || iconPaths.length === 0) {
        if (iconName) {
            const cssClassName = iconName.toLowerCase().replace(/mdi([A-Z])/g, (match, p1) => `-` + p1.toLowerCase());
            const finalClassName = `mdi mdi-${cssClassName.startsWith('mdi-') ? cssClassName.substring(4) : cssClassName} ${className}`;

            return (
                <i
                    className={finalClassName}
                    style={{ fontSize: height, color: fill, width: width, height: height, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                    aria-hidden="true"
                ></i>
            );
        }
        return null;
    }

    return (
        <svg
            className={`${className}`}
            width={width}
            height={height}
            viewBox={viewbox}
            xmlns={xmlns || "http://www.w3.org/2000/svg"}
            fill={fill}
        >
            <g>
                {iconPaths.map((path, index) => (
                    <path
                        key={index}
                        d={path}
                    />
                ))}
            </g>
        </svg>
    );
};

export default Icon;
