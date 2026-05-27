import { motion } from "framer-motion";

import {

    Activity,
    Brain,
    ShieldAlert,
    Car,
    Siren,
    Wifi,
    Clock3,
    Radar,
    ShieldCheck,
    BellRing,
    Camera,
    Cpu,
    Database

} from "lucide-react";


export default function RealtimeActivityFeed() {

    // =====================================================
    // ACTIVITIES
    // =====================================================

    const activities = [

        {
            title: "AI infrastructure detected vehicle anomaly",
            description:
                "Realtime analytics identified abnormal driving pattern near Smart Junction 4.",

            time: "1 min ago",

            type: "AI Detection",

            icon: <Brain />,

            color: "text-cyan-400",

            bg: "bg-cyan-500/10"
        },

        {
            title: "Critical security event detected",
            description:
                "Unauthorized infrastructure access attempt blocked by enterprise firewall.",

            time: "3 mins ago",

            type: "Security",

            icon: <ShieldAlert />,

            color: "text-red-500",

            bg: "bg-red-500/10"
        },

        {
            title: "Emergency response system activated",
            description:
                "Emergency dispatch triggered for realtime collision prediction event.",

            time: "6 mins ago",

            type: "Emergency",

            icon: <Siren />,

            color: "text-orange-400",

            bg: "bg-orange-500/10"
        },

        {
            title: "Vehicle monitoring infrastructure synced",
            description:
                "Fleet monitoring infrastructure synchronized with realtime analytics engine.",

            time: "10 mins ago",

            type: "Vehicle Analytics",

            icon: <Car />,

            color: "text-yellow-400",

            bg: "bg-yellow-500/10"
        },

        {
            title: "Realtime surveillance camera connected",
            description:
                "AI surveillance node integrated successfully with enterprise infrastructure.",

            time: "12 mins ago",

            type: "Surveillance",

            icon: <Camera />,

            color: "text-pink-400",

            bg: "bg-pink-500/10"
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

                        Realtime Activity Feed

                    </h1>

                    <p className="
                        text-zinc-500
                    ">

                        Live enterprise infrastructure activity stream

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

                    LIVE FEED

                </div>

            </div>


            {/* =====================================
                TIMELINE
            ====================================== */}

            <div className="
                relative
                space-y-6
            ">

                {/* LINE */}

                <div className="
                    absolute
                    left-[35px]
                    top-0
                    bottom-0
                    w-[2px]
                    bg-zinc-800
                " />


                {
                    activities.map((item, index) => (

                        <motion.div

                            key={index}

                            initial={{
                                opacity: 0,
                                x: -20
                            }}

                            animate={{
                                opacity: 1,
                                x: 0
                            }}

                            transition={{
                                delay: index * 0.1
                            }}

                            whileHover={{
                                scale: 1.01
                            }}

                            className="
                                relative
                                flex
                                items-start
                                gap-6
                            "
                        >

                            {/* ICON */}

                            <div className={`
                                relative
                                z-10
                                w-[72px]
                                h-[72px]
                                rounded-[2rem]
                                flex
                                items-center
                                justify-center
                                border
                                border-zinc-800

                                ${item.bg}
                                ${item.color}
                            `}>

                                {item.icon}

                            </div>


                            {/* CARD */}

                            <div className="
                                flex-1
                                relative
                                overflow-hidden
                                rounded-[2rem]
                                border
                                border-zinc-800
                                bg-black/30
                                p-6
                            ">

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

                                    <div className="
                                        flex
                                        flex-wrap
                                        items-center
                                        justify-between
                                        gap-4
                                        mb-5
                                    ">

                                        <div className="
                                            flex
                                            items-center
                                            gap-3
                                        ">

                                            <div className={`
                                                px-4
                                                py-2
                                                rounded-xl
                                                text-sm
                                                font-bold

                                                ${item.bg}
                                                ${item.color}
                                            `}>

                                                {item.type}

                                            </div>

                                            <div className="
                                                flex
                                                items-center
                                                gap-2
                                                text-zinc-500
                                                text-sm
                                            ">

                                                <Clock3 size={15} />

                                                {item.time}

                                            </div>

                                        </div>


                                        <div className="
                                            flex
                                            items-center
                                            gap-2
                                            text-green-400
                                            text-sm
                                            font-semibold
                                        ">

                                            <Activity size={15} />

                                            Active

                                        </div>

                                    </div>


                                    <h1 className="
                                        text-2xl
                                        font-black
                                        text-white
                                        mb-4
                                    ">

                                        {item.title}

                                    </h1>

                                    <p className="
                                        text-zinc-500
                                        leading-relaxed
                                        text-lg
                                    ">

                                        {item.description}

                                    </p>

                                </div>

                            </div>

                        </motion.div>
                    ))
                }

            </div>


            {/* =====================================
                FOOTER STATS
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
                            title: "Realtime Events",
                            value: "248",
                            icon: <Radar />,
                            color: "text-red-400",
                            bg: "bg-red-500/10"
                        },

                        {
                            title: "AI Infrastructure",
                            value: "98.2%",
                            icon: <Brain />,
                            color: "text-cyan-400",
                            bg: "bg-cyan-500/10"
                        },

                        {
                            title: "Security Layer",
                            value: "SECURE",
                            icon: <ShieldCheck />,
                            color: "text-green-400",
                            bg: "bg-green-500/10"
                        },

                        {
                            title: "Infrastructure",
                            value: "ONLINE",
                            icon: <Wifi />,
                            color: "text-yellow-400",
                            bg: "bg-yellow-500/10"
                        }

                    ].map((item, index) => (

                        <motion.div

                            key={index}

                            whileHover={{
                                y: -4
                            }}

                            className="
                                p-5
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
                                text-zinc-500
                            ">

                                {item.title}

                            </p>

                        </motion.div>
                    ))
                }

            </div>


            {/* =====================================
                INFRASTRUCTURE STATUS
            ====================================== */}

            <motion.div

                whileHover={{
                    scale: 1.01
                }}

                className="
                    mt-8
                    p-6
                    rounded-[2rem]
                    bg-gradient-to-r
                    from-red-500/10
                    to-cyan-500/10
                    border
                    border-zinc-800
                    flex
                    flex-col
                    xl:flex-row
                    items-center
                    justify-between
                    gap-6
                "
            >

                <div className="
                    flex
                    items-center
                    gap-5
                ">

                    <div className="
                        w-20
                        h-20
                        rounded-[2rem]
                        bg-red-500/20
                        flex
                        items-center
                        justify-center
                    ">

                        <Cpu
                            size={36}
                            className="
                                text-red-400
                            "
                        />

                    </div>

                    <div>

                        <h1 className="
                            text-3xl
                            font-black
                            text-white
                            mb-2
                        ">

                            Enterprise Infrastructure Active

                        </h1>

                        <p className="
                            text-zinc-400
                        ">

                            Realtime AI infrastructure continuously monitoring
                            city-wide systems and analytics.

                        </p>

                    </div>

                </div>


                <div className="
                    flex
                    items-center
                    gap-4
                ">

                    {
                        [

                            <Database size={22} />,
                            <BellRing size={22} />,
                            <Activity size={22} />,
                            <Wifi size={22} />

                        ].map((icon, index) => (

                            <div

                                key={index}

                                className="
                                    w-14
                                    h-14
                                    rounded-2xl
                                    bg-white/5
                                    border
                                    border-zinc-800
                                    flex
                                    items-center
                                    justify-center
                                    text-white
                                "
                            >

                                {icon}

                            </div>
                        ))
                    }

                </div>

            </motion.div>

        </div>
    );
}