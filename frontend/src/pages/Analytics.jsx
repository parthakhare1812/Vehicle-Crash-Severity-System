import Layout from "../components/Layout";

import EnterpriseStatsGrid from "../components/EnterpriseStatsGrid";

import AIAnalyticsCard from "../components/AIAnalyticsCard";

import RealtimeCharts from "../components/RealtimeCharts";

import RealtimeActivityFeed from "../components/RealtimeActivityFeed";

import Heatmap from "../components/Heatmap";

import CameraGrid from "../components/CameraGrid";

import EmergencyBroadcastPanel from "../components/EmergencyBroadcastPanel";

import { motion } from "framer-motion";

import {

    Brain,
    Activity,
    ShieldCheck,
    TrendingUp,
    Radar,
    Wifi,
    BarChart3,
    Database,
    Cpu,
    Siren,
    Globe,
    AlertTriangle,
    Car,
    Shield,
    Eye,
    BellRing

} from "lucide-react";


export default function Analytics() {

    // =====================================================
    // METRICS
    // =====================================================

    const analyticsMetrics = [

        {
            title: "AI Prediction Accuracy",
            value: "98.2%",
            description:
                "Realtime crash prediction engine",

            icon: <Brain />,

            color: "text-cyan-400",

            bg: "bg-cyan-500/10"
        },

        {
            title: "Realtime Monitoring",
            value: "24/7",

            description:
                "Continuous infrastructure analytics",

            icon: <Activity />,

            color: "text-red-400",

            bg: "bg-red-500/10"
        },

        {
            title: "Infrastructure Security",
            value: "SECURE",

            description:
                "Enterprise threat protection",

            icon: <ShieldCheck />,

            color: "text-green-400",

            bg: "bg-green-500/10"
        },

        {
            title: "Analytics Growth",
            value: "+42%",

            description:
                "AI optimization increase",

            icon: <TrendingUp />,

            color: "text-yellow-400",

            bg: "bg-yellow-500/10"
        }

    ];


    // =====================================================
    // ENTERPRISE STATS
    // =====================================================

    const enterpriseStats = [

        {
            title: "Realtime Threats",
            value: "12",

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
            title: "Analytics Engines",
            value: "48",

            icon: <BarChart3 />,

            color: "text-cyan-400",

            bg: "bg-cyan-500/10"
        },

        {
            title: "Database Nodes",
            value: "12",

            icon: <Database />,

            color: "text-blue-400",

            bg: "bg-blue-500/10"
        },

        {
            title: "AI Processing",
            value: "72%",

            icon: <Cpu />,

            color: "text-orange-400",

            bg: "bg-orange-500/10"
        },

        {
            title: "Emergency Layer",
            value: "ACTIVE",

            icon: <Siren />,

            color: "text-pink-400",

            bg: "bg-pink-500/10"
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
                        from-cyan-500
                        via-blue-600
                        to-indigo-700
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

                                Enterprise
                                Analytics
                                Intelligence

                            </h1>

                            <p className="
                                text-white/80
                                text-2xl
                                leading-relaxed
                                max-w-3xl
                            ">

                                Advanced AI-powered analytics,
                                realtime infrastructure intelligence,
                                predictive monitoring and enterprise
                                visualization systems.

                            </p>

                        </div>


                        {/* RIGHT */}

                        <div className="
                            grid
                            grid-cols-2
                            gap-5
                        ">

                            {
                                analyticsMetrics.map((item, index) => (

                                    <motion.div

                                        key={index}

                                        whileHover={{
                                            y: -5
                                        }}

                                        className="
                                            p-6
                                            rounded-[2rem]
                                            bg-black/20
                                            border
                                            border-white/10
                                        "
                                    >

                                        <div className="
                                            w-18
                                            h-18
                                            rounded-[1.5rem]
                                            bg-white/10
                                            flex
                                            items-center
                                            justify-center
                                            mb-5
                                        ">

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
                                            text-white/80
                                            text-lg
                                            mb-2
                                        ">

                                            {item.title}

                                        </p>

                                        <p className="
                                            text-white/60
                                            text-sm
                                        ">

                                            {item.description}

                                        </p>

                                    </motion.div>
                                ))
                            }

                        </div>

                    </div>

                </motion.div>


                {/* =====================================
                    ENTERPRISE GRID
                ====================================== */}

                <div className="
                    grid
                    md:grid-cols-2
                    xl:grid-cols-3
                    gap-6
                ">

                    {
                        enterpriseStats.map((item, index) => (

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


                {/* =====================================
                    ANALYTICS COMPONENTS
                ====================================== */}

                <EnterpriseStatsGrid />

                <AIAnalyticsCard />

                <RealtimeCharts />

                <Heatmap />

                <CameraGrid />

                <RealtimeActivityFeed />

                <EmergencyBroadcastPanel />


                {/* =====================================
                    FOOTER SECTION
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

                                Realtime Enterprise
                                Intelligence
                                Infrastructure

                            </h1>

                            <p className="
                                text-white/80
                                text-xl
                                leading-relaxed
                                max-w-3xl
                            ">

                                Unified enterprise ecosystem for
                                smart city infrastructure analytics,
                                AI threat intelligence and realtime
                                monitoring systems.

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
                                        icon: <AlertTriangle />,
                                        title: "Threat Status",
                                        value: "LOW"
                                    },

                                    {
                                        icon: <Car />,
                                        title: "Vehicles",
                                        value: "12.4K"
                                    },

                                    {
                                        icon: <Shield />,
                                        title: "Security",
                                        value: "PROTECTED"
                                    },

                                    {
                                        icon: <Eye />,
                                        title: "Surveillance",
                                        value: "48 NODES"
                                    },

                                    {
                                        icon: <BellRing />,
                                        title: "Alerts",
                                        value: "ACTIVE"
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
                                            text-3xl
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

        </Layout>
    );
}