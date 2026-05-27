import { motion } from "framer-motion";

import {

    Cpu,
    Database,
    Wifi,
    ShieldCheck,
    Brain,
    Activity,
    Server,
    HardDrive,
    GaugeCircle,
    CheckCircle2,
    AlertTriangle,
    Radio,
    Cloud,
    Lock

} from "lucide-react";


export default function SystemStatusPanel() {

    // =====================================================
    // SYSTEMS
    // =====================================================

    const systems = [

        {
            title: "AI Infrastructure",
            status: "ONLINE",
            usage: "98.2%",
            icon: <Brain />,
            color: "text-cyan-400",
            bg: "bg-cyan-500/10"
        },

        {
            title: "Realtime Engine",
            status: "ACTIVE",
            usage: "99.1%",
            icon: <Radio />,
            color: "text-red-500",
            bg: "bg-red-500/10"
        },

        {
            title: "Database Cluster",
            status: "CONNECTED",
            usage: "94.6%",
            icon: <Database />,
            color: "text-green-400",
            bg: "bg-green-500/10"
        },

        {
            title: "Security Layer",
            status: "SECURE",
            usage: "100%",
            icon: <ShieldCheck />,
            color: "text-yellow-400",
            bg: "bg-yellow-500/10"
        }

    ];


    // =====================================================
    // INFRASTRUCTURE
    // =====================================================

    const infrastructure = [

        {
            title: "CPU Usage",
            value: "72%",
            icon: <Cpu />,
            color: "text-red-400",
            bg: "bg-red-500/10"
        },

        {
            title: "Memory Usage",
            value: "64%",
            icon: <HardDrive />,
            color: "text-cyan-400",
            bg: "bg-cyan-500/10"
        },

        {
            title: "Network Health",
            value: "99.9%",
            icon: <Wifi />,
            color: "text-green-400",
            bg: "bg-green-500/10"
        },

        {
            title: "Cloud Sync",
            value: "ACTIVE",
            icon: <Cloud />,
            color: "text-purple-400",
            bg: "bg-purple-500/10"
        }

    ];


    return (

        <div className="
            rounded-[2.5rem]
            bg-zinc-950
            border
            border-zinc-800
            p-8
        ">

            {/* =====================================
                HEADER
            ====================================== */}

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
                        text-white
                        mb-3
                    ">

                        Enterprise System Status

                    </h1>

                    <p className="
                        text-zinc-500
                    ">

                        Realtime infrastructure and AI monitoring systems

                    </p>

                </div>


                <div className="
                    flex
                    items-center
                    gap-3
                    px-5
                    py-3
                    rounded-2xl
                    bg-green-500/10
                    text-green-400
                    font-bold
                ">

                    <div className="
                        w-3
                        h-3
                        rounded-full
                        bg-green-500
                        animate-pulse
                    " />

                    ALL SYSTEMS OPERATIONAL

                </div>

            </div>


            {/* =====================================
                MAIN GRID
            ====================================== */}

            <div className="
                grid
                xl:grid-cols-2
                gap-8
            ">

                {/* =================================
                    SYSTEM STATUS
                ================================== */}

                <div>

                    <h1 className="
                        text-2xl
                        font-black
                        text-white
                        mb-6
                    ">

                        Core Infrastructure

                    </h1>

                    <div className="
                        space-y-5
                    ">

                        {
                            systems.map((item, index) => (

                                <motion.div

                                    key={index}

                                    whileHover={{
                                        scale: 1.01
                                    }}

                                    className="
                                        relative
                                        overflow-hidden
                                        rounded-[2rem]
                                        border
                                        border-zinc-800
                                        bg-black/30
                                        p-6
                                    "
                                >

                                    {/* GLOW */}

                                    <div className={`
                                        absolute
                                        top-0
                                        right-0
                                        w-[160px]
                                        h-[160px]
                                        rounded-full
                                        blur-3xl

                                        ${item.bg}
                                    `} />


                                    <div className="
                                        relative
                                        z-10
                                        flex
                                        items-center
                                        justify-between
                                        gap-5
                                    ">

                                        {/* LEFT */}

                                        <div className="
                                            flex
                                            items-center
                                            gap-5
                                        ">

                                            <div className={`
                                                w-20
                                                h-20
                                                rounded-[2rem]
                                                flex
                                                items-center
                                                justify-center

                                                ${item.bg}
                                                ${item.color}
                                            `}>

                                                {item.icon}

                                            </div>

                                            <div>

                                                <h1 className="
                                                    text-2xl
                                                    font-black
                                                    text-white
                                                    mb-2
                                                ">

                                                    {item.title}

                                                </h1>

                                                <p className="
                                                    text-zinc-500
                                                ">

                                                    Usage:
                                                    {" "}
                                                    {item.usage}

                                                </p>

                                            </div>

                                        </div>


                                        {/* RIGHT */}

                                        <div className="
                                            flex
                                            flex-col
                                            items-end
                                            gap-3
                                        ">

                                            <div className={`
                                                px-5
                                                py-3
                                                rounded-2xl
                                                font-bold

                                                ${item.bg}
                                                ${item.color}
                                            `}>

                                                {item.status}

                                            </div>

                                            <div className="
                                                flex
                                                items-center
                                                gap-2
                                                text-zinc-500
                                                text-sm
                                            ">

                                                <CheckCircle2
                                                    size={15}
                                                />

                                                Operational

                                            </div>

                                        </div>

                                    </div>

                                </motion.div>
                            ))
                        }

                    </div>

                </div>


                {/* =================================
                    PERFORMANCE
                ================================== */}

                <div>

                    <h1 className="
                        text-2xl
                        font-black
                        text-white
                        mb-6
                    ">

                        Infrastructure Performance

                    </h1>

                    <div className="
                        grid
                        grid-cols-2
                        gap-5
                    ">

                        {
                            infrastructure.map((item, index) => (

                                <motion.div

                                    key={index}

                                    whileHover={{
                                        y: -5
                                    }}

                                    className="
                                        p-6
                                        rounded-[2rem]
                                        bg-black/30
                                        border
                                        border-zinc-800
                                    "
                                >

                                    <div className={`
                                        w-16
                                        h-16
                                        rounded-2xl
                                        flex
                                        items-center
                                        justify-center
                                        mb-6

                                        ${item.bg}
                                        ${item.color}
                                    `}>

                                        {item.icon}

                                    </div>

                                    <h1 className="
                                        text-4xl
                                        font-black
                                        text-white
                                        mb-3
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


                    {/* =================================
                        STATUS SUMMARY
                    ================================== */}

                    <motion.div

                        whileHover={{
                            scale: 1.01
                        }}

                        className="
                            mt-6
                            relative
                            overflow-hidden
                            rounded-[2rem]
                            bg-gradient-to-r
                            from-red-500
                            via-red-600
                            to-red-800
                            p-8
                        "
                    >

                        {/* GLOW */}

                        <div className="
                            absolute
                            top-0
                            right-0
                            w-[250px]
                            h-[250px]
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
                                justify-between
                                mb-8
                            ">

                                <div>

                                    <h1 className="
                                        text-4xl
                                        font-black
                                        text-white
                                        mb-3
                                    ">

                                        Enterprise Status

                                    </h1>

                                    <p className="
                                        text-white/80
                                    ">

                                        AI infrastructure fully operational

                                    </p>

                                </div>

                                <div className="
                                    w-24
                                    h-24
                                    rounded-[2rem]
                                    bg-white/20
                                    flex
                                    items-center
                                    justify-center
                                ">

                                    <GaugeCircle
                                        size={44}
                                    />

                                </div>

                            </div>


                            {/* MINI GRID */}

                            <div className="
                                grid
                                grid-cols-2
                                gap-5
                            ">

                                {
                                    [

                                        {
                                            icon: <Server />,
                                            title: "Servers",
                                            value: "24"
                                        },

                                        {
                                            icon: <Lock />,
                                            title: "Security",
                                            value: "SECURE"
                                        },

                                        {
                                            icon: <Activity />,
                                            title: "Monitoring",
                                            value: "LIVE"
                                        },

                                        {
                                            icon: <AlertTriangle />,
                                            title: "Threats",
                                            value: "LOW"
                                        }

                                    ].map((item, index) => (

                                        <div

                                            key={index}

                                            className="
                                                p-5
                                                rounded-2xl
                                                bg-black/20
                                                flex
                                                items-center
                                                gap-4
                                            "
                                        >

                                            <div className="
                                                w-14
                                                h-14
                                                rounded-2xl
                                                bg-white/10
                                                flex
                                                items-center
                                                justify-center
                                            ">

                                                {item.icon}

                                            </div>

                                            <div>

                                                <h1 className="
                                                    text-white
                                                    font-bold
                                                    mb-1
                                                ">

                                                    {item.value}

                                                </h1>

                                                <p className="
                                                    text-white/70
                                                    text-sm
                                                ">

                                                    {item.title}

                                                </p>

                                            </div>

                                        </div>
                                    ))
                                }

                            </div>

                        </div>

                    </motion.div>

                </div>

            </div>

        </div>
    );
}