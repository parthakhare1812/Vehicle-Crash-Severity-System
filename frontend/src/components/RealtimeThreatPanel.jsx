import { motion } from "framer-motion";

import {

    ShieldAlert,
    AlertTriangle,
    Siren,
    Brain,
    Activity,
    ShieldCheck,
    Radar,
    Wifi,
    Eye,
    BellRing

} from "lucide-react";


export default function RealtimeThreatPanel() {

    // =====================================================
    // THREATS
    // =====================================================

    const threats = [

        {
            title: "Unauthorized Infrastructure Access",
            severity: "CRITICAL",
            location: "Sector 12",
            confidence: "98.2%",
            icon: <ShieldAlert />,
            color: "text-red-500",
            bg: "bg-red-500/10"
        },

        {
            title: "Realtime Traffic Collision Risk",
            severity: "HIGH",
            location: "Highway A-17",
            confidence: "94.6%",
            icon: <AlertTriangle />,
            color: "text-orange-400",
            bg: "bg-orange-500/10"
        },

        {
            title: "Emergency Infrastructure Triggered",
            severity: "CRITICAL",
            location: "Smart Junction 4",
            confidence: "99.1%",
            icon: <Siren />,
            color: "text-pink-400",
            bg: "bg-pink-500/10"
        },

        {
            title: "AI Threat Detection Active",
            severity: "MEDIUM",
            location: "Central Infrastructure",
            confidence: "96.4%",
            icon: <Brain />,
            color: "text-cyan-400",
            bg: "bg-cyan-500/10"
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

                        Realtime Threat Monitor

                    </h1>

                    <p className="
                        text-zinc-500
                    ">

                        AI-powered enterprise threat intelligence

                    </p>

                </div>


                <div className="
                    flex
                    items-center
                    gap-3
                    px-5
                    py-3
                    rounded-2xl
                    bg-red-500/10
                    text-red-400
                    font-bold
                ">

                    <div className="
                        w-3
                        h-3
                        rounded-full
                        bg-red-500
                        animate-pulse
                    " />

                    LIVE MONITORING

                </div>

            </div>


            {/* =====================================
                THREATS
            ====================================== */}

            <div className="
                space-y-5
            ">

                {
                    threats.map((threat, index) => (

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
                                w-[180px]
                                h-[180px]
                                rounded-full
                                blur-3xl

                                ${threat.bg}
                            `} />


                            <div className="
                                relative
                                z-10
                                flex
                                items-start
                                justify-between
                                gap-6
                            ">

                                {/* LEFT */}

                                <div className="
                                    flex
                                    items-start
                                    gap-5
                                ">

                                    <div className={`
                                        w-20
                                        h-20
                                        rounded-[2rem]
                                        flex
                                        items-center
                                        justify-center

                                        ${threat.bg}
                                        ${threat.color}
                                    `}>

                                        {threat.icon}

                                    </div>


                                    <div>

                                        <h1 className="
                                            text-2xl
                                            font-black
                                            text-white
                                            mb-3
                                        ">

                                            {threat.title}

                                        </h1>

                                        <div className="
                                            flex
                                            flex-wrap
                                            gap-3
                                        ">

                                            <div className="
                                                px-4
                                                py-2
                                                rounded-xl
                                                bg-white/5
                                                text-zinc-400
                                                text-sm
                                                flex
                                                items-center
                                                gap-2
                                            ">

                                                <Radar size={16} />

                                                {threat.location}

                                            </div>

                                            <div className="
                                                px-4
                                                py-2
                                                rounded-xl
                                                bg-white/5
                                                text-zinc-400
                                                text-sm
                                                flex
                                                items-center
                                                gap-2
                                            ">

                                                <Brain size={16} />

                                                AI Confidence:
                                                {threat.confidence}

                                            </div>

                                        </div>

                                    </div>

                                </div>


                                {/* RIGHT */}

                                <div className="
                                    flex
                                    flex-col
                                    items-end
                                    gap-4
                                ">

                                    <div className={`
                                        px-5
                                        py-3
                                        rounded-2xl
                                        font-bold

                                        ${threat.bg}
                                        ${threat.color}
                                    `}>

                                        {threat.severity}

                                    </div>

                                    <div className="
                                        flex
                                        items-center
                                        gap-2
                                        text-zinc-500
                                        text-sm
                                    ">

                                        <Activity size={16} />

                                        Realtime Active

                                    </div>

                                </div>

                            </div>

                        </motion.div>
                    ))
                }

            </div>


            {/* =====================================
                FOOTER
            ====================================== */}

            <div className="
                mt-8
                grid
                grid-cols-2
                gap-5
            ">

                {
                    [

                        {
                            icon: <ShieldCheck />,
                            title: "Security Layer",
                            value: "Protected",
                            color: "text-green-400",
                            bg: "bg-green-500/10"
                        },

                        {
                            icon: <Wifi />,
                            title: "Infrastructure",
                            value: "Realtime",
                            color: "text-cyan-400",
                            bg: "bg-cyan-500/10"
                        },

                        {
                            icon: <Eye />,
                            title: "Monitoring",
                            value: "24/7",
                            color: "text-yellow-400",
                            bg: "bg-yellow-500/10"
                        },

                        {
                            icon: <BellRing />,
                            title: "Alert System",
                            value: "Operational",
                            color: "text-red-400",
                            bg: "bg-red-500/10"
                        }

                    ].map((item, index) => (

                        <motion.div

                            key={index}

                            whileHover={{
                                scale: 1.02
                            }}

                            className="
                                p-5
                                rounded-[2rem]
                                bg-black/30
                                border
                                border-zinc-800
                                flex
                                items-center
                                gap-5
                            "
                        >

                            <div className={`
                                w-16
                                h-16
                                rounded-2xl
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
                                    text-white
                                    font-bold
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