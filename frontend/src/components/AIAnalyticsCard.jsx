import { motion } from "framer-motion";

import {

    Brain,
    Activity,
    Radar,
    ShieldAlert,
    Cpu,
    Database,
    TrendingUp,
    CheckCircle2,
    Wifi,
    Siren,
    Car,
    BarChart3

} from "lucide-react";


export default function AIAnalyticsCard() {

    // =====================================================
    // ANALYTICS
    // =====================================================

    const analytics = [

        {
            title: "Crash Prediction Accuracy",
            value: "98.2%",
            growth: "+12%",
            icon: <Brain />,
            color: "text-cyan-400",
            bg: "bg-cyan-500/10"
        },

        {
            title: "Threat Detection Rate",
            value: "99.1%",
            growth: "+8%",
            icon: <ShieldAlert />,
            color: "text-red-400",
            bg: "bg-red-500/10"
        },

        {
            title: "Realtime Processing",
            value: "72ms",
            growth: "-18%",
            icon: <Cpu />,
            color: "text-yellow-400",
            bg: "bg-yellow-500/10"
        },

        {
            title: "Infrastructure Health",
            value: "100%",
            growth: "+4%",
            icon: <Database />,
            color: "text-green-400",
            bg: "bg-green-500/10"
        }

    ];


    // =====================================================
    // MODELS
    // =====================================================

    const models = [

        {
            name: "Crash Severity AI",
            accuracy: "98.2%",
            status: "ACTIVE"
        },

        {
            name: "Threat Intelligence",
            accuracy: "99.1%",
            status: "LIVE"
        },

        {
            name: "Traffic Prediction",
            accuracy: "96.8%",
            status: "RUNNING"
        },

        {
            name: "Emergency Analytics",
            accuracy: "97.4%",
            status: "ACTIVE"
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

                        AI Analytics Engine

                    </h1>

                    <p className="
                        text-zinc-500
                        text-xl
                        max-w-4xl
                    ">

                        Enterprise artificial intelligence infrastructure
                        powering realtime monitoring and predictive analytics.

                    </p>

                </div>


                <div className="
                    flex
                    items-center
                    gap-3
                    px-6
                    py-4
                    rounded-[1.5rem]
                    bg-cyan-500/10
                    border
                    border-cyan-500/20
                    text-cyan-400
                    font-bold
                ">

                    <div className="
                        w-3
                        h-3
                        rounded-full
                        bg-cyan-400
                        animate-pulse
                    " />

                    AI ENGINE ACTIVE

                </div>

            </div>


            {/* =====================================
                ANALYTICS GRID
            ====================================== */}

            <div className="
                grid
                md:grid-cols-2
                xl:grid-cols-4
                gap-6
                mb-10
            ">

                {
                    analytics.map((item, index) => (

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
                                delay: index * 0.08
                            }}

                            whileHover={{
                                y: -6
                            }}

                            className="
                                relative
                                overflow-hidden
                                rounded-[2rem]
                                bg-black/30
                                border
                                border-zinc-800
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
                            ">

                                <div className={`
                                    w-18
                                    h-18
                                    rounded-[1.5rem]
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

                                <h2 className="
                                    text-xl
                                    font-black
                                    text-white
                                    mb-3
                                ">

                                    {item.title}

                                </h2>


                                <div className="
                                    flex
                                    items-center
                                    gap-2
                                    text-green-400
                                    font-bold
                                ">

                                    <TrendingUp size={18} />

                                    {item.growth}

                                </div>

                            </div>

                        </motion.div>
                    ))
                }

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
                    LEFT
                ================================== */}

                <div className="
                    rounded-[2rem]
                    bg-black/30
                    border
                    border-zinc-800
                    p-7
                ">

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
                                mb-2
                            ">

                                AI Infrastructure Models

                            </h1>

                            <p className="
                                text-zinc-500
                            ">

                                Enterprise predictive engines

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


                    {/* MODELS */}

                    <div className="
                        space-y-5
                    ">

                        {
                            models.map((model, index) => (

                                <motion.div

                                    key={index}

                                    whileHover={{
                                        scale: 1.01
                                    }}

                                    className="
                                        p-5
                                        rounded-[1.7rem]
                                        bg-zinc-950
                                        border
                                        border-zinc-800
                                        flex
                                        items-center
                                        justify-between
                                        gap-5
                                    "
                                >

                                    <div>

                                        <h1 className="
                                            text-xl
                                            font-black
                                            text-white
                                            mb-2
                                        ">

                                            {model.name}

                                        </h1>

                                        <p className="
                                            text-zinc-500
                                        ">

                                            Accuracy:
                                            {" "}
                                            {model.accuracy}

                                        </p>

                                    </div>


                                    <div className="
                                        flex
                                        items-center
                                        gap-3
                                        px-4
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

                                        {model.status}

                                    </div>

                                </motion.div>
                            ))
                        }

                    </div>

                </div>


                {/* =================================
                    RIGHT
                ================================== */}

                <motion.div

                    whileHover={{
                        scale: 1.01
                    }}

                    className="
                        relative
                        overflow-hidden
                        rounded-[2rem]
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

                                    Enterprise AI Core

                                </h1>

                                <p className="
                                    text-white/80
                                    text-lg
                                ">

                                    Realtime analytics infrastructure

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


                        {/* MINI GRID */}

                        <div className="
                            grid
                            grid-cols-2
                            gap-5
                        ">

                            {
                                [

                                    {
                                        icon: <Radar />,
                                        title: "Threats",
                                        value: "12"
                                    },

                                    {
                                        icon: <Siren />,
                                        title: "Emergency",
                                        value: "ACTIVE"
                                    },

                                    {
                                        icon: <Car />,
                                        title: "Vehicles",
                                        value: "12.4K"
                                    },

                                    {
                                        icon: <Wifi />,
                                        title: "Network",
                                        value: "ONLINE"
                                    }

                                ].map((item, index) => (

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


                        {/* FOOTER */}

                        <div className="
                            mt-8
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

                                    AI Infrastructure Operational

                                </h1>

                                <p className="
                                    text-white/70
                                ">

                                    Realtime enterprise intelligence running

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

                                <CheckCircle2 size={18} />

                                ACTIVE

                            </div>

                        </div>

                    </div>

                </motion.div>

            </div>


            {/* =====================================
                FOOTER
            ====================================== */}

            <div className="
                mt-10
                grid
                grid-cols-2
                xl:grid-cols-4
                gap-5
            ">

                {
                    [

                        {
                            icon: <Activity />,
                            title: "Realtime Events",
                            value: "248"
                        },

                        {
                            icon: <Wifi />,
                            title: "Infrastructure",
                            value: "ONLINE"
                        },

                        {
                            icon: <ShieldAlert />,
                            title: "Threat Level",
                            value: "LOW"
                        },

                        {
                            icon: <Database />,
                            title: "Database",
                            value: "SYNCED"
                        }

                    ].map((item, index) => (

                        <motion.div

                            key={index}

                            whileHover={{
                                y: -4
                            }}

                            className="
                                p-5
                                rounded-[1.7rem]
                                bg-black/30
                                border
                                border-zinc-800
                                flex
                                items-center
                                gap-5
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
                            ">

                                {item.icon}

                            </div>

                            <div>

                                <h1 className="
                                    text-2xl
                                    font-black
                                    text-white
                                    mb-1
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