import { motion } from "framer-motion";

import {

    Activity,
    TrendingUp,
    Brain,
    ShieldAlert,
    Wifi,
    BarChart3,
    Radar,
    Siren

} from "lucide-react";

import {

    LineChart,
    Line,
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    BarChart,
    Bar

} from "recharts";


export default function RealtimeCharts() {

    // =====================================================
    // DATA
    // =====================================================

    const realtimeData = [

        { time: "00", ai: 62, traffic: 48, security: 72 },

        { time: "04", ai: 70, traffic: 52, security: 75 },

        { time: "08", ai: 82, traffic: 74, security: 88 },

        { time: "12", ai: 98, traffic: 91, security: 94 },

        { time: "16", ai: 92, traffic: 84, security: 89 },

        { time: "20", ai: 88, traffic: 72, security: 86 }

    ];


    const emergencyData = [

        { day: "Mon", incidents: 12 },

        { day: "Tue", incidents: 18 },

        { day: "Wed", incidents: 8 },

        { day: "Thu", incidents: 22 },

        { day: "Fri", incidents: 15 },

        { day: "Sat", incidents: 10 },

        { day: "Sun", incidents: 6 }

    ];


    const systemData = [

        { name: "AI", value: 98 },

        { name: "Security", value: 94 },

        { name: "Realtime", value: 96 },

        { name: "Emergency", value: 91 }

    ];


    return (

        <div className="
            space-y-8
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
            ">

                <div>

                    <h1 className="
                        text-5xl
                        font-black
                        text-white
                        mb-4
                    ">

                        Realtime Analytics Charts

                    </h1>

                    <p className="
                        text-zinc-500
                        text-xl
                        max-w-4xl
                    ">

                        Enterprise AI infrastructure visualization and realtime analytics.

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
                ">

                    <div className="
                        w-3
                        h-3
                        rounded-full
                        bg-green-500
                        animate-pulse
                    " />

                    LIVE CHART ENGINE

                </div>

            </div>


            {/* =====================================
                GRID
            ====================================== */}

            <div className="
                grid
                xl:grid-cols-2
                gap-8
            ">

                {/* =================================
                    AI PERFORMANCE
                ================================== */}

                <motion.div

                    whileHover={{
                        scale: 1.01
                    }}

                    className="
                        rounded-[2.5rem]
                        bg-zinc-950
                        border
                        border-zinc-800
                        p-8
                    "
                >

                    <div className="
                        flex
                        items-center
                        justify-between
                        mb-8
                    ">

                        <div>

                            <h1 className="
                                text-3xl
                                font-black
                                text-white
                                mb-3
                            ">

                                AI Infrastructure Performance

                            </h1>

                            <p className="
                                text-zinc-500
                            ">

                                Realtime enterprise intelligence metrics

                            </p>

                        </div>


                        <div className="
                            w-18
                            h-18
                            rounded-[1.5rem]
                            bg-cyan-500/10
                            text-cyan-400
                            flex
                            items-center
                            justify-center
                        ">

                            <Brain size={34} />

                        </div>

                    </div>


                    <div className="
                        h-[350px]
                    ">

                        <ResponsiveContainer
                            width="100%"
                            height="100%"
                        >

                            <LineChart
                                data={realtimeData}
                            >

                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    stroke="#27272a"
                                />

                                <XAxis
                                    dataKey="time"
                                    stroke="#71717a"
                                />

                                <YAxis
                                    stroke="#71717a"
                                />

                                <Tooltip />

                                <Line
                                    type="monotone"
                                    dataKey="ai"
                                    stroke="#06b6d4"
                                    strokeWidth={4}
                                />

                                <Line
                                    type="monotone"
                                    dataKey="security"
                                    stroke="#ef4444"
                                    strokeWidth={4}
                                />

                            </LineChart>

                        </ResponsiveContainer>

                    </div>

                </motion.div>


                {/* =================================
                    TRAFFIC / REALTIME
                ================================== */}

                <motion.div

                    whileHover={{
                        scale: 1.01
                    }}

                    className="
                        rounded-[2.5rem]
                        bg-zinc-950
                        border
                        border-zinc-800
                        p-8
                    "
                >

                    <div className="
                        flex
                        items-center
                        justify-between
                        mb-8
                    ">

                        <div>

                            <h1 className="
                                text-3xl
                                font-black
                                text-white
                                mb-3
                            ">

                                Realtime Traffic Analytics

                            </h1>

                            <p className="
                                text-zinc-500
                            ">

                                Smart city traffic intelligence

                            </p>

                        </div>


                        <div className="
                            w-18
                            h-18
                            rounded-[1.5rem]
                            bg-red-500/10
                            text-red-400
                            flex
                            items-center
                            justify-center
                        ">

                            <Activity size={34} />

                        </div>

                    </div>


                    <div className="
                        h-[350px]
                    ">

                        <ResponsiveContainer
                            width="100%"
                            height="100%"
                        >

                            <AreaChart
                                data={realtimeData}
                            >

                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    stroke="#27272a"
                                />

                                <XAxis
                                    dataKey="time"
                                    stroke="#71717a"
                                />

                                <YAxis
                                    stroke="#71717a"
                                />

                                <Tooltip />

                                <Area
                                    type="monotone"
                                    dataKey="traffic"
                                    stroke="#ef4444"
                                    fill="#ef4444"
                                    fillOpacity={0.25}
                                    strokeWidth={4}
                                />

                            </AreaChart>

                        </ResponsiveContainer>

                    </div>

                </motion.div>


                {/* =================================
                    EMERGENCY
                ================================== */}

                <motion.div

                    whileHover={{
                        scale: 1.01
                    }}

                    className="
                        rounded-[2.5rem]
                        bg-zinc-950
                        border
                        border-zinc-800
                        p-8
                    "
                >

                    <div className="
                        flex
                        items-center
                        justify-between
                        mb-8
                    ">

                        <div>

                            <h1 className="
                                text-3xl
                                font-black
                                text-white
                                mb-3
                            ">

                                Emergency Incident Reports

                            </h1>

                            <p className="
                                text-zinc-500
                            ">

                                Weekly emergency analytics infrastructure

                            </p>

                        </div>


                        <div className="
                            w-18
                            h-18
                            rounded-[1.5rem]
                            bg-orange-500/10
                            text-orange-400
                            flex
                            items-center
                            justify-center
                        ">

                            <Siren size={34} />

                        </div>

                    </div>


                    <div className="
                        h-[350px]
                    ">

                        <ResponsiveContainer
                            width="100%"
                            height="100%"
                        >

                            <BarChart
                                data={emergencyData}
                            >

                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    stroke="#27272a"
                                />

                                <XAxis
                                    dataKey="day"
                                    stroke="#71717a"
                                />

                                <YAxis
                                    stroke="#71717a"
                                />

                                <Tooltip />

                                <Bar
                                    dataKey="incidents"
                                    fill="#f97316"
                                    radius={[12,12,0,0]}
                                />

                            </BarChart>

                        </ResponsiveContainer>

                    </div>

                </motion.div>


                {/* =================================
                    SYSTEM STATUS
                ================================== */}

                <motion.div

                    whileHover={{
                        scale: 1.01
                    }}

                    className="
                        relative
                        overflow-hidden
                        rounded-[2.5rem]
                        bg-gradient-to-br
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
                            mb-10
                        ">

                            <div>

                                <h1 className="
                                    text-5xl
                                    font-black
                                    text-white
                                    mb-4
                                ">

                                    Enterprise Analytics Core

                                </h1>

                                <p className="
                                    text-white/80
                                    text-lg
                                ">

                                    Realtime infrastructure intelligence

                                </p>

                            </div>


                            <div className="
                                w-24
                                h-24
                                rounded-[2rem]
                                bg-white/10
                                flex
                                items-center
                                justify-center
                            ">

                                <BarChart3 size={42} />

                            </div>

                        </div>


                        {/* STATS */}

                        <div className="
                            grid
                            grid-cols-2
                            gap-5
                            mb-8
                        ">

                            {
                                systemData.map((item, index) => (

                                    <div

                                        key={index}

                                        className="
                                            p-5
                                            rounded-[1.7rem]
                                            bg-black/20
                                            border
                                            border-white/10
                                        "
                                    >

                                        <h1 className="
                                            text-4xl
                                            font-black
                                            text-white
                                            mb-3
                                        ">

                                            {item.value}%

                                        </h1>

                                        <p className="
                                            text-white/70
                                            text-lg
                                        ">

                                            {item.name}

                                        </p>

                                    </div>
                                ))
                            }

                        </div>


                        {/* FOOTER */}

                        <div className="
                            p-5
                            rounded-[1.7rem]
                            bg-black/20
                            border
                            border-white/10
                            flex
                            items-center
                            justify-between
                        ">

                            <div>

                                <h1 className="
                                    text-2xl
                                    font-black
                                    text-white
                                    mb-2
                                ">

                                    Enterprise Analytics Running

                                </h1>

                                <p className="
                                    text-white/70
                                ">

                                    Infrastructure visualization operational

                                </p>

                            </div>


                            <div className="
                                flex
                                items-center
                                gap-3
                                px-5
                                py-3
                                rounded-2xl
                                bg-green-500/20
                                text-green-400
                                font-bold
                            ">

                                <Wifi size={18} />

                                LIVE

                            </div>

                        </div>

                    </div>

                </motion.div>

            </div>


            {/* =====================================
                FOOTER MINI CARDS
            ====================================== */}

            <div className="
                grid
                md:grid-cols-2
                xl:grid-cols-4
                gap-5
            ">

                {
                    [

                        {
                            icon: <TrendingUp />,
                            title: "Prediction Growth",
                            value: "+24%"
                        },

                        {
                            icon: <Radar />,
                            title: "Threat Intelligence",
                            value: "LOW"
                        },

                        {
                            icon: <ShieldAlert />,
                            title: "Security Layer",
                            value: "PROTECTED"
                        },

                        {
                            icon: <Wifi />,
                            title: "Realtime Feed",
                            value: "ONLINE"
                        }

                    ].map((item, index) => (

                        <motion.div

                            key={index}

                            whileHover={{
                                y: -5
                            }}

                            className="
                                p-6
                                rounded-[2rem]
                                bg-zinc-950
                                border
                                border-zinc-800
                                flex
                                items-center
                                gap-5
                            "
                        >

                            <div className="
                                w-18
                                h-18
                                rounded-[1.5rem]
                                bg-red-500/10
                                text-red-400
                                flex
                                items-center
                                justify-center
                            ">

                                {item.icon}

                            </div>

                            <div>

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

                        </motion.div>
                    ))
                }

            </div>

        </div>
    );
}