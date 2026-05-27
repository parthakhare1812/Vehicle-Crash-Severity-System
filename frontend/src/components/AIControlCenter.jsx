import {

    Brain,
    Cpu,
    Radar,
    ShieldCheck,
    Activity,
    Radio

} from "lucide-react";

import { motion } from "framer-motion";


const controls = [

    {
        title: "AI Surveillance",
        status: "ACTIVE",
        icon: <Brain />,
        color: "text-cyan-400",
        bg: "bg-cyan-500/20"
    },

    {
        title: "Threat Detection",
        status: "SCANNING",
        icon: <Radar />,
        color: "text-red-500",
        bg: "bg-red-500/20"
    },

    {
        title: "Security Firewall",
        status: "PROTECTED",
        icon: <ShieldCheck />,
        color: "text-green-400",
        bg: "bg-green-500/20"
    },

    {
        title: "Realtime Analytics",
        status: "RUNNING",
        icon: <Activity />,
        color: "text-yellow-400",
        bg: "bg-yellow-500/20"
    }
];


export default function AIControlCenter() {

    return (

        <div className="
            bg-zinc-950
            border
            border-zinc-800
            rounded-3xl
            p-6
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

                <div className="
                    flex
                    items-center
                    gap-5
                ">

                    <div className="
                        w-20
                        h-20
                        rounded-3xl
                        bg-purple-500/20
                        flex
                        items-center
                        justify-center
                    ">

                        <Cpu
                            size={38}
                            className="
                                text-purple-400
                            "
                        />

                    </div>

                    <div>

                        <h1 className="
                            text-4xl
                            font-black
                            text-white
                            mb-2
                        ">

                            AI Control Center

                        </h1>

                        <p className="
                            text-zinc-500
                        ">

                            Enterprise infrastructure orchestration

                        </p>

                    </div>

                </div>


                <div className="
                    px-6
                    py-4
                    rounded-2xl
                    bg-green-500/20
                    text-green-400
                    font-bold
                    flex
                    items-center
                    gap-3
                ">

                    <div className="
                        w-3
                        h-3
                        rounded-full
                        bg-green-500
                        animate-pulse
                    " />

                    ALL AI SYSTEMS ONLINE

                </div>

            </div>


            {/* =====================================
                CONTROLS
            ====================================== */}

            <div className="
                grid
                grid-cols-2
                gap-5
            ">

                {
                    controls.map((item, index) => (

                        <motion.div

                            key={index}

                            whileHover={{
                                scale: 1.02
                            }}

                            className="
                                p-6
                                rounded-3xl
                                bg-zinc-900
                                border
                                border-zinc-800
                                flex
                                items-center
                                justify-between
                            "
                        >

                            <div className="
                                flex
                                items-center
                                gap-5
                            ">

                                <div className={`
                                    w-16
                                    h-16
                                    rounded-3xl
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
                                        text-xl
                                        mb-2
                                    ">

                                        {item.title}

                                    </h1>

                                    <p className="
                                        text-zinc-500
                                    ">

                                        Enterprise AI Infrastructure

                                    </p>

                                </div>

                            </div>


                            <div className="
                                flex
                                items-center
                                gap-3
                            ">

                                <Radio
                                    className="
                                        text-green-400
                                    "
                                />

                                <h1 className="
                                    text-green-400
                                    font-bold
                                ">

                                    {item.status}

                                </h1>

                            </div>

                        </motion.div>
                    ))
                }

            </div>

        </div>
    );
}