import Layout from "../components/Layout";

import { motion } from "framer-motion";

import {

    Cpu,
    ShieldCheck,
    Radar,
    Brain,
    Activity,
    Wifi,
    Database,
    Server

} from "lucide-react";


export default function Modules() {

    const modules = [

        {
            title: "AI Prediction Engine",
            status: "ACTIVE",
            icon: <Brain />,
            color: "text-cyan-400",
            bg: "bg-cyan-500/10"
        },

        {
            title: "Realtime Monitoring",
            status: "RUNNING",
            icon: <Radar />,
            color: "text-red-400",
            bg: "bg-red-500/10"
        },

        {
            title: "Security Infrastructure",
            status: "SECURE",
            icon: <ShieldCheck />,
            color: "text-green-400",
            bg: "bg-green-500/10"
        },

        {
            title: "Database Cluster",
            status: "ONLINE",
            icon: <Database />,
            color: "text-yellow-400",
            bg: "bg-yellow-500/10"
        },

        {
            title: "Processing Core",
            status: "ACTIVE",
            icon: <Cpu />,
            color: "text-purple-400",
            bg: "bg-purple-500/10"
        },

        {
            title: "Infrastructure Server",
            status: "ONLINE",
            icon: <Server />,
            color: "text-pink-400",
            bg: "bg-pink-500/10"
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
                    ">

                        <h1 className="
                            text-7xl
                            font-black
                            text-white
                            leading-tight
                            mb-6
                        ">

                            Enterprise
                            Infrastructure
                            Modules

                        </h1>

                        <p className="
                            text-zinc-300
                            text-2xl
                            leading-relaxed
                            max-w-4xl
                        ">

                            Enterprise AI infrastructure,
                            realtime monitoring systems and
                            smart city intelligence modules.

                        </p>

                    </div>

                </motion.div>


                {/* MODULE GRID */}

                <div className="
                    grid
                    md:grid-cols-2
                    xl:grid-cols-3
                    gap-6
                ">

                    {
                        modules.map((module, index) => (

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
                                    p-8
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

                                    ${module.bg}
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

                                        ${module.bg}
                                        ${module.color}
                                    `}>

                                        {module.icon}

                                    </div>

                                    <h1 className="
                                        text-3xl
                                        font-black
                                        text-white
                                        mb-4
                                    ">

                                        {module.title}

                                    </h1>

                                    <div className={`
                                        inline-flex
                                        items-center
                                        gap-3
                                        px-5
                                        py-3
                                        rounded-2xl
                                        font-bold

                                        ${module.bg}
                                        ${module.color}
                                    `}>

                                        <div className="
                                            w-3
                                            h-3
                                            rounded-full
                                            bg-current
                                            animate-pulse
                                        " />

                                        {module.status}

                                    </div>

                                </div>

                            </motion.div>
                        ))
                    }

                </div>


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
                                icon: <Activity />,
                                title: "Realtime",
                                value: "24/7"
                            },

                            {
                                icon: <Wifi />,
                                title: "Infrastructure",
                                value: "ONLINE"
                            },

                            {
                                icon: <Cpu />,
                                title: "AI Processing",
                                value: "98.2%"
                            },

                            {
                                icon: <ShieldCheck />,
                                title: "Security",
                                value: "PROTECTED"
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