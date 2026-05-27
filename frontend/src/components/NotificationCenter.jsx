import { motion } from "framer-motion";

import {

    BellRing,
    ShieldAlert,
    AlertTriangle,
    CheckCircle2,
    Brain,
    Siren,
    Wifi,
    Clock3,
    Activity,
    ShieldCheck

} from "lucide-react";


export default function NotificationCenter() {

    // =====================================================
    // NOTIFICATIONS
    // =====================================================

    const notifications = [

        {
            title: "AI infrastructure anomaly detected",
            description:
                "Realtime monitoring identified unusual traffic behavior in Sector 12.",

            time: "2 mins ago",

            type: "critical",

            icon: <ShieldAlert />,

            color: "text-red-500",

            bg: "bg-red-500/10"
        },

        {
            title: "Emergency response system activated",
            description:
                "Emergency dispatch infrastructure triggered for smart junction incident.",

            time: "5 mins ago",

            type: "warning",

            icon: <Siren />,

            color: "text-orange-400",

            bg: "bg-orange-500/10"
        },

        {
            title: "AI analytics completed successfully",
            description:
                "Predictive infrastructure analysis processed with 98.2% accuracy.",

            time: "12 mins ago",

            type: "success",

            icon: <Brain />,

            color: "text-cyan-400",

            bg: "bg-cyan-500/10"
        },

        {
            title: "Enterprise security layer updated",
            description:
                "JWT security policies and firewall rules synchronized successfully.",

            time: "18 mins ago",

            type: "secure",

            icon: <ShieldCheck />,

            color: "text-green-400",

            bg: "bg-green-500/10"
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

                        Notification Center

                    </h1>

                    <p className="
                        text-zinc-500
                    ">

                        Enterprise realtime infrastructure updates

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

                    <BellRing size={18} />

                    4 ACTIVE

                </div>

            </div>


            {/* =====================================
                NOTIFICATIONS
            ====================================== */}

            <div className="
                space-y-5
            ">

                {
                    notifications.map((item, index) => (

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

                                ${item.bg}
                            `} />


                            <div className="
                                relative
                                z-10
                                flex
                                items-start
                                justify-between
                                gap-5
                            ">

                                {/* LEFT */}

                                <div className="
                                    flex
                                    items-start
                                    gap-5
                                    flex-1
                                ">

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


                                    <div className="
                                        flex-1
                                    ">

                                        <h1 className="
                                            text-xl
                                            font-black
                                            text-white
                                            mb-3
                                        ">

                                            {item.title}

                                        </h1>

                                        <p className="
                                            text-zinc-500
                                            leading-relaxed
                                            mb-4
                                        ">

                                            {item.description}

                                        </p>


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

                                                <Clock3 size={15} />

                                                {item.time}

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

                                                <Wifi size={15} />

                                                Realtime Infrastructure

                                            </div>

                                        </div>

                                    </div>

                                </div>


                                {/* STATUS */}

                                <div className={`
                                    px-5
                                    py-3
                                    rounded-2xl
                                    font-bold
                                    whitespace-nowrap

                                    ${item.bg}
                                    ${item.color}
                                `}>

                                    {item.type.toUpperCase()}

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
                mt-8
                grid
                grid-cols-3
                gap-5
            ">

                {
                    [

                        {
                            title: "Critical Alerts",
                            value: "12",
                            icon: <AlertTriangle />,
                            color: "text-red-500",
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
                            title: "Infrastructure",
                            value: "ONLINE",
                            icon: <CheckCircle2 />,
                            color: "text-green-400",
                            bg: "bg-green-500/10"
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
                            "
                        >

                            <div className={`
                                w-14
                                h-14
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
                LIVE STATUS
            ====================================== */}

            <div className="
                mt-8
                p-6
                rounded-[2rem]
                bg-gradient-to-r
                from-green-500/10
                to-emerald-500/10
                border
                border-green-500/20
                flex
                items-center
                justify-between
            ">

                <div className="
                    flex
                    items-center
                    gap-5
                ">

                    <div className="
                        w-16
                        h-16
                        rounded-2xl
                        bg-green-500/20
                        flex
                        items-center
                        justify-center
                    ">

                        <Activity
                            size={30}
                            className="
                                text-green-400
                            "
                        />

                    </div>

                    <div>

                        <h1 className="
                            text-2xl
                            font-black
                            text-white
                            mb-2
                        ">

                            Enterprise Monitoring Active

                        </h1>

                        <p className="
                            text-zinc-400
                        ">

                            Realtime infrastructure notifications operational

                        </p>

                    </div>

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

                    <div className="
                        w-3
                        h-3
                        rounded-full
                        bg-green-500
                        animate-pulse
                    " />

                    LIVE

                </div>

            </div>

        </div>
    );
}