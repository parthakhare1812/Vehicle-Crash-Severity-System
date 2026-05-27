import { motion } from "framer-motion";

import {

    ShieldCheck,
    Brain,
    Activity,
    Radio,
    Car,
    Siren,
    Camera,
    Database,
    ArrowRight,
    CheckCircle2,
    Cpu,
    Globe,
    Wifi,
    Radar,
    ShieldAlert,
    BarChart3,
    BellRing,
    Lock

} from "lucide-react";

import { Link } from "react-router-dom";


export default function Homepage() {

    // =====================================================
    // FEATURES
    // =====================================================

    const features = [

        {
            title: "AI Surveillance",
            description:
                "Realtime AI-powered monitoring and smart threat detection infrastructure.",

            icon: <Brain />,

            color: "text-cyan-400",

            bg: "bg-cyan-500/20"
        },

        {
            title: "Vehicle Monitoring",
            description:
                "Enterprise vehicle tracking, overspeed detection and smart transportation analytics.",

            icon: <Car />,

            color: "text-yellow-400",

            bg: "bg-yellow-500/20"
        },

        {
            title: "Emergency Response",
            description:
                "AI-powered emergency response, disaster monitoring and realtime rescue coordination.",

            icon: <Siren />,

            color: "text-red-500",

            bg: "bg-red-500/20"
        },

        {
            title: "Cyber Security",
            description:
                "Enterprise-grade firewall, JWT authentication and infrastructure protection.",

            icon: <ShieldCheck />,

            color: "text-green-400",

            bg: "bg-green-500/20"
        }

    ];


    // =====================================================
    // STATS
    // =====================================================

    const stats = [

        {
            title: "AI Accuracy",
            value: "98.2%"
        },

        {
            title: "Realtime Cameras",
            value: "48"
        },

        {
            title: "Enterprise Modules",
            value: "24"
        },

        {
            title: "Infrastructure Uptime",
            value: "99.9%"
        }

    ];


    return (

        <div className="
            min-h-screen
            bg-black
            text-white
            overflow-hidden
        ">

            {/* =====================================
                BACKGROUND GLOW
            ====================================== */}

            <div className="
                fixed
                top-[-300px]
                left-[-300px]
                w-[700px]
                h-[700px]
                rounded-full
                bg-red-500/10
                blur-3xl
            " />

            <div className="
                fixed
                bottom-[-300px]
                right-[-300px]
                w-[700px]
                h-[700px]
                rounded-full
                bg-cyan-500/10
                blur-3xl
            " />


            {/* =====================================
                NAVBAR
            ====================================== */}

            <div className="
                relative
                z-10
                flex
                items-center
                justify-between
                px-10
                py-8
            ">

                <div className="
                    flex
                    items-center
                    gap-5
                ">

                    <div className="
                        w-20
                        h-20
                        rounded-[2rem]
                        bg-red-500/20
                        flex
                        items-center
                        justify-center
                    ">

                        <ShieldCheck
                            size={40}
                            className="
                                text-red-500
                            "
                        />

                    </div>

                    <div>

                        <h1 className="
                            text-4xl
                            font-black
                        ">

                            Smart Road AI

                        </h1>

                        <p className="
                            text-zinc-500
                        ">

                            Enterprise Infrastructure Platform

                        </p>

                    </div>

                </div>


                <div className="
                    flex
                    items-center
                    gap-5
                ">

                    <Link to="/login">

                        <motion.button

                            whileHover={{
                                scale: 1.05
                            }}

                            whileTap={{
                                scale: 0.97
                            }}

                            className="
                                px-8
                                py-4
                                rounded-2xl
                                bg-white/5
                                border
                                border-zinc-800
                                font-bold
                            "
                        >

                            Login

                        </motion.button>

                    </Link>


                    <Link to="/dashboard">

                        <motion.button

                            whileHover={{
                                scale: 1.05
                            }}

                            whileTap={{
                                scale: 0.97
                            }}

                            className="
                                px-8
                                py-4
                                rounded-2xl
                                bg-gradient-to-r
                                from-red-500
                                to-red-700
                                font-bold
                                flex
                                items-center
                                gap-3
                            "
                        >

                            Launch Dashboard

                            <ArrowRight size={20} />

                        </motion.button>

                    </Link>

                </div>

            </div>


            {/* =====================================
                HERO SECTION
            ====================================== */}

            <div className="
                relative
                z-10
                px-10
                pt-10
                pb-20
            ">

                <div className="
                    grid
                    xl:grid-cols-2
                    gap-14
                    items-center
                ">

                    {/* LEFT */}

                    <motion.div

                        initial={{
                            opacity: 0,
                            x: -30
                        }}

                        animate={{
                            opacity: 1,
                            x: 0
                        }}
                    >

                        <div className="
                            inline-flex
                            items-center
                            gap-3
                            px-6
                            py-3
                            rounded-full
                            bg-red-500/10
                            border
                            border-red-500/20
                            text-red-400
                            font-bold
                            mb-8
                        ">

                            <div className="
                                w-3
                                h-3
                                rounded-full
                                bg-red-500
                                animate-pulse
                            " />

                            Enterprise AI Infrastructure Active

                        </div>


                        <h1 className="
                            text-8xl
                            font-black
                            leading-[1]
                            mb-8
                        ">

                            AI Powered
                            Smart City
                            Infrastructure

                        </h1>

                        <p className="
                            text-2xl
                            text-zinc-400
                            leading-relaxed
                            max-w-3xl
                            mb-10
                        ">

                            Enterprise-grade AI ecosystem combining
                            realtime surveillance, emergency response,
                            predictive analytics, vehicle monitoring,
                            cybersecurity and intelligent infrastructure.

                        </p>


                        {/* BUTTONS */}

                        <div className="
                            flex
                            flex-wrap
                            gap-5
                            mb-12
                        ">

                            <Link to="/dashboard">

                                <motion.button

                                    whileHover={{
                                        scale: 1.04
                                    }}

                                    whileTap={{
                                        scale: 0.97
                                    }}

                                    className="
                                        px-10
                                        py-5
                                        rounded-[1.5rem]
                                        bg-gradient-to-r
                                        from-red-500
                                        to-red-700
                                        font-black
                                        text-xl
                                        flex
                                        items-center
                                        gap-4
                                    "
                                >

                                    Enter Dashboard

                                    <ArrowRight size={24} />

                                </motion.button>

                            </Link>


                            <motion.button

                                whileHover={{
                                    scale: 1.04
                                }}

                                whileTap={{
                                    scale: 0.97
                                }}

                                className="
                                    px-10
                                    py-5
                                    rounded-[1.5rem]
                                    bg-white/5
                                    border
                                    border-zinc-800
                                    font-black
                                    text-xl
                                "
                            >

                                Explore Infrastructure

                            </motion.button>

                        </div>


                        {/* STATS */}

                        <div className="
                            grid
                            grid-cols-2
                            gap-5
                            max-w-3xl
                        ">

                            {
                                stats.map((item, index) => (

                                    <motion.div

                                        key={index}

                                        whileHover={{
                                            scale: 1.03
                                        }}

                                        className="
                                            p-6
                                            rounded-[2rem]
                                            bg-white/5
                                            border
                                            border-zinc-800
                                        "
                                    >

                                        <h1 className="
                                            text-5xl
                                            font-black
                                            mb-3
                                            text-red-400
                                        ">

                                            {item.value}

                                        </h1>

                                        <p className="
                                            text-zinc-500
                                            text-lg
                                        ">

                                            {item.title}

                                        </p>

                                    </motion.div>
                                ))
                            }

                        </div>

                    </motion.div>


                    {/* RIGHT */}

                    <motion.div

                        initial={{
                            opacity: 0,
                            x: 30
                        }}

                        animate={{
                            opacity: 1,
                            x: 0
                        }}

                        className="
                            relative
                        "
                    >

                        <div className="
                            rounded-[3rem]
                            border
                            border-zinc-800
                            bg-white/5
                            backdrop-blur-2xl
                            p-8
                        ">

                            <div className="
                                flex
                                items-center
                                justify-between
                                mb-10
                            ">

                                <div>

                                    <h1 className="
                                        text-4xl
                                        font-black
                                        mb-2
                                    ">

                                        Live Infrastructure

                                    </h1>

                                    <p className="
                                        text-zinc-500
                                    ">

                                        Enterprise realtime ecosystem

                                    </p>

                                </div>

                                <div className="
                                    px-5
                                    py-3
                                    rounded-2xl
                                    bg-green-500/20
                                    text-green-400
                                    font-bold
                                    flex
                                    items-center
                                    gap-3
                                ">

                                    <div className="
                                        w-3
                                        h-3
                                        rounded-full
                                        bg-green-500
                                        animate-pulse
                                    " />

                                    LIVE

                                </div>

                            </div>


                            {/* GRID */}

                            <div className="
                                grid
                                grid-cols-2
                                gap-5
                            ">

                                {
                                    [

                                        {
                                            icon: <Camera />,
                                            title: "Realtime Cameras",
                                            value: "48"
                                        },

                                        {
                                            icon: <Brain />,
                                            title: "AI Accuracy",
                                            value: "98.2%"
                                        },

                                        {
                                            icon: <Radar />,
                                            title: "Threat Detection",
                                            value: "ACTIVE"
                                        },

                                        {
                                            icon: <ShieldAlert />,
                                            title: "Security Layer",
                                            value: "SECURE"
                                        },

                                        {
                                            icon: <Database />,
                                            title: "MongoDB Atlas",
                                            value: "CONNECTED"
                                        },

                                        {
                                            icon: <Radio />,
                                            title: "WebSocket",
                                            value: "ONLINE"
                                        }

                                    ].map((item, index) => (

                                        <motion.div

                                            key={index}

                                            whileHover={{
                                                scale: 1.03
                                            }}

                                            className="
                                                p-6
                                                rounded-[2rem]
                                                bg-black/30
                                                border
                                                border-zinc-800
                                            "
                                        >

                                            <div className="
                                                w-16
                                                h-16
                                                rounded-2xl
                                                bg-red-500/20
                                                text-red-500
                                                flex
                                                items-center
                                                justify-center
                                                mb-6
                                            ">

                                                {item.icon}

                                            </div>

                                            <h1 className="
                                                text-3xl
                                                font-black
                                                mb-2
                                            ">

                                                {item.value}

                                            </h1>

                                            <p className="
                                                text-zinc-500
                                            ">

                                                {item.title}

                                            </p>

                                        </motion.div>
                                    ))
                                }

                            </div>

                        </div>

                    </motion.div>

                </div>

            </div>


            {/* =====================================
                FEATURES
            ====================================== */}

            <div className="
                relative
                z-10
                px-10
                pb-24
            ">

                <div className="
                    text-center
                    mb-16
                ">

                    <h1 className="
                        text-7xl
                        font-black
                        mb-6
                    ">

                        Enterprise Ecosystem

                    </h1>

                    <p className="
                        text-zinc-500
                        text-2xl
                        max-w-4xl
                        mx-auto
                    ">

                        Complete AI-powered infrastructure
                        for smart transportation, emergency systems,
                        cybersecurity and intelligent city operations.

                    </p>

                </div>


                <div className="
                    grid
                    xl:grid-cols-4
                    md:grid-cols-2
                    gap-6
                ">

                    {
                        features.map((feature, index) => (

                            <motion.div

                                key={index}

                                whileHover={{
                                    y: -10
                                }}

                                className="
                                    p-8
                                    rounded-[2.5rem]
                                    bg-white/5
                                    border
                                    border-zinc-800
                                "
                            >

                                <div className={`
                                    w-20
                                    h-20
                                    rounded-[2rem]
                                    flex
                                    items-center
                                    justify-center
                                    mb-8

                                    ${feature.bg}
                                    ${feature.color}
                                `}>

                                    {feature.icon}

                                </div>

                                <h1 className="
                                    text-4xl
                                    font-black
                                    mb-5
                                ">

                                    {feature.title}

                                </h1>

                                <p className="
                                    text-zinc-500
                                    text-lg
                                    leading-relaxed
                                ">

                                    {feature.description}

                                </p>

                            </motion.div>
                        ))
                    }

                </div>

            </div>


            {/* =====================================
                CTA
            ====================================== */}

            <div className="
                relative
                z-10
                px-10
                pb-24
            ">

                <motion.div

                    whileHover={{
                        scale: 1.01
                    }}

                    className="
                        relative
                        overflow-hidden
                        rounded-[3rem]
                        bg-gradient-to-r
                        from-red-500
                        via-red-600
                        to-red-800
                        p-16
                    "
                >

                    <div className="
                        absolute
                        top-0
                        right-0
                        w-[500px]
                        h-[500px]
                        rounded-full
                        bg-white/10
                        blur-3xl
                    " />


                    <div className="
                        relative
                        z-10
                        flex
                        flex-col
                        xl:flex-row
                        items-center
                        justify-between
                        gap-10
                    ">

                        <div>

                            <h1 className="
                                text-7xl
                                font-black
                                mb-6
                            ">

                                Ready To Launch
                                Enterprise AI?

                            </h1>

                            <p className="
                                text-white/80
                                text-2xl
                                max-w-4xl
                            ">

                                Access the complete enterprise
                                infrastructure ecosystem with AI analytics,
                                realtime monitoring and intelligent defense.

                            </p>

                        </div>


                        <Link to="/dashboard">

                            <motion.button

                                whileHover={{
                                    scale: 1.05
                                }}

                                whileTap={{
                                    scale: 0.97
                                }}

                                className="
                                    px-12
                                    py-6
                                    rounded-[2rem]
                                    bg-black
                                    text-white
                                    text-2xl
                                    font-black
                                    flex
                                    items-center
                                    gap-5
                                    whitespace-nowrap
                                "
                            >

                                Launch Enterprise Dashboard

                                <ArrowRight size={28} />

                            </motion.button>

                        </Link>

                    </div>

                </motion.div>

            </div>

        </div>
    );
}