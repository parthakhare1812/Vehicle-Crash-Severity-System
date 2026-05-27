import {

    Building2,
    Car,
    ShieldCheck,
    RadioTower,
    Brain,
    BellRing

} from "lucide-react";

import { motion } from "framer-motion";


export default function SmartCityOverview() {

    return (

        <div className="
            bg-gradient-to-br
            from-zinc-950
            to-black
            border
            border-zinc-800
            rounded-3xl
            p-8
            overflow-hidden
            relative
        ">

            {/* =====================================
                BACKGROUND
            ====================================== */}

            <div className="
                absolute
                top-0
                right-0
                w-96
                h-96
                bg-red-500/10
                rounded-full
                blur-3xl
            " />


            {/* =====================================
                HEADER
            ====================================== */}

            <div className="
                relative
                z-10
                flex
                items-center
                justify-between
                mb-10
            ">

                <div className="
                    flex
                    items-center
                    gap-6
                ">

                    <div className="
                        w-24
                        h-24
                        rounded-[2rem]
                        bg-red-500/20
                        flex
                        items-center
                        justify-center
                    ">

                        <Building2
                            size={42}
                            className="
                                text-red-500
                            "
                        />

                    </div>

                    <div>

                        <h1 className="
                            text-5xl
                            font-black
                            text-white
                            mb-3
                        ">

                            Smart City AI Infrastructure

                        </h1>

                        <p className="
                            text-zinc-400
                            text-lg
                            max-w-3xl
                        ">

                            Enterprise-grade realtime transportation,
                            surveillance, emergency response and AI
                            monitoring ecosystem.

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

                    CITY ONLINE

                </div>

            </div>


            {/* =====================================
                GRID
            ====================================== */}

            <div className="
                relative
                z-10
                grid
                grid-cols-3
                gap-5
            ">

                {
                    [

                        {
                            title: "Vehicles",
                            value: "12,842",
                            icon: <Car />,
                            color: "text-cyan-400"
                        },

                        {
                            title: "Security Systems",
                            value: "98",
                            icon: <ShieldCheck />,
                            color: "text-green-400"
                        },

                        {
                            title: "AI Cameras",
                            value: "284",
                            icon: <RadioTower />,
                            color: "text-yellow-400"
                        },

                        {
                            title: "AI Engines",
                            value: "16",
                            icon: <Brain />,
                            color: "text-purple-400"
                        },

                        {
                            title: "Emergency Alerts",
                            value: "348",
                            icon: <BellRing />,
                            color: "text-red-500"
                        },

                        {
                            title: "System Uptime",
                            value: "99.9%",
                            icon: <ShieldCheck />,
                            color: "text-orange-400"
                        }

                    ].map((item, index) => (

                        <motion.div

                            key={index}

                            whileHover={{
                                scale: 1.02
                            }}

                            className="
                                bg-zinc-900/80
                                border
                                border-zinc-800
                                rounded-3xl
                                p-6
                            "
                        >

                            <div className="
                                flex
                                items-center
                                justify-between
                                mb-6
                            ">

                                <div className={`
                                    w-16
                                    h-16
                                    rounded-3xl
                                    bg-zinc-800
                                    flex
                                    items-center
                                    justify-center

                                    ${item.color}
                                `}>

                                    {item.icon}

                                </div>

                                <div className="
                                    w-3
                                    h-3
                                    rounded-full
                                    bg-green-500
                                    animate-pulse
                                " />

                            </div>

                            <h1 className="
                                text-zinc-500
                                mb-3
                            ">

                                {item.title}

                            </h1>

                            <h1 className={`
                                text-5xl
                                font-black

                                ${item.color}
                            `}>

                                {item.value}

                            </h1>

                        </motion.div>
                    ))
                }

            </div>

        </div>
    );
}