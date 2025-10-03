module.exports = class Logo {
    state = {
        spinning: Boolean,
        spin_speed: Number,
        hovered: Boolean,
        core: {

        },
        wings: [

        ],
        sections: [

        ],
        circle: {

        }
    }
    data = {
        paths: {
            core: `M 637.5,488.5 C 718.917,486.177 775.584,522.177 807.5,596.5C 826.876,658.787 815.709,714.787 774,764.5C 730.333,809.716 677.166,826.549 614.5,815C 534.911,790.869 492.578,737.035 487.5,653.5C 489.84,591.62 516.84,544.12 568.5,511C 590.22,499.148 613.22,491.648 637.5,488.5 Z`,
            w_north: `M 602.5,11.5 C 635.833,11.5 669.167,11.5 702.5,11.5C 711.347,129.346 720.681,247.18 730.5,365C 730.138,366.225 729.638,367.391 729,368.5C 703.734,393.932 678.234,419.266 652.5,444.5C 650.695,443.528 649.028,442.361 647.5,441C 623.625,416.159 599.458,391.659 575,367.5C 583.579,248.807 592.746,130.14 602.5,11.5 Z`,
            w_east: `M 934.5,574.5 C 1051.84,583.723 1169.17,593.056 1286.5,602.5C 1286.5,636.5 1286.5,670.5 1286.5,704.5C 1169.37,713.456 1052.37,722.789 935.5,732.5C 909.014,706.514 882.68,680.347 856.5,654C 882.34,627.327 908.34,600.827 934.5,574.5 Z`,
            w_west: `M 364.5,574.5 C 365.873,574.343 367.207,574.51 368.5,575C 394.347,600.68 420.014,626.514 445.5,652.5C 420.16,679.041 394.493,705.207 368.5,731C 353.176,730.557 337.843,729.89 322.5,729C 218.875,720.133 115.208,711.633 11.5,703.5C 11.1708,670.26 11.5041,637.093 12.5,604C 129.921,593.725 247.255,583.892 364.5,574.5 Z`,
            w_south: `M 652.5,860.5 C 654.044,860.703 655.378,861.37 656.5,862.5C 680.833,886.833 705.167,911.167 729.5,935.5C 729.931,936.293 730.265,937.127 730.5,938C 720.875,1056.14 711.208,1174.14 701.5,1292C 685,1292.17 668.5,1292.33 652,1292.5C 635.114,1292.49 618.447,1291.83 602,1290.5C 592.501,1173.51 583.501,1056.51 575,939.5C 599.219,914.403 623.886,889.736 649,865.5C 650.14,863.721 651.307,862.054 652.5,860.5 Z`,
            w_north_east: `M 1069.5,164.5 C 1093.42,186.914 1116.92,209.914 1140,233.5C 1140.14,235.256 1139.64,236.922 1138.5,238.5C 1063.06,326.533 987.725,414.7 912.5,503C 874.5,503.667 836.5,503.667 798.5,503C 798.572,468.144 798.572,432.977 798.5,397.5C 799,396.5 799.5,395.5 800,394.5C 855.152,348.346 909.985,301.846 964.5,255C 966.007,254.163 966.507,252.996 966,251.5C 964.448,252.966 962.614,253.966 960.5,254.5C 959.304,254.154 959.304,253.654 960.5,253C 962.977,251.357 965.31,249.524 967.5,247.5C 968.167,248.5 968.833,249.5 969.5,250.5C 1003.17,222.156 1036.51,193.489 1069.5,164.5 Z`,
            w_north_west: `M 234.5,164.5 C 236.932,165.75 239.266,167.25 241.5,169C 329.348,244.512 417.514,319.679 506,394.5C 506.829,430.738 506.663,466.905 505.5,503C 467.496,503.833 429.496,503.667 391.5,502.5C 316.087,414.263 240.92,325.93 166,237.5C 165.333,236.167 165.333,234.833 166,233.5C 189.178,210.565 212.011,187.565 234.5,164.5 Z`,
            w_south_east: `M 799.5,799.5 C 837.506,799.167 875.506,799.5 913.5,800.5C 989.772,889.263 1065.44,978.429 1140.5,1068C 1139.68,1069.49 1138.85,1070.99 1138,1072.5C 1115.11,1094.6 1092.45,1116.93 1070,1139.5C 979.155,1062.32 888.655,984.816 798.5,907C 798.76,871.802 799.094,835.969 799.5,799.5 Z`,
            w_south_west: `M 396.5,798.5 C 432.071,799.082 468.738,799.415 506.5,799.5C 506.667,836.168 506.5,872.835 506,909.5C 415.537,986.3 325.037,1062.97 234.5,1139.5C 210.833,1116.5 187.5,1093.17 164.5,1069.5C 240.45,979.712 316.616,890.045 393,800.5C 394.302,799.915 395.469,799.249 396.5,798.5 Z`,
            s_north_east: `M 739.5,378.5 C 754.596,383.379 769.263,389.379 783.5,396.5C 784.829,432.067 784.829,467.567 783.5,503C 780.366,503.79 777.366,503.457 774.5,502C 744.054,476.956 709.054,462.623 669.5,459C 666.992,458.885 664.992,457.885 663.5,456C 688.661,430.006 713.994,404.172 739.5,378.5 Z`,
            s_east_north: `M 816.5,516.5 C 845.897,517.198 875.397,517.198 905,516.5C 913.757,531.012 920.591,546.345 925.5,562.5C 900.21,589.291 874.377,615.624 848,641.5C 843.569,596.85 827.069,557.35 798.5,523C 799.035,521.463 799.368,519.963 799.5,518.5C 805.319,517.833 810.986,517.167 816.5,516.5 Z`,
            s_north_west: `M 563.5,378.5 C 564.552,378.351 565.552,378.517 566.5,379C 591.681,404.014 616.681,429.18 641.5,454.5C 641.032,456.134 640.032,457.3 638.5,458C 596.791,461.674 559.791,476.674 527.5,503C 525.19,503.497 522.857,503.663 520.5,503.5C 520.333,468.498 520.5,433.498 521,398.5C 522.801,395.837 525.301,394.003 528.5,393C 540.146,387.848 551.812,383.015 563.5,378.5 Z`,
            s_west_north: `M 399.5,516.5 C 435.78,516.271 471.28,516.604 506,517.5C 506.667,519.5 506.667,521.5 506,523.5C 485.413,546.665 471.08,573.332 463,603.5C 460.117,616.469 457.784,629.469 456,642.5C 430.091,616.591 404.257,590.757 378.5,565C 383.743,548.019 390.743,531.853 399.5,516.5 Z`,
            s_south_east: `M 847.5,665.5 C 874.123,690.456 900.123,716.122 925.5,742.5C 921.038,757.895 914.705,772.395 906.5,786C 871.614,785.615 836.78,785.781 802,786.5C 800.338,786.612 799.171,785.946 798.5,784.5C 805.473,774.361 812.639,764.361 820,754.5C 836.1,727.031 845.266,697.364 847.5,665.5 Z`,
            s_east_south: `M 781.5,799.5 C 782.5,799.5 783.5,799.5 784.5,799.5C 784.667,835.835 784.5,872.168 784,908.5C 770.389,916.374 756.056,922.707 741,927.5C 715.319,901.986 689.819,876.32 664.5,850.5C 664.977,849.522 665.643,848.689 666.5,848C 710.382,844.376 748.715,828.209 781.5,799.5 Z`,
            s_south_west: `M 455.5,663.5 C 460.132,708.617 477.132,748.617 506.5,783.5C 506.291,784.086 505.957,784.586 505.5,785C 468.829,785.833 432.162,785.667 395.5,784.5C 388.297,770.708 382.797,756.375 379,741.5C 404.422,715.246 429.922,689.246 455.5,663.5 Z`,
            s_west_south: `M 521.5,799.5 C 527.977,803.252 533.977,807.752 539.5,813C 571.066,833.745 605.733,845.745 643.5,849C 618.141,875.359 592.474,901.359 566.5,927C 564.833,927.667 563.167,927.667 561.5,927C 546.904,922.706 533.237,916.706 520.5,909C 520.322,873.14 520.656,836.64 521.5,799.5 Z`
        }
    }
    config = {
        core: {
            fill: `url(#${this.data.core.name})`,
            colors: [
                {
                    coord: `50%`,
                    id: `${this.data.core.name}-gradient-stop-1`,
                    offset: `40%`,
                    color: ``,
                    opacity: 1,
                },
                {
                    coord: `50%`,
                    id: `${this.data.core.name}-gradient-stop-2`,
                    offset: `70%`,
                    color: ``,
                    opacity: 1,
                },
                {
                    coord: `50%`,
                    id: `${this.data.core.name}-gradient-stop-3`,
                    offset: `100%`,
                    color: ``,
                    opacity: 1,
                }
            ]
        },
        wings: [
            {
                name: 'north-west-1',
                svg: {
                    fill: theme.primaryColor,
                    stroke: 0,
                    strokeWidth: 0,
                },
                gradient: {
                    coords: ['0%', '0%', '100%', '100%'],
                    stops: [
                        {
                            id: 'stop1',
                            offset: '10%',
                            color: theme.logo.wing.inner,
                            opacity: 1,
                        },
                        {
                            id: 'stop2',
                            offset: '40%',
                            color: theme.logo.wing.middle1,
                            opacity: 1,
                        },
                        {
                            id: 'stop3',
                            offset: '70%',
                            color: theme.logo.wing.middle2,
                            opacity: 1,
                        },
                        {
                            id: 'stop4',
                            offset: '100%',
                            color: theme.logo.wing.outer,
                            opacity: 1,
                        },
                    ],
                },
            },
            {
                name: 'north-east-1',
                svg: {},
                gradient: {
                    coords: ['100%', '0%', '0%', '100%'],
                    stops: [
                        {
                            id: 'stop1',
                            offset: '10%',
                            color: theme.logo.wing.inner,
                            opacity: 1,
                        },
                        {
                            id: 'stop2',
                            offset: '40%',
                            color: theme.logo.wing.middle1,
                            opacity: 1,
                        },
                        {
                            id: 'stop3',
                            offset: '70%',
                            color: theme.logo.wing.middle2,
                            opacity: 1,
                        },
                        {
                            id: 'stop4',
                            offset: '100%',
                            color: theme.logo.wing.outer,
                            opacity: 1,
                        },
                    ],
                },
            },
            {
                name: 'south-west-1',
                svg: {},
                gradient: {
                    coords: ['0%', '100%', '100%', '0%'],
                    stops: [
                        {
                            id: 'stop1',
                            offset: '10%',
                            color: theme.logo.wing.inner,
                            opacity: 1,
                        },
                        {
                            id: 'stop2',
                            offset: '40%',
                            color: theme.logo.wing.middle1,
                            opacity: 1,
                        },
                        {
                            id: 'stop3',
                            offset: '70%',
                            color: theme.logo.wing.middle2,
                            opacity: 1,
                        },
                        {
                            id: 'stop4',
                            offset: '100%',
                            color: theme.logo.wing.outer,
                            opacity: 1,
                        },
                    ],
                },
            },
            {
                name: 'south-east-1',
                svg: {},
                gradient: {
                    coords: ['100%', '100%', '0%', '0%'],
                    stops: [
                        {
                            id: 'stop1',
                            offset: '10%',
                            color: theme.logo.wing.inner,
                            opacity: 1,
                        },
                        {
                            id: 'stop2',
                            offset: '40%',
                            color: theme.logo.wing.middle1,
                            opacity: 1,
                        },
                        {
                            id: 'stop3',
                            offset: '70%',
                            color: theme.logo.wing.middle2,
                            opacity: 1,
                        },
                        {
                            id: 'stop4',
                            offset: '100%',
                            color: theme.logo.wing.outer,
                            opacity: 1,
                        },
                    ],
                },
            },
            {
                name: 'north-1',
                svg: {},
                gradient: {
                    coords: ['0%', '0%', '0%', '100%'],
                    stops: [
                        {
                            id: 'stop1',
                            offset: '10%',
                            color: theme.logo.wing.inner,
                            opacity: 1,
                        },
                        {
                            id: 'stop2',
                            offset: '40%',
                            color: theme.logo.wing.middle1,
                            opacity: 1,
                        },
                        {
                            id: 'stop3',
                            offset: '70%',
                            color: theme.logo.wing.middle2,
                            opacity: 1,
                        },
                        {
                            id: 'stop4',
                            offset: '100%',
                            color: theme.logo.wing.outer,
                            opacity: 1,
                        },
                    ],
                },
            },
            {
                name: 'east-1',
                svg: {},
                gradient: {
                    coords: ['100%', '0%', '0%', '0%'],
                    stops: [
                        {
                            id: 'stop1',
                            offset: '10%',
                            color: theme.logo.wing.inner,
                            opacity: 1,
                        },
                        {
                            id: 'stop2',
                            offset: '40%',
                            color: theme.logo.wing.middle1,
                            opacity: 1,
                        },
                        {
                            id: 'stop3',
                            offset: '70%',
                            color: theme.logo.wing.middle2,
                            opacity: 1,
                        },
                        {
                            id: 'stop4',
                            offset: '100%',
                            color: theme.logo.wing.outer,
                            opacity: 1,
                        },
                    ],
                },
            },
            {
                name: 'west-1',
                svg: {},
                gradient: {
                    coords: ['0%', '0%', '100%', '0%'],
                    stops: [
                        {
                            id: 'stop1',
                            offset: '10%',
                            color: theme.logo.wing.inner,
                            opacity: 1,
                        },
                        {
                            id: 'stop2',
                            offset: '40%',
                            color: theme.logo.wing.middle1,
                            opacity: 1,
                        },
                        {
                            id: 'stop3',
                            offset: '70%',
                            color: theme.logo.wing.middle2,
                            opacity: 1,
                        },
                        {
                            id: 'stop4',
                            offset: '100%',
                            color: theme.logo.wing.outer,
                            opacity: 1,
                        },
                    ],
                },
            },
            {
                name: 'south-1',
                svg: {},
                gradient: {
                    coords: ['0%', '100%', '0%', '0%'],
                    stops: [
                        {
                            id: 'stop1',
                            offset: '10%',
                            color: theme.logo.wing.inner,
                            opacity: 1,
                        },
                        {
                            id: 'stop2',
                            offset: '40%',
                            color: theme.logo.wing.middle1,
                            opacity: 1,
                        },
                        {
                            id: 'stop3',
                            offset: '70%',
                            color: theme.logo.wing.middle2,
                            opacity: 1,
                        },
                        {
                            id: 'stop4',
                            offset: '100%',
                            color: theme.logo.wing.outer,
                            opacity: 1,
                        },
                    ],
                },
            },
        ],
        sections: [
            {
                name: 'north-west-2',
                svg: {},
                gradient: {
                    coords: ['0%', '0%', '100%', '100%'],
                    stops: [
                        {
                            id: 'stop1',
                            offset: '20%',
                            color: theme.logo.section.inner,
                            opacity: 1,
                        },
                        {
                            id: 'stop2',
                            offset: '40%',
                            color: theme.logo.section.middle1,
                            opacity: 1,
                        },
                        {
                            id: 'stop3',
                            offset: '60%',
                            color: theme.logo.section.middle2,
                            opacity: 1,
                        },
                        {
                            id: 'stop4',
                            offset: '80%',
                            color: theme.logo.section.outer,
                            opacity: 1,
                        },
                    ],
                },
            },
            {
                name: 'north-east-2',
                svg: {},
                gradient: {
                    coords: ['100%', '0%', '0%', '100%'],
                    stops: [
                        {
                            id: 'stop1',
                            offset: '20%',
                            color: theme.logo.section.inner,
                            opacity: 1,
                        },
                        {
                            id: 'stop2',
                            offset: '40%',
                            color: theme.logo.section.middle1,
                            opacity: 1,
                        },
                        {
                            id: 'stop3',
                            offset: '80%',
                            color: theme.logo.section.middle2,
                            opacity: 1,
                        },
                        {
                            id: 'stop4',
                            offset: '100%',
                            color: theme.logo.section.outer,
                            opacity: 1,
                        },
                    ],
                },
            },
            {
                name: 'south-west-2',
                svg: {},
                gradient: {
                    coords: ['0%', '100%', '100%', '0%'],
                    stops: [
                        {
                            id: 'stop1',
                            offset: '20%',
                            color: theme.logo.section.inner,
                            opacity: 1,
                        },
                        {
                            id: 'stop2',
                            offset: '40%',
                            color: theme.logo.section.middle1,
                            opacity: 1,
                        },
                        {
                            id: 'stop3',
                            offset: '80%',
                            color: theme.logo.section.middle2,
                            opacity: 1,
                        },
                        {
                            id: 'stop4',
                            offset: '100%',
                            color: theme.logo.section.outer,
                            opacity: 1,
                        },
                    ],
                },
            },
            {
                name: 'south-east-2',
                svg: {},
                gradient: {
                    coords: ['100%', '100%', '0%', '0%'],
                    stops: [
                        {
                            id: 'stop1',
                            offset: '20%',
                            color: theme.logo.section.inner,
                            opacity: 1,
                        },
                        {
                            id: 'stop2',
                            offset: '40%',
                            color: theme.logo.section.middle1,
                            opacity: 1,
                        },
                        {
                            id: 'stop3',
                            offset: '80%',
                            color: theme.logo.section.middle2,
                            opacity: 1,
                        },
                        {
                            id: 'stop4',
                            offset: '100%',
                            color: theme.logo.section.outer,
                            opacity: 1,
                        },
                    ],
                },
            },
        ],
        circle: {
            inner: {
                gradient: {
                    coords: ['50%', '50%', '50%', '50%'],
                    stops: [
                        {
                            id: 'stop1',
                            offset: '98%',
                            color: loading ? 'transparent' : hovered ? 'transparent' : 'white',
                            opacity: 1,
                        },
                        {
                            id: 'stop2',
                            offset: '99%',
                            color: loading ? 'transparent' : hovered ? 'transparent' : 'white',
                            opacity: 1,
                        },
                        {
                            id: 'stop3',
                            offset: '100%',
                            color: loading ? '#253638' : hovered ? 'transparent' : 'white',
                            opacity: 1,
                        },
                    ],
                },
            },
            middle: {
                gradient: {
                    coords: ['50%', '50%', '50%', '50%'],
                    stops: [
                        {
                            id: 'stop1',
                            offset: '98%',
                            color: loading ? 'transparent' : 'transparent',
                            opacity: 1,
                        },
                        {
                            id: 'stop2',
                            offset: '99%',
                            color: loading ? 'transparent' : 'transparent',
                            opacity: 1,
                        },
                        {
                            id: 'stop3',
                            offset: '100%',
                            color: loading ? 'transparent' : 'transparent',
                            opacity: 1,
                        },
                    ],
                },
            },
            outer: {
                gradient: {
                    coords: ['50%', '50%', '50%', '50%'],
                    stops: [
                        {
                            id: 'stop1',
                            offset: '98%',
                            color: loading ? theme.logo.hover.main : hovered ? theme.logo.hover.main : 'transparent',
                            opacity: 1,
                        },
                        {
                            id: 'stop2',
                            offset: '99%',
                            color: loading ? theme.logo.hover.main : hovered ? theme.logo.hover.main : 'transparent',
                            opacity: 1,
                        },
                        {
                            id: 'stop3',
                            offset: '100%',
                            color: loading ? '#253638' : hovered ? '#253638' : 'transparent',
                            opacity: 1,
                        },
                    ],
                },
            },
            background: {
                gradient: {
                    coords: ['50%', '50%', '50%', '50%'],
                    stops: [
                        {
                            id: 'stop1',
                            offset: '90%',
                            color: loading ? '#253638' : hovered ? 'transparent' : 'transparent',
                            opacity: 0.2,
                        },
                        {
                            id: 'stop2',
                            offset: '90%',
                            color: loading ? '#253638' : hovered ? 'transparent' : 'transparent',
                            opacity: 0.2,
                        },
                        {
                            id: 'stop3',
                            offset: '100%',
                            color: loading ? '#253638' : hovered ? 'transparent' : 'transparent',
                            opacity: 0.2,
                        },
                    ],
                },
            },
        },
    }
}

