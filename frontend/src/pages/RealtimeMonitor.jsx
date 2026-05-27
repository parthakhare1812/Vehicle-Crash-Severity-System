import Layout from "../components/Layout";

import RealtimeCharts from "../components/RealtimeCharts";

import RealtimeActivityFeed from "../components/RealtimeActivityFeed";

import CameraGrid from "../components/CameraGrid";

import Heatmap from "../components/Heatmap";

import { motion } from "framer-motion";

import {

    Activity,
    Radar,
    Wifi,
    Brain,
    ShieldCheck,
    AlertTriangle,
    BellRing,
    Globe

} from "lucide-react";


export default function RealtimeMonitor() {

    const realtimeStats = [

        {
            title: "Realtime Infrastructure",
            value: "ONLINE",

            icon: <Wifi />,

            color: "text-green-400",

            bg: "bg-green-500/10"
        },

        {
            title: "Threat Detection",
            value: "ACTIVE",

            icon: <Radar />,

            color: "text-red-400",

            bg: "bg-red-500/10"
        },

        {
            title: "AI Monitoring",
            value: "98.2%",

            icon: <Brain />,

            color: "text-cyan-400",

            bg: "bg-cyan-500/10"
        },

        {
            title: "Realtime Analytics",
            value: "24/7",

            icon: <Activity />,

            color: "text-yellow-400",

            bg: "bg-yellow-500/10"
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

                                Realtime
                                Monitoring
                                Center

                            </h1>

                            <p className="
                                text-zinc-300
                                text-2xl
                                leading-relaxed
                                max-w-4xl
                            ">

                                AI-powered realtime infrastructure,
                                surveillance monitoring and enterprise
                                intelligence systems.

                            </p>

                        </div>


                        {/* RIGHT */}

                        <div className="
                            grid
                            grid-cols-2
                            gap-5
                        ">

                            {
                                realtimeStats.map((item, index) => (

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


                {/* COMPONENTS */}

                <RealtimeCharts />

                <Heatmap />

                <CameraGrid />

                <RealtimeActivityFeed />


                {/* FOOTER */}

                <div className="
                    grid
                    md:grid-cols-2
                    xl:grid-cols-4
                    gap-6
                ">

                    {
                        [

                            {
                                icon: <ShieldCheck />,
                                title: "Security",
                                value: "PROTECTED"
                            },

                            {
                                icon: <BellRing />,
                                title: "Alerts",
                                value: "ACTIVE"
                            },

                            {
                                icon: <Globe />,
                                title: "Coverage",
                                value: "CITY-WIDE"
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
                                    p-6
                                    rounded-[2rem]
                                    bg-zinc-950
                                    border
                                    border-zinc-800
                                "
                            >

                                <div className="
                                    w-16
                                    h-16
                                    rounded-2xl
                                    bg-red-500/10
                                    text-red-400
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
                                    text-zinc-500
                                ">

                                    {item.title}

                                </p>

                            </div>
                        ))
                    }

                </div>

            </div>

        </Layout>
    );
}