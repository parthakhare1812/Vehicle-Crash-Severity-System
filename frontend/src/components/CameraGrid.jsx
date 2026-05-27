import { motion } from "framer-motion";

import {

    Camera,
    Wifi,
    ShieldCheck,
    Brain,
    Activity,
    Radar,
    Siren,
    Eye,
    AlertTriangle,
    CheckCircle2

} from "lucide-react";


export default function CameraGrid() {

    // =====================================================
    // CAMERAS
    // =====================================================

    const cameras = [

        {
            id: "CAM-001",
            location: "Smart Junction 4",
            status: "ONLINE",
            ai: "98.2%",
            alerts: 2,
            color: "text-green-400",
            bg: "bg-green-500/10"
        },

        {
            id: "CAM-002",
            location: "Highway A-17",
            status: "ACTIVE",
            ai: "97.4%",
            alerts: 1,
            color: "text-cyan-400",
            bg: "bg-cyan-500/10"
        },

        {
            id: "CAM-003",
            location: "Sector 12",
            status: "WARNING",
            ai: "92.1%",
            alerts: 4,
            color: "text-yellow-400",
            bg: "bg-yellow-500/10"
        },

        {
            id: "CAM-004",
            location: "Central Infrastructure",
            status: "SECURE",
            ai: "99.1%",
            alerts: 0,
            color: "text-red-400",
            bg: "bg-red-500/10"
        },

        {
            id: "CAM-005",
            location: "Emergency Route 3",
            status: "ONLINE",
            ai: "96.8%",
            alerts: 1,
            color: "text-pink-400",
            bg: "bg-pink-500/10"
        },

        {
            id: "CAM-006",
            location: "Metro Corridor",
            status: "ACTIVE",
            ai: "95.6%",
            alerts: 0,
            color: "text-blue-400",
            bg: "bg-blue-500/10"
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

                        Realtime Surveillance Grid

                    </h1>

                    <p className="
                        text-zinc-500
                        text-xl
                        max-w-4xl
                    ">

                        Enterprise AI-powered surveillance infrastructure
                        with realtime monitoring and threat intelligence.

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

                    48 CAMERAS LIVE

                </div>

            </div>


            {/* =====================================
                GRID
            ====================================== */}

            <div className="
                grid
                md:grid-cols-2
                xl:grid-cols-3
                gap-6
            ">

                {
                    cameras.map((camera, index) => (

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
                                y: -6
                            }}

                            className="
                                relative
                                overflow-hidden
                                rounded-[2rem]
                                bg-black/30
                                border
                                border-zinc-800
                            "
                        >

                            {/* CAMERA VIEW */}

                            <div className="
                                relative
                                h-[220px]
                                overflow-hidden
                                border-b
                                border-zinc-800
                                bg-gradient-to-br
                                from-zinc-900
                                to-black
                            ">

                                {/* GLOW */}

                                <div className={`
                                    absolute
                                    top-0
                                    right-0
                                    w-[200px]
                                    h-[200px]
                                    rounded-full
                                    blur-3xl

                                    ${camera.bg}
                                `} />


                                {/* LIVE FEED */}

                                <div className="
                                    absolute
                                    inset-0
                                    flex
                                    items-center
                                    justify-center
                                ">

                                    <div className="
                                        relative
                                    ">

                                        <div className={`
                                            w-28
                                            h-28
                                            rounded-[2rem]
                                            flex
                                            items-center
                                            justify-center

                                            ${camera.bg}
                                            ${camera.color}
                                        `}>

                                            <Camera size={48} />

                                        </div>


                                        {/* RADAR */}

                                        <div className="
                                            absolute
                                            inset-0
                                            rounded-[2rem]
                                            border
                                            border-white/10
                                            animate-ping
                                        " />

                                    </div>

                                </div>


                                {/* LIVE BADGE */}

                                <div className="
                                    absolute
                                    top-5
                                    left-5
                                    flex
                                    items-center
                                    gap-2
                                    px-4
                                    py-2
                                    rounded-xl
                                    bg-black/50
                                    backdrop-blur-xl
                                    text-green-400
                                    text-sm
                                    font-bold
                                ">

                                    <div className="
                                        w-2
                                        h-2
                                        rounded-full
                                        bg-green-500
                                        animate-pulse
                                    " />

                                    LIVE

                                </div>


                                {/* ALERTS */}

                                <div className="
                                    absolute
                                    top-5
                                    right-5
                                    px-4
                                    py-2
                                    rounded-xl
                                    bg-black/50
                                    backdrop-blur-xl
                                    text-white
                                    text-sm
                                    font-bold
                                ">

                                    Alerts:
                                    {" "}
                                    {camera.alerts}

                                </div>

                            </div>


                            {/* CONTENT */}

                            <div className="
                                p-6
                            ">

                                <div className="
                                    flex
                                    items-center
                                    justify-between
                                    mb-5
                                ">

                                    <div>

                                        <h1 className="
                                            text-2xl
                                            font-black
                                            text-white
                                            mb-2
                                        ">

                                            {camera.id}

                                        </h1>

                                        <p className="
                                            text-zinc-500
                                        ">

                                            {camera.location}

                                        </p>

                                    </div>


                                    <div className={`
                                        px-4
                                        py-3
                                        rounded-2xl
                                        font-bold

                                        ${camera.bg}
                                        ${camera.color}
                                    `}>

                                        {camera.status}

                                    </div>

                                </div>


                                {/* STATS */}

                                <div className="
                                    grid
                                    grid-cols-2
                                    gap-4
                                    mb-5
                                ">

                                    <div className="
                                        p-4
                                        rounded-2xl
                                        bg-zinc-950
                                        border
                                        border-zinc-800
                                    ">

                                        <div className="
                                            flex
                                            items-center
                                            gap-3
                                            mb-3
                                        ">

                                            <Brain
                                                size={18}
                                                className="
                                                    text-cyan-400
                                                "
                                            />

                                            <span className="
                                                text-zinc-500
                                                text-sm
                                            ">

                                                AI Accuracy

                                            </span>

                                        </div>

                                        <h1 className="
                                            text-2xl
                                            font-black
                                            text-white
                                        ">

                                            {camera.ai}

                                        </h1>

                                    </div>


                                    <div className="
                                        p-4
                                        rounded-2xl
                                        bg-zinc-950
                                        border
                                        border-zinc-800
                                    ">

                                        <div className="
                                            flex
                                            items-center
                                            gap-3
                                            mb-3
                                        ">

                                            <Activity
                                                size={18}
                                                className="
                                                    text-green-400
                                                "
                                            />

                                            <span className="
                                                text-zinc-500
                                                text-sm
                                            ">

                                                Status

                                            </span>

                                        </div>

                                        <h1 className="
                                            text-xl
                                            font-black
                                            text-white
                                        ">

                                            ACTIVE

                                        </h1>

                                    </div>

                                </div>


                                {/* FOOTER */}

                                <div className="
                                    flex
                                    items-center
                                    justify-between
                                    gap-4
                                ">

                                    <div className="
                                        flex
                                        items-center
                                        gap-3
                                        text-zinc-500
                                        text-sm
                                    ">

                                        <Wifi size={16} />

                                        Infrastructure Online

                                    </div>


                                    <div className="
                                        flex
                                        items-center
                                        gap-3
                                    ">

                                        {
                                            camera.alerts > 0

                                            ?

                                            <AlertTriangle
                                                size={18}
                                                className="
                                                    text-yellow-400
                                                "
                                            />

                                            :

                                            <CheckCircle2
                                                size={18}
                                                className="
                                                    text-green-400
                                                "
                                            />
                                        }

                                        <Eye
                                            size={18}
                                            className="
                                                text-cyan-400
                                            "
                                        />

                                    </div>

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
                            icon: <Radar />,
                            title: "Threat Detection",
                            value: "99.1%"
                        },

                        {
                            icon: <ShieldCheck />,
                            title: "Infrastructure",
                            value: "SECURE"
                        },

                        {
                            icon: <Siren />,
                            title: "Emergency Nodes",
                            value: "12"
                        },

                        {
                            icon: <Wifi />,
                            title: "Network Status",
                            value: "ONLINE"
                        }

                    ].map((item, index) => (

                        <motion.div

                            key={index}

                            whileHover={{
                                y: -4
                            }}

                            className="
                                p-6
                                rounded-[2rem]
                                bg-black/30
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