import Layout from "../components/Layout";

import EnterpriseStatsGrid from "../components/EnterpriseStatsGrid";

import CameraGrid from "../components/CameraGrid";

import RealtimeActivityFeed from "../components/RealtimeActivityFeed";

import RealtimeCharts from "../components/RealtimeCharts";

import Heatmap from "../components/Heatmap";

import { motion } from "framer-motion";

import {

    Car,
    ShieldCheck,
    Activity,
    Radar,
    Wifi,
    Brain,
    AlertTriangle,
    Gauge,
    Cpu,
    Globe

} from "lucide-react";


export default function Vehicles() {

    // =====================================================
    // VEHICLE STATS
    // =====================================================

    const vehicleStats = [

        {
            title: "Connected Vehicles",
            value: "12.4K",

            icon: <Car />,

            color: "text-cyan-400",

            bg: "bg-cyan-500/10"
        },

        {
            title: "Realtime Tracking",
            value: "ACTIVE",

            icon: <Radar />,

            color: "text-red-400",

            bg: "bg-red-500/10"
        },

        {
            title: "Infrastructure",
            value: "ONLINE",

            icon: <Wifi />,

            color: "text-green-400",

            bg: "bg-green-500/10"
        },

        {
            title: "AI Monitoring",
            value: "98.2%",

            icon: <Brain />,

            color: "text-yellow-400",

            bg: "bg-yellow-500/10"
        }

    ];


    // =====================================================
    // SYSTEM GRID
    // =====================================================

    const systemGrid = [

        {
            title: "Vehicle Security",
            value: "SECURE",

            icon: <ShieldCheck />,

            color: "text-green-400",

            bg: "bg-green-500/10"
        },

        {
            title: "Traffic Alerts",
            value: "12",

            icon: <AlertTriangle />,

            color: "text-orange-400",

            bg: "bg-orange-500/10"
        },

        {
            title: "Realtime Activity",
            value: "24/7",

            icon: <Activity />,

            color: "text-pink-400",

            bg: "bg-pink-500/10"
        },

        {
            title: "Speed Analytics",
            value: "72%",

            icon: <Gauge />,

            color: "text-blue-400",

            bg: "bg-blue-500/10"
        },

        {
            title: "AI Processing",
            value: "RUNNING",

            icon: <Cpu />,

            color: "text-purple-400",

            bg: "bg-purple-500/10"
        },

        {
            title: "Global Coverage",
            value: "CITY-WIDE",

            icon: <Globe />,

            color: "text-red-400",

            bg: "bg-red-500/10"
        }

    ];


    return (

        <Layout>

            <div className="
                space-y-10
            ">

                {/* =====================================
                    HERO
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
                        from-zinc-900
                        via-black
                        to-red-900
                        p-10
                    "
                >

                    <div className="
                        absolute
                        top-0
                        right-0
                        w-[300px]
                        h-[300px]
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
                                Vehicle
                                Intelligence

                            </h1>

                            <p className="
                                text-zinc-300
                                text-2xl
                                leading-relaxed
                            ">

                                AI-powered vehicle monitoring,
                                realtime tracking and enterprise
                                transportation analytics infrastructure.

                            </p>

                        </div>


                        {/* RIGHT */}

                        <div className="
                            grid
                            grid-cols-2
                            gap-5
                        ">

                            {
                                vehicleStats.map((item, index) => (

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
                    SYSTEM GRID
                ====================================== */}

                <div className="
                    grid
                    md:grid-cols-2
                    xl:grid-cols-3
                    gap-6
                ">

                    {
                        systemGrid.map((item, index) => (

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
                                    w-[180px]
                                    h-[180px]
                                    rounded-full
                                    blur-3xl

                                    ${item.bg}
                                `} />

                                <div className="
                                    relative
                                    z-10
                                ">

                                    <div className={`
                                        w-20
                                        h-20
                                        rounded-[2rem]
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
                                        text-5xl
                                        font-black
                                        text-white
                                        mb-3
                                    ">

                                        {item.value}

                                    </h1>

                                    <p className="
                                        text-zinc-400
                                        text-lg
                                    ">

                                        {item.title}

                                    </p>

                                </div>

                            </motion.div>
                        ))
                    }

                </div>


                {/* COMPONENTS */}

                <EnterpriseStatsGrid />

                <RealtimeCharts />

                <Heatmap />

                <CameraGrid />

                <RealtimeActivityFeed />

            </div>

        </Layout>
    );
}