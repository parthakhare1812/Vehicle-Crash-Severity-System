import { motion } from "framer-motion";

import Layout from "../components/Layout";

import EnterpriseStatsGrid from "../components/EnterpriseStatsGrid";

import AIAnalyticsCard from "../components/AIAnalyticsCard";

import RealtimeCharts from "../components/RealtimeCharts";

import CameraGrid from "../components/CameraGrid";

import Heatmap from "../components/Heatmap";

import RealtimeActivityFeed from "../components/RealtimeActivityFeed";

import EmergencyBroadcastPanel from "../components/EmergencyBroadcastPanel";

import {

    ShieldCheck,
    Activity,
    Brain,
    Wifi,
    Radar,
    Globe,
    BellRing,
    Cpu

} from "lucide-react";


export default function Dashboard() {

    const stats = [

        {
            title: "AI Accuracy",
            value: "98.2%",
            icon: <Brain />
        },

        {
            title: "Infrastructure",
            value: "ONLINE",
            icon: <Wifi />
        },

        {
            title: "Threat Engine",
            value: "ACTIVE",
            icon: <Radar />
        },

        {
            title: "Realtime",
            value: "24/7",
            icon: <Activity />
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
                                text-7xl
                                font-black
                                text-white
                                leading-tight
                                mb-6
                            ">

                                Enterprise
                                AI Monitoring
                                Dashboard

                            </h1>

                            <p className="
                                text-white/80
                                text-2xl
                                leading-relaxed
                            ">

                                Smart city infrastructure,
                                realtime analytics and
                                AI-powered monitoring systems.

                            </p>

                        </div>


                        {/* RIGHT */}

                        <div className="
                            grid
                            grid-cols-2
                            gap-5
                        ">

                            {
                                stats.map((item, index) => (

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


                {/* COMPONENTS */}

                <EnterpriseStatsGrid />

                <AIAnalyticsCard />

                <RealtimeCharts />

                <Heatmap />

                <CameraGrid />

                <RealtimeActivityFeed />

                <EmergencyBroadcastPanel />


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
                        from-zinc-900
                        to-black
                        border
                        border-zinc-800
                        p-10
                    "
                >

                    <div className="
                        grid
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
                                    icon: <Globe />,
                                    title: "Coverage",
                                    value: "CITY-WIDE"
                                },

                                {
                                    icon: <BellRing />,
                                    title: "Alerts",
                                    value: "ACTIVE"
                                },

                                {
                                    icon: <Cpu />,
                                    title: "AI Core",
                                    value: "RUNNING"
                                }

                            ].map((item, index) => (

                                <div

                                    key={index}

                                    className="
                                        p-6
                                        rounded-[2rem]
                                        bg-white/5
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

                </motion.div>

            </div>

        </Layout>
    );
}