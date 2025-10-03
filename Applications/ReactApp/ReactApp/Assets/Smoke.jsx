import React, { useMemo } from "react";
import { SmokeScene } from "react-smoke";
import * as THREE from "three";


const Smoke = ({ color }) => {

    return (
        <SmokeScene smoke={{ color: color, density: 50, enableRotation: true, }} />
    )
}
export default Smoke