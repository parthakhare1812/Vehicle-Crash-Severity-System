import Layout from "../components/Layout";

import RealtimeActivityFeed from "../components/RealtimeActivityFeed";

import CameraGrid from "../components/CameraGrid";

import Heatmap from "../components/Heatmap";

import { motion } from "framer-motion";

import {

    Siren,
    ShieldAlert,
    BellRing,
    Wifi,
    Globe,
    Ambulance,
    ShieldCheck,
    Brain,
    Phone,
    Radio,
    AlertTriangle,
    Flame,
    HeartPulse,
    Cpu

} from "lucide-react";


export default function Emergency() {

    // =====================================================
    // EMERGENCY STATS
    // =====================================================

    const emergencyStats = [

        {
            title: "Emergency System",
            value: "ACTIVE",

            icon: <Siren />,

            color: "text-red-400",

            bg: "bg-red-500/10"
        },

        {
            title: "AI Response",
            value: "98.2%",

            icon: <Brain />,

            color: "text-cyan-400",

            bg: "bg-cyan-500/10"
        },

        {
            title: "Infrastructure",
            value: "ONLINE",

            icon: <Wifi />,

            color: "text-green-400",

            bg: "bg-green-500/10"
        },

        {
            title: "Realtime Alerts",
            value: "24/7",

            icon: <BellRing />,

            color: "text-yellow-400",

            bg: "bg-yellow-500/10"
        }

    ];


    // =====================================================
    // RESPONSE GRID
    // =====================================================

    const responseGrid = [

        {
            title: "Emergency Units",
            value: "42",

            icon: <Ambulance />,

            color: "text-orange-400",

            bg: "bg-orange-500/10"
        },

        {
            title: "Threat Level",
            value: "LOW",

            icon: <ShieldAlert />,

            color: "text-red-400",

            bg: "bg-red-500/10"
        },

        {
            title: "Security Layer",
            value: "SECURE",

            icon: <ShieldCheck />,

            color: "text-green-400",

            bg: "bg-green-500/10"
        },

        {
            title: "Global Coverage",
            value: "CITY-WIDE",

            icon: <Globe />,

            color: "text-blue-400",

            bg: "bg-blue-500/10"
        },

        {
            title: "Emergency Calls",
            value: "128",

            icon: <Phone />,

            color: "text-pink-400",

            bg: "bg-pink-500/10"
        },

        {
            title: "Radio Network",
            value: "ACTIVE",

            icon: <Radio />,

            color: "text-purple-400",

            bg: "bg-purple-500/10"
        },

        {
            title: "Incident Alerts",
            value: "12",

            icon: <AlertTriangle />,

            color: "text-yellow-400",

            bg: "bg-yellow-500/10"
        },

        {
            title: "Fire Response",
            value: "READY",

            icon: <Flame />,

            color: "text-orange-400",

            bg: "bg-orange-500/10"
        },

        {
            title: "Medical Support",
            value: "AVAILABLE",

            icon: <HeartPulse />,

            color: "text-rose-400",

            bg: "bg-rose-500/10"
        },

        {
            title: "AI Processing",
            value: "RUNNING",

            icon: <Cpu />,

            color: "text-cyan-400",

            bg: "bg-cyan-500/10"
        }

    ];


    return (

        <Layout>

            <div className="
                space-y-10
            ">

                {/* HERO */}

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
                        from-red-600
                        via-red-700
                        to-black
                        p-10
                    "
                >

                    <div className="
                        absolute
                        top-0
                        right-0
                        w-[320px]
                        h-[320px]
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
                                text-7xl
                                font-black
                                text-white
                                leading-tight
                                mb-6
                            ">

                                Emergency
                                Response
                                Infrastructure

                            </h1>

                            <p className="
                                text-white/80
                                text-2xl
                                leading-relaxed
                                max-w-4xl
                            ">

                                AI-powered emergency management,
                                realtime alert systems and
                                enterprise disaster response
                                infrastructure.

                            </p>

                        </div>


                        {/* RIGHT */}

                        <div className="
                            grid
                            grid-cols-2
                            gap-5
                        ">

                            {
                                emergencyStats.map((item, index) => (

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
                                            text-white/70
                                        ">

                                            {item.title}

                                        </p>

                                    </motion.div>
                                ))
                            }

                        </div>

                    </div>

                </motion.div>


                {/* RESPONSE GRID */}

                <div className="
                    grid
                    md:grid-cols-2
                    xl:grid-cols-5
                    gap-6
                ">

                    {
                        responseGrid.map((item, index) => (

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
                                    p-6
                                "
                            >

                                <div className={`
                                    absolute
                                    top-0
                                    right-0
                                    w-[150px]
                                    h-[150px]
                                    rounded-full
                                    blur-3xl

                                    ${item.bg}
                                `} />

                                <div className="
                                    relative
                                    z-10
                                ">

                                    <div className={`
                                        w-16
                                        h-16
                                        rounded-2xl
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
                                        text-2xl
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


                {/* ENTERPRISE COMPONENTS */}

                <Heatmap />

                <CameraGrid />

                <RealtimeActivityFeed />


                {/* FOOTER */}

                <motion.div

                    whileHover={{
                        scale: 1.01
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

                    <div className="
                        absolute
                        top-0
                        right-0
                        w-[280px]
                        h-[280px]
                        rounded-full
                        bg-red-500/10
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
                                text-6xl
                                font-black
                                text-white
                                leading-tight
                                mb-6
                            ">

                                Enterprise
                                Emergency
                                Command Center

                            </h1>

                            <p className="
                                text-zinc-300
                                text-xl
                                leading-relaxed
                                max-w-4xl
                            ">

                                Centralized AI-powered emergency
                                infrastructure for smart city
                                protection and realtime response.

                            </p>

                        </div>


                        <div className="
                            w-72
                            h-72
                            rounded-full
                            border
                            border-red-500/20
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
                                border-red-500/10
                            " />

                            <div className="
                                absolute
                                inset-16
                                rounded-full
                                border
                                border-red-500/10
                            " />

                            <div className="
                                w-28
                                h-28
                                rounded-[2rem]
                                bg-red-500/10
                                text-red-400
                                flex
                                items-center
                                justify-center
                            ">

                                <Siren
                                    size={52}
                                />

                            </div>

                        </div>

                    </div>

                </motion.div>

            </div>

        </Layout>
    );
}