class Core {
    state = {

    }
    data = {

    }
    config = {
        fill: `url(#${this.data.core.name})`,
        colors: [
            {
                coord: `50%`,
                id: `${this.data.core.name}-gradient-stop-1`,
                offset: `40%`,
                color: ``,
                opacity: 1,
            },
            {
                coord: `50%`,
                id: `${this.data.core.name}-gradient-stop-2`,
                offset: `70%`,
                color: ``,
                opacity: 1,
            },
            {
                coord: `50%`,
                id: `${this.data.core.name}-gradient-stop-3`,
                offset: `100%`,
                color: ``,
                opacity: 1,
            }
        ]
    }
}
class WingLeftUp {
    state = {

    }
    data = {

    }
    config = {

    }
}
class SectionLeftUp {
    state = {

    }
    data = {

    }
    config = {

    }
}
class WingRightUp {
    state = {

    }
    data = {

    }
    config = {

    }
}
class SectionRightUp {
    state = {

    }
    data = {

    }
    config = {

    }
}
class WingLeftDown {
    state = {

    }
    data = {

    }
    config = {

    }
}
class SectionLeftDown {
    state = {

    }
    data = {

    }
    config = {

    }
}
class WingRightDown {
    state = {

    }
    data = {

    }
    config = {

    }
}
class SectionRightDown {
    state = {

    }
    data = {

    }
    config = {

    }
}
class CircleInner {
    state = {

    }
    data = {

    }
    config = {

    }
}
class CircleMiddle {
    state = {

    }
    data = {

    }
    config = {

    }
}
class CircleOuter {
    state = {

    }
    data = {

    }
    config = {

    }
}