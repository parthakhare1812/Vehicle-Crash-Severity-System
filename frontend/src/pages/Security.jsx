import Layout from "../components/Layout";

import CameraGrid from "../components/CameraGrid";

import RealtimeActivityFeed from "../components/RealtimeActivityFeed";

import RealtimeCharts from "../components/RealtimeCharts";

import Heatmap from "../components/Heatmap";

import { motion } from "framer-motion";

import {

    ShieldCheck,
    Radar,
    Lock,
    Eye,
    Wifi,
    Brain,
    BellRing,
    Globe,
    Cpu,
    Activity,
    Siren,
    Shield,
    Server,
    Database,
    ScanFace,
    Fingerprint,
    MonitorSmartphone

} from "lucide-react";


export default function Security() {

    // =====================================================
    // SECURITY STATS
    // =====================================================

    const securityStats = [

        {
            title: "Threat Detection",
            value: "ACTIVE",

            icon: <Radar />,

            color: "text-red-400",

            bg: "bg-red-500/10"
        },

        {
            title: "Infrastructure Security",
            value: "SECURE",

            icon: <ShieldCheck />,

            color: "text-green-400",

            bg: "bg-green-500/10"
        },

        {
            title: "AI Surveillance",
            value: "98.2%",

            icon: <Brain />,

            color: "text-cyan-400",

            bg: "bg-cyan-500/10"
        },

        {
            title: "Realtime Monitoring",
            value: "24/7",

            icon: <Activity />,

            color: "text-yellow-400",

            bg: "bg-yellow-500/10"
        }

    ];


    // =====================================================
    // ENTERPRISE SECURITY GRID
    // =====================================================

    const securityGrid = [

        {
            title: "Encryption Layer",
            value: "AES-256",

            icon: <Lock />,

            color: "text-purple-400",

            bg: "bg-purple-500/10"
        },

        {
            title: "Surveillance Nodes",
            value: "48",

            icon: <Eye />,

            color: "text-pink-400",

            bg: "bg-pink-500/10"
        },

        {
            title: "Infrastructure",
            value: "ONLINE",

            icon: <Wifi />,

            color: "text-green-400",

            bg: "bg-green-500/10"
        },

        {
            title: "Threat Alerts",
            value: "12",

            icon: <BellRing />,

            color: "text-red-400",

            bg: "bg-red-500/10"
        },

        {
            title: "Coverage",
            value: "CITY-WIDE",

            icon: <Globe />,

            color: "text-cyan-400",

            bg: "bg-cyan-500/10"
        },

        {
            title: "AI Processing",
            value: "RUNNING",

            icon: <Cpu />,

            color: "text-yellow-400",

            bg: "bg-yellow-500/10"
        },

        {
            title: "Emergency Layer",
            value: "READY",

            icon: <Siren />,

            color: "text-orange-400",

            bg: "bg-orange-500/10"
        },

        {
            title: "Firewall",
            value: "ACTIVE",

            icon: <Shield />,

            color: "text-blue-400",

            bg: "bg-blue-500/10"
        },

        {
            title: "Servers",
            value: "12",

            icon: <Server />,

            color: "text-indigo-400",

            bg: "bg-indigo-500/10"
        },

        {
            title: "Database Cluster",
            value: "HEALTHY",

            icon: <Database />,

            color: "text-emerald-400",

            bg: "bg-emerald-500/10"
        },

        {
            title: "Face Recognition",
            value: "ACTIVE",

            icon: <ScanFace />,

            color: "text-rose-400",

            bg: "bg-rose-500/10"
        },

        {
            title: "Biometric Layer",
            value: "SECURE",

            icon: <Fingerprint />,

            color: "text-lime-400",

            bg: "bg-lime-500/10"
        }

    ];


    return (

        <Layout>

            <div className="
                space-y-10
            ">

                {/* =====================================
                    HERO SECTION
                ====================================== */}

                <motion.div

                    initial={{
                        opacity: 0,
                        y: 20
                    }}

                    animate={{
                        opacity: 1,
                        y: 0
                    }}

                    className="
                        relative
                        overflow-hidden
                        rounded-[3rem]
                        bg-gradient-to-r
                        from-black
                        via-zinc-900
                        to-red-900
                        p-10
                    "
                >

                    {/* GLOW */}

                    <div className="
                        absolute
                        top-0
                        right-0
                        w-[320px]
                        h-[320px]
                        rounded-full
                        bg-red-500/10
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
                                text-7xl
                                font-black
                                text-white
                                leading-tight
                                mb-6
                            ">

                                Enterprise
                                Security
                                Infrastructure

                            </h1>

                            <p className="
                                text-zinc-300
                                text-2xl
                                leading-relaxed
                                max-w-4xl
                            ">

                                AI-powered cybersecurity,
                                realtime surveillance and
                                enterprise infrastructure
                                protection systems.

                            </p>

                        </div>


                        {/* RIGHT */}

                        <div className="
                            grid
                            grid-cols-2
                            gap-5
                        ">

                            {
                                securityStats.map((item, index) => (

                                    <motion.div

                                        key={index}

                                        whileHover={{
                                            y: -5
                                        }}

                                        className="
                                            p-6
                                            rounded-[2rem]
                                            bg-white/5
                                            border
                                            border-white/10
                                        "
                                    >

                                        <div className={`
                                            w-18
                                            h-18
                                            rounded-[1.5rem]
                                            flex
                                            items-center
                                            justify-center
                                            mb-5

                                            ${item.bg}
                                            ${item.color}
                                        `}>

                                            {item.icon}

                                        </div>

                                        <h1 className="
                                            text-4xl
                                            font-black
                                            text-white
                                            mb-2
                                        ">

                                            {item.value}

                                        </h1>

                                        <p className="
                                            text-zinc-400
                                        ">

                                            {item.title}

                                        </p>

                                    </motion.div>
                                ))
                            }

                        </div>

                    </div>

                </motion.div>


                {/* =====================================
                    SECURITY GRID
                ====================================== */}

                <div className="
                    grid
                    md:grid-cols-2
                    xl:grid-cols-4
                    gap-6
                ">

                    {
                        securityGrid.map((item, index) => (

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
                                    delay: index * 0.03
                                }}

                                whileHover={{
                                    y: -5
                                }}

                                className="
                                    relative
                                    overflow-hidden
                                    rounded-[2rem]
                                    bg-zinc-950
                                    border
                                    border-zinc-800
                                    p-7
                                "
                            >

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
                                ">

                                    <div className={`
                                        w-18
                                        h-18
                                        rounded-[1.5rem]
                                        flex
                                        items-center
                                        justify-center
                                        mb-5

                                        ${item.bg}
                                        ${item.color}
                                    `}>

                                        {item.icon}

                                    </div>

                                    <h1 className="
                                        text-3xl
                                        font-black
                                        text-white
                                        mb-2
                                    ">

                                        {item.value}

                                    </h1>

                                    <p className="
                                        text-zinc-400
                                    ">

                                        {item.title}

                                    </p>

                                </div>

                            </motion.div>
                        ))
                    }

                </div>


                {/* =====================================
                    ENTERPRISE COMPONENTS
                ====================================== */}

                <RealtimeCharts />

                <Heatmap />

                <CameraGrid />

                <RealtimeActivityFeed />


                {/* =====================================
                    FOOTER
                ====================================== */}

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
                        p-10
                    "
                >

                    <div className="
                        absolute
                        top-0
                        right-0
                        w-[280px]
                        h-[280px]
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

                        <div>

                            <h1 className="
                                text-6xl
                                font-black
                                text-white
                                leading-tight
                                mb-6
                            ">

                                Enterprise
                                Threat Intelligence
                                System

                            </h1>

                            <p className="
                                text-white/80
                                text-xl
                                leading-relaxed
                                max-w-3xl
                            ">

                                Unified AI-powered protection
                                infrastructure for smart city
                                surveillance, analytics and
                                realtime defense systems.

                            </p>

                        </div>


                        <div className="
                            flex
                            items-center
                            justify-center
                        ">

                            <div className="
                                w-72
                                h-72
                                rounded-full
                                border
                                border-white/10
                                flex
                                items-center
                                justify-center
                                relative
                            ">

                                <div className="
                                    absolute
                                    inset-8
                                    rounded-full
                                    border
                                    border-white/10
                                " />

                                <div className="
                                    absolute
                                    inset-16
                                    rounded-full
                                    border
                                    border-white/10
                                " />

                                <div className="
                                    w-28
                                    h-28
                                    rounded-[2rem]
                                    bg-white/10
                                    flex
                                    items-center
                                    justify-center
                                    text-white
                                ">

                                    <MonitorSmartphone
                                        size={52}
                                    />

                                </div>

                            </div>

                        </div>

                    </div>

                </motion.div>

            </div>

        </Layout>
    );
}