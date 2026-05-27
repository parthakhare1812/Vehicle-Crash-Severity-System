import { motion } from "framer-motion";

import {

    Brain,
    ShieldCheck,
    Activity,
    Car,
    Radar,
    Wifi,
    Database,
    Cpu,
    Globe,
    Siren,
    Camera,
    Lock

} from "lucide-react";


export default function EnterpriseStatsGrid() {

    // =====================================================
    // STATS
    // =====================================================

    const stats = [

        {
            title: "AI Accuracy",
            value: "98.2%",
            description:
                "Realtime prediction intelligence",

            icon: <Brain />,

            color: "text-cyan-400",

            bg: "bg-cyan-500/10"
        },

        {
            title: "Infrastructure Security",
            value: "SECURE",
            description:
                "Enterprise firewall operational",

            icon: <ShieldCheck />,

            color: "text-green-400",

            bg: "bg-green-500/10"
        },

        {
            title: "Realtime Monitoring",
            value: "24/7",
            description:
                "Continuous AI surveillance",

            icon: <Activity />,

            color: "text-red-400",

            bg: "bg-red-500/10"
        },

        {
            title: "Connected Vehicles",
            value: "12.4K",
            description:
                "Vehicle intelligence network",

            icon: <Car />,

            color: "text-yellow-400",

            bg: "bg-yellow-500/10"
        },

        {
            title: "Threat Detection",
            value: "99.1%",
            description:
                "AI-powered anomaly detection",

            icon: <Radar />,

            color: "text-pink-400",

            bg: "bg-pink-500/10"
        },

        {
            title: "Infrastructure Status",
            value: "ONLINE",
            description:
                "Realtime infrastructure active",

            icon: <Wifi />,

            color: "text-emerald-400",

            bg: "bg-emerald-500/10"
        },

        {
            title: "Database Cluster",
            value: "CONNECTED",
            description:
                "Distributed enterprise storage",

            icon: <Database />,

            color: "text-blue-400",

            bg: "bg-blue-500/10"
        },

        {
            title: "Processing Engine",
            value: "72%",
            description:
                "Realtime CPU optimization",

            icon: <Cpu />,

            color: "text-orange-400",

            bg: "bg-orange-500/10"
        }

    ];


    return (

        <div className="
            w-full
        ">

            {/* =====================================
                HEADER
            ====================================== */}

            <div className="
                flex
                flex-col
                xl:flex-row
                xl:items-center
                xl:justify-between
                gap-6
                mb-10
            ">

                <div>

                    <h1 className="
                        text-5xl
                        font-black
                        text-white
                        mb-4
                    ">

                        Enterprise Infrastructure Analytics

                    </h1>

                    <p className="
                        text-zinc-500
                        text-xl
                        max-w-4xl
                    ">

                        Realtime AI infrastructure monitoring,
                        analytics and enterprise intelligence systems.

                    </p>

                </div>


                <div className="
                    flex
                    items-center
                    gap-3
                    px-6
                    py-4
                    rounded-[1.5rem]
                    bg-green-500/10
                    border
                    border-green-500/20
                    text-green-400
                    font-bold
                    whitespace-nowrap
                ">

                    <div className="
                        w-3
                        h-3
                        rounded-full
                        bg-green-500
                        animate-pulse
                    " />

                    ENTERPRISE SYSTEMS ACTIVE

                </div>

            </div>


            {/* =====================================
                GRID
            ====================================== */}

            <div className="
                grid
                md:grid-cols-2
                xl:grid-cols-4
                gap-6
            ">

                {
                    stats.map((item, index) => (

                        <motion.div

                            key={index}

                            initial={{
                                opacity: 0,
                                y: 20
                            }}

                            animate={{
                                opacity: 1,
                                y: 0
                            }}

                            transition={{
                                delay: index * 0.05
                            }}

                            whileHover={{
                                y: -6
                            }}

                            className="
                                relative
                                overflow-hidden
                                rounded-[2.5rem]
                                bg-zinc-950
                                border
                                border-zinc-800
                                p-7
                            "
                        >

                            {/* GLOW */}

                            <div className={`
                                absolute
                                top-0
                                right-0
                                w-[180px]
                                h-[180px]
                                rounded-full
                                blur-3xl

                                ${item.bg}
                            `} />


                            {/* CONTENT */}

                            <div className="
                                relative
                                z-10
                            ">

                                {/* ICON */}

                                <div className={`
                                    w-20
                                    h-20
                                    rounded-[2rem]
                                    flex
                                    items-center
                                    justify-center
                                    mb-8

                                    ${item.bg}
                                    ${item.color}
                                `}>

                                    {item.icon}

                                </div>


                                {/* VALUE */}

                                <h1 className="
                                    text-5xl
                                    font-black
                                    text-white
                                    mb-4
                                ">

                                    {item.value}

                                </h1>


                                {/* TITLE */}

                                <h2 className="
                                    text-2xl
                                    font-black
                                    text-white
                                    mb-3
                                ">

                                    {item.title}

                                </h2>


                                {/* DESC */}

                                <p className="
                                    text-zinc-500
                                    leading-relaxed
                                ">

                                    {item.description}

                                </p>


                                {/* STATUS */}

                                <div className="
                                    mt-6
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

                                    <span className="
                                        text-green-400
                                        text-sm
                                        font-bold
                                    ">

                                        Realtime Operational

                                    </span>

                                </div>

                            </div>

                        </motion.div>
                    ))
                }

            </div>


            {/* =====================================
                FOOTER PANEL
            ====================================== */}

            <motion.div

                whileHover={{
                    scale: 1.01
                }}

                className="
                    mt-10
                    relative
                    overflow-hidden
                    rounded-[2.5rem]
                    bg-gradient-to-r
                    from-red-500
                    via-red-600
                    to-red-800
                    p-10
                "
            >

                {/* GLOW */}

                <div className="
                    absolute
                    top-0
                    right-0
                    w-[300px]
                    h-[300px]
                    rounded-full
                    bg-white/10
                    blur-3xl
                " />


                <div className="
                    relative
                    z-10
                    grid
                    xl:grid-cols-2
                    gap-10
                    items-center
                ">

                    {/* LEFT */}

                    <div>

                        <h1 className="
                            text-6xl
                            font-black
                            text-white
                            leading-tight
                            mb-6
                        ">

                            Smart City
                            Enterprise AI
                            Infrastructure

                        </h1>

                        <p className="
                            text-white/80
                            text-xl
                            leading-relaxed
                            max-w-3xl
                        ">

                            Integrated AI ecosystem for realtime
                            monitoring, predictive analytics,
                            emergency infrastructure and intelligent
                            transportation systems.

                        </p>

                    </div>


                    {/* RIGHT */}

                    <div className="
                        grid
                        grid-cols-2
                        gap-5
                    ">

                        {
                            [

                                {
                                    icon: <Globe />,
                                    title: "Coverage",
                                    value: "CITY-WIDE"
                                },

                                {
                                    icon: <Siren />,
                                    title: "Emergency",
                                    value: "ACTIVE"
                                },

                                {
                                    icon: <Camera />,
                                    title: "Surveillance",
                                    value: "48 NODES"
                                },

                                {
                                    icon: <Lock />,
                                    title: "Security",
                                    value: "PROTECTED"
                                }

                            ].map((item, index) => (

                                <div

                                    key={index}

                                    className="
                                        p-5
                                        rounded-[2rem]
                                        bg-black/20
                                        border
                                        border-white/10
                                    "
                                >

                                    <div className="
                                        w-16
                                        h-16
                                        rounded-2xl
                                        bg-white/10
                                        flex
                                        items-center
                                        justify-center
                                        mb-5
                                    ">

                                        {item.icon}

                                    </div>

                                    <h1 className="
                                        text-2xl
                                        font-black
                                        text-white
                                        mb-2
                                    ">

                                        {item.value}

                                    </h1>

                                    <p className="
                                        text-white/70
                                    ">

                                        {item.title}

                                    </p>

                                </div>
                            ))
                        }

                    </div>

                </div>

            </motion.div>

        </div>
    );
}