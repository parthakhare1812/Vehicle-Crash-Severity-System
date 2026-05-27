import { motion } from "framer-motion";

import {

    Brain,
    ShieldCheck,
    Activity,
    Wifi,
    Radar

} from "lucide-react";


export default function LoadingScreen() {

    return (

        <div className="
            relative
            min-h-screen
            overflow-hidden
            bg-black
            flex
            items-center
            justify-center
            px-6
        ">

            {/* =====================================
                BACKGROUND GLOW
            ====================================== */}

            <div className="
                absolute
                top-[-250px]
                left-[-250px]
                w-[600px]
                h-[600px]
                rounded-full
                bg-red-500/10
                blur-3xl
            " />

            <div className="
                absolute
                bottom-[-250px]
                right-[-250px]
                w-[600px]
                h-[600px]
                rounded-full
                bg-cyan-500/10
                blur-3xl
            " />


            {/* =====================================
                CENTER
            ====================================== */}

            <motion.div

                initial={{
                    opacity: 0,
                    scale: 0.9
                }}

                animate={{
                    opacity: 1,
                    scale: 1
                }}

                className="
                    relative
                    z-10
                    w-full
                    max-w-3xl
                    rounded-[3rem]
                    border
                    border-zinc-800
                    bg-white/5
                    backdrop-blur-2xl
                    p-12
                    text-center
                    overflow-hidden
                "
            >

                {/* GLOW */}

                <div className="
                    absolute
                    top-0
                    right-0
                    w-[240px]
                    h-[240px]
                    rounded-full
                    bg-red-500/10
                    blur-3xl
                " />


                {/* ICON */}

                <motion.div

                    animate={{
                        rotate: 360
                    }}

                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "linear"
                    }}

                    className="
                        relative
                        mx-auto
                        mb-10
                        w-36
                        h-36
                    "
                >

                    {/* OUTER */}

                    <div className="
                        absolute
                        inset-0
                        rounded-full
                        border
                        border-red-500/20
                    " />

                    <div className="
                        absolute
                        inset-4
                        rounded-full
                        border
                        border-cyan-500/20
                    " />

                    {/* CENTER */}

                    <div className="
                        absolute
                        inset-0
                        flex
                        items-center
                        justify-center
                    ">

                        <div className="
                            w-24
                            h-24
                            rounded-[2rem]
                            bg-red-500/10
                            border
                            border-red-500/20
                            flex
                            items-center
                            justify-center
                        ">

                            <Brain
                                size={46}
                                className="
                                    text-red-500
                                "
                            />

                        </div>

                    </div>

                </motion.div>


                {/* TITLE */}

                <h1 className="
                    text-6xl
                    font-black
                    text-white
                    mb-6
                ">

                    Initializing
                    Enterprise AI

                </h1>

                <p className="
                    text-zinc-400
                    text-xl
                    leading-relaxed
                    max-w-2xl
                    mx-auto
                    mb-12
                ">

                    Booting realtime infrastructure,
                    AI monitoring systems and
                    enterprise intelligence engines.

                </p>


                {/* LOADING BAR */}

                <div className="
                    relative
                    h-5
                    rounded-full
                    bg-zinc-900
                    overflow-hidden
                    mb-10
                ">

                    <motion.div

                        initial={{
                            width: "0%"
                        }}

                        animate={{
                            width: "100%"
                        }}

                        transition={{
                            duration: 3,
                            repeat: Infinity
                        }}

                        className="
                            absolute
                            left-0
                            top-0
                            bottom-0
                            rounded-full
                            bg-gradient-to-r
                            from-red-500
                            via-red-600
                            to-cyan-500
                        "
                    />

                </div>


                {/* STATUS */}

                <div className="
                    grid
                    md:grid-cols-2
                    xl:grid-cols-4
                    gap-5
                ">

                    {
                        [

                            {
                                icon: <ShieldCheck />,
                                title: "Security Layer",
                                value: "ACTIVE"
                            },

                            {
                                icon: <Wifi />,
                                title: "Infrastructure",
                                value: "ONLINE"
                            },

                            {
                                icon: <Radar />,
                                title: "Threat Engine",
                                value: "SCANNING"
                            },

                            {
                                icon: <Activity />,
                                title: "Realtime Feed",
                                value: "SYNCING"
                            }

                        ].map((item, index) => (

                            <motion.div

                                key={index}

                                animate={{
                                    y: [0, -5, 0]
                                }}

                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    delay: index * 0.2
                                }}

                                className="
                                    p-5
                                    rounded-[2rem]
                                    bg-black/30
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
                                    mx-auto
                                    mb-5
                                ">

                                    {item.icon}

                                </div>

                                <h1 className="
                                    text-xl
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


                {/* FOOTER */}

                <div className="
                    mt-10
                    flex
                    items-center
                    justify-center
                    gap-3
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

                    Enterprise Infrastructure Boot Sequence Running

                </div>

            </motion.div>

        </div>
    );
}