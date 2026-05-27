import {

    LayoutDashboard,
    Activity,
    Car,
    ShieldCheck,
    Radio,
    Settings,
    Cpu,
    Siren,
    ChevronRight,
    ShieldAlert,
    Brain,
    Database,
    Wifi,
    BellRing

} from "lucide-react";

import { NavLink } from "react-router-dom";

import { motion } from "framer-motion";


export default function Sidebar() {

    // =====================================================
    // NAVIGATION
    // =====================================================

    const navItems = [

        {
            title: "Dashboard",
            icon: <LayoutDashboard size={22} />,
            path: "/dashboard"
        },

        {
            title: "Analytics",
            icon: <Activity size={22} />,
            path: "/analytics"
        },

        {
            title: "Vehicles",
            icon: <Car size={22} />,
            path: "/vehicles"
        },

        {
            title: "Modules",
            icon: <Cpu size={22} />,
            path: "/modules"
        },

        {
            title: "Realtime",
            icon: <Radio size={22} />,
            path: "/realtime"
        },

        {
            title: "Security",
            icon: <ShieldCheck size={22} />,
            path: "/security"
        },

        {
            title: "Emergency",
            icon: <Siren size={22} />,
            path: "/emergency"
        },

        {
            title: "Settings",
            icon: <Settings size={22} />,
            path: "/settings"
        }

    ];


    return (

        <div className="
            sticky
            top-0
            h-screen
            w-[320px]
            bg-black
            border-r
            border-zinc-800
            flex
            flex-col
            justify-between
            overflow-hidden
        ">

            {/* =====================================
                BACKGROUND GLOW
            ====================================== */}

            <div className="
                absolute
                top-[-150px]
                left-[-150px]
                w-[350px]
                h-[350px]
                rounded-full
                bg-red-500/10
                blur-3xl
            " />


            {/* =====================================
                TOP
            ====================================== */}

            <div className="
                relative
                z-10
                p-6
            ">

                {/* LOGO */}

                <motion.div

                    whileHover={{
                        scale: 1.02
                    }}

                    className="
                        mb-10
                        p-6
                        rounded-[2rem]
                        bg-white/5
                        border
                        border-zinc-800
                    "
                >

                    <div className="
                        flex
                        items-center
                        gap-5
                    ">

                        <div className="
                            w-20
                            h-20
                            rounded-[2rem]
                            bg-gradient-to-br
                            from-red-500
                            to-red-700
                            flex
                            items-center
                            justify-center
                            shadow-2xl
                            shadow-red-500/20
                        ">

                            <ShieldAlert
                                size={38}
                                className="
                                    text-white
                                "
                            />

                        </div>

                        <div>

                            <h1 className="
                                text-3xl
                                font-black
                                text-white
                                mb-1
                            ">

                                Smart Road AI

                            </h1>

                            <p className="
                                text-zinc-500
                            ">

                                Enterprise Infrastructure

                            </p>

                        </div>

                    </div>

                </motion.div>


                {/* LIVE STATUS */}

                <div className="
                    mb-8
                    p-5
                    rounded-[2rem]
                    bg-gradient-to-r
                    from-green-500/10
                    to-emerald-500/10
                    border
                    border-green-500/20
                ">

                    <div className="
                        flex
                        items-center
                        justify-between
                        mb-5
                    ">

                        <div>

                            <h1 className="
                                text-white
                                font-bold
                                mb-1
                            ">

                                Infrastructure Status

                            </h1>

                            <p className="
                                text-zinc-500
                                text-sm
                            ">

                                Enterprise systems operational

                            </p>

                        </div>

                        <div className="
                            w-4
                            h-4
                            rounded-full
                            bg-green-500
                            animate-pulse
                        " />

                    </div>


                    <div className="
                        grid
                        grid-cols-2
                        gap-4
                    ">

                        {
                            [

                                {
                                    icon: <Brain size={18} />,
                                    label: "AI"
                                },

                                {
                                    icon: <Database size={18} />,
                                    label: "DB"
                                },

                                {
                                    icon: <Wifi size={18} />,
                                    label: "LIVE"
                                },

                                {
                                    icon: <BellRing size={18} />,
                                    label: "ALERT"
                                }

                            ].map((item, index) => (

                                <div

                                    key={index}

                                    className="
                                        p-4
                                        rounded-2xl
                                        bg-black/20
                                        flex
                                        flex-col
                                        items-center
                                        justify-center
                                        gap-2
                                    "
                                >

                                    <div className="
                                        text-green-400
                                    ">

                                        {item.icon}

                                    </div>

                                    <p className="
                                        text-xs
                                        text-zinc-400
                                        font-bold
                                    ">

                                        {item.label}

                                    </p>

                                </div>
                            ))
                        }

                    </div>

                </div>


                {/* NAVIGATION */}

                <div className="
                    space-y-3
                ">

                    {
                        navItems.map((item, index) => (

                            <NavLink

                                key={index}

                                to={item.path}
                            >

                                {
                                    ({ isActive }) => (

                                        <motion.div

                                            whileHover={{
                                                x: 5
                                            }}

                                            whileTap={{
                                                scale: 0.98
                                            }}

                                            className={`
                                                group
                                                relative
                                                overflow-hidden
                                                flex
                                                items-center
                                                justify-between
                                                px-6
                                                py-5
                                                rounded-[1.7rem]
                                                transition-all
                                                duration-300

                                                ${
                                                    isActive

                                                    ?

                                                    `
                                                    bg-gradient-to-r
                                                    from-red-500
                                                    to-red-700
                                                    shadow-2xl
                                                    shadow-red-500/20
                                                    `

                                                    :

                                                    `
                                                    bg-white/5
                                                    border
                                                    border-zinc-800
                                                    hover:border-red-500/30
                                                    `
                                                }
                                            `}
                                        >

                                            {/* ACTIVE GLOW */}

                                            {
                                                isActive && (

                                                    <div className="
                                                        absolute
                                                        top-0
                                                        right-0
                                                        w-[150px]
                                                        h-[150px]
                                                        rounded-full
                                                        bg-white/10
                                                        blur-3xl
                                                    " />
                                                )
                                            }


                                            <div className="
                                                relative
                                                z-10
                                                flex
                                                items-center
                                                gap-5
                                            ">

                                                <div className={`
                                                    w-14
                                                    h-14
                                                    rounded-2xl
                                                    flex
                                                    items-center
                                                    justify-center

                                                    ${
                                                        isActive

                                                        ?

                                                        `
                                                        bg-white/20
                                                        text-white
                                                        `

                                                        :

                                                        `
                                                        bg-black/20
                                                        text-zinc-400
                                                        group-hover:text-red-400
                                                        `
                                                    }
                                                `}>

                                                    {item.icon}

                                                </div>

                                                <div>

                                                    <h1 className={`
                                                        text-lg
                                                        font-bold

                                                        ${
                                                            isActive

                                                            ?

                                                            "text-white"

                                                            :

                                                            "text-zinc-300"
                                                        }
                                                    `}>

                                                        {item.title}

                                                    </h1>

                                                    <p className={`
                                                        text-sm

                                                        ${
                                                            isActive

                                                            ?

                                                            "text-white/70"

                                                            :

                                                            "text-zinc-500"
                                                        }
                                                    `}>

                                                        Enterprise Module

                                                    </p>

                                                </div>

                                            </div>


                                            <ChevronRight

                                                size={22}

                                                className={`
                                                    relative
                                                    z-10

                                                    ${
                                                        isActive

                                                        ?

                                                        "text-white"

                                                        :

                                                        `
                                                        text-zinc-600
                                                        group-hover:text-red-400
                                                        `
                                                    }
                                                `}
                                            />

                                        </motion.div>
                                    )
                                }

                            </NavLink>
                        ))
                    }

                </div>

            </div>


            {/* =====================================
                BOTTOM
            ====================================== */}

            <div className="
                relative
                z-10
                p-6
            ">

                <motion.div

                    whileHover={{
                        scale: 1.02
                    }}

                    className="
                        relative
                        overflow-hidden
                        rounded-[2rem]
                        bg-gradient-to-br
                        from-red-500
                        via-red-600
                        to-red-800
                        p-6
                    "
                >

                    {/* GLOW */}

                    <div className="
                        absolute
                        top-0
                        right-0
                        w-[200px]
                        h-[200px]
                        rounded-full
                        bg-white/10
                        blur-3xl
                    " />


                    <div className="
                        relative
                        z-10
                    ">

                        <div className="
                            flex
                            items-center
                            gap-4
                            mb-5
                        ">

                            <div className="
                                w-16
                                h-16
                                rounded-2xl
                                bg-white/20
                                flex
                                items-center
                                justify-center
                            ">

                                <ShieldCheck
                                    size={30}
                                />

                            </div>

                            <div>

                                <h1 className="
                                    text-2xl
                                    font-black
                                    text-white
                                ">

                                    Enterprise AI

                                </h1>

                                <p className="
                                    text-white/70
                                ">

                                    Smart Infrastructure

                                </p>

                            </div>

                        </div>


                        <div className="
                            flex
                            items-center
                            justify-between
                            p-4
                            rounded-2xl
                            bg-black/20
                        ">

                            <div>

                                <h1 className="
                                    text-white
                                    font-bold
                                    mb-1
                                ">

                                    System Status

                                </h1>

                                <p className="
                                    text-white/70
                                    text-sm
                                ">

                                    All services operational

                                </p>

                            </div>

                            <div className="
                                flex
                                items-center
                                gap-3
                            ">

                                <div className="
                                    w-3
                                    h-3
                                    rounded-full
                                    bg-green-400
                                    animate-pulse
                                " />

                                <span className="
                                    text-white
                                    font-bold
                                ">

                                    LIVE

                                </span>

                            </div>

                        </div>

                    </div>

                </motion.div>

            </div>

        </div>
    );
}