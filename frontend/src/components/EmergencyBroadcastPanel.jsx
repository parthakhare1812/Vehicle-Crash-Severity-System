import { useState } from "react";

import { motion } from "framer-motion";

import {

    Siren,
    AlertTriangle,
    Radio,
    Send,
    BellRing,
    ShieldAlert,
    CheckCircle2,
    Wifi,
    Globe,
    Activity,
    Users,
    MapPinned

} from "lucide-react";


export default function EmergencyBroadcastPanel() {

    // =====================================================
    // STATES
    // =====================================================

    const [message, setMessage] =
        useState("");

    const [severity, setSeverity] =
        useState("CRITICAL");

    const [location, setLocation] =
        useState("Central Infrastructure");

    const [sending, setSending] =
        useState(false);

    const [sent, setSent] =
        useState(false);


    // =====================================================
    // SEND
    // =====================================================

    const handleBroadcast = async () => {

        if (!message) return;

        setSending(true);

        setSent(false);

        setTimeout(() => {

            setSending(false);

            setSent(true);

            setMessage("");

        }, 2000);
    };


    // =====================================================
    // ALERTS
    // =====================================================

    const activeAlerts = [

        {
            title: "Highway Collision Risk",
            severity: "CRITICAL",
            location: "Highway A-17"
        },

        {
            title: "Infrastructure Security Alert",
            severity: "HIGH",
            location: "Sector 12"
        },

        {
            title: "Traffic Congestion Warning",
            severity: "MEDIUM",
            location: "Smart Junction 8"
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

                        Emergency Broadcast Center

                    </h1>

                    <p className="
                        text-zinc-500
                    ">

                        Enterprise emergency infrastructure communication system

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

                    EMERGENCY ACTIVE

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
                    LEFT
                ================================== */}

                <div className="
                    space-y-6
                ">

                    {/* FORM */}

                    <div className="
                        p-6
                        rounded-[2rem]
                        bg-black/30
                        border
                        border-zinc-800
                    ">

                        <div className="
                            flex
                            items-center
                            gap-4
                            mb-8
                        ">

                            <div className="
                                w-16
                                h-16
                                rounded-[2rem]
                                bg-red-500/10
                                text-red-400
                                flex
                                items-center
                                justify-center
                            ">

                                <Siren size={30} />

                            </div>

                            <div>

                                <h1 className="
                                    text-2xl
                                    font-black
                                    text-white
                                ">

                                    Broadcast Alert

                                </h1>

                                <p className="
                                    text-zinc-500
                                ">

                                    Send realtime emergency notifications

                                </p>

                            </div>

                        </div>


                        {/* SEVERITY */}

                        <div className="
                            mb-5
                        ">

                            <label className="
                                block
                                text-zinc-400
                                mb-3
                                font-semibold
                            ">

                                Severity Level

                            </label>

                            <select

                                value={severity}

                                onChange={(e) =>

                                    setSeverity(
                                        e.target.value
                                    )
                                }

                                className="
                                    w-full
                                    p-4
                                    rounded-2xl
                                    bg-black/30
                                    border
                                    border-zinc-800
                                    text-white
                                "
                            >

                                <option>
                                    CRITICAL
                                </option>

                                <option>
                                    HIGH
                                </option>

                                <option>
                                    MEDIUM
                                </option>

                                <option>
                                    LOW
                                </option>

                            </select>

                        </div>


                        {/* LOCATION */}

                        <div className="
                            mb-5
                        ">

                            <label className="
                                block
                                text-zinc-400
                                mb-3
                                font-semibold
                            ">

                                Emergency Location

                            </label>

                            <input

                                type="text"

                                value={location}

                                onChange={(e) =>

                                    setLocation(
                                        e.target.value
                                    )
                                }

                                className="
                                    w-full
                                    p-4
                                    rounded-2xl
                                    bg-black/30
                                    border
                                    border-zinc-800
                                    text-white
                                "
                            />

                        </div>


                        {/* MESSAGE */}

                        <div className="
                            mb-6
                        ">

                            <label className="
                                block
                                text-zinc-400
                                mb-3
                                font-semibold
                            ">

                                Emergency Message

                            </label>

                            <textarea

                                rows={6}

                                value={message}

                                onChange={(e) =>

                                    setMessage(
                                        e.target.value
                                    )
                                }

                                placeholder="
                                    Enter emergency broadcast message...
                                "

                                className="
                                    w-full
                                    p-4
                                    rounded-2xl
                                    bg-black/30
                                    border
                                    border-zinc-800
                                    text-white
                                    resize-none
                                "
                            />

                        </div>


                        {/* BUTTON */}

                        <motion.button

                            whileHover={{
                                scale: 1.02
                            }}

                            whileTap={{
                                scale: 0.97
                            }}

                            onClick={handleBroadcast}

                            disabled={sending}

                            className="
                                w-full
                                py-5
                                rounded-[1.5rem]
                                bg-gradient-to-r
                                from-red-500
                                to-red-700
                                text-white
                                text-xl
                                font-black
                                flex
                                items-center
                                justify-center
                                gap-4
                            "
                        >

                            {
                                sending

                                ?

                                "Broadcasting..."

                                :

                                <>
                                    <Send size={24} />

                                    Send Emergency Broadcast
                                </>
                            }

                        </motion.button>


                        {/* SUCCESS */}

                        {
                            sent && (

                                <motion.div

                                    initial={{
                                        opacity: 0
                                    }}

                                    animate={{
                                        opacity: 1
                                    }}

                                    className="
                                        mt-5
                                        p-5
                                        rounded-2xl
                                        bg-green-500/10
                                        border
                                        border-green-500/20
                                        flex
                                        items-center
                                        gap-4
                                        text-green-400
                                        font-bold
                                    "
                                >

                                    <CheckCircle2 size={22} />

                                    Emergency broadcast sent successfully

                                </motion.div>
                            )
                        }

                    </div>

                </div>


                {/* =================================
                    RIGHT
                ================================== */}

                <div className="
                    space-y-6
                ">

                    {/* ACTIVE ALERTS */}

                    <div className="
                        p-6
                        rounded-[2rem]
                        bg-black/30
                        border
                        border-zinc-800
                    ">

                        <div className="
                            flex
                            items-center
                            justify-between
                            mb-8
                        ">

                            <h1 className="
                                text-2xl
                                font-black
                                text-white
                            ">

                                Active Emergencies

                            </h1>

                            <div className="
                                px-4
                                py-2
                                rounded-xl
                                bg-red-500/10
                                text-red-400
                                font-bold
                            ">

                                3 ACTIVE

                            </div>

                        </div>


                        <div className="
                            space-y-4
                        ">

                            {
                                activeAlerts.map((item, index) => (

                                    <motion.div

                                        key={index}

                                        whileHover={{
                                            scale: 1.01
                                        }}

                                        className="
                                            p-5
                                            rounded-2xl
                                            bg-zinc-950
                                            border
                                            border-zinc-800
                                        "
                                    >

                                        <div className="
                                            flex
                                            items-center
                                            justify-between
                                            mb-4
                                        ">

                                            <div className="
                                                flex
                                                items-center
                                                gap-4
                                            ">

                                                <div className="
                                                    w-14
                                                    h-14
                                                    rounded-2xl
                                                    bg-red-500/10
                                                    text-red-400
                                                    flex
                                                    items-center
                                                    justify-center
                                                ">

                                                    <AlertTriangle
                                                        size={24}
                                                    />

                                                </div>

                                                <div>

                                                    <h1 className="
                                                        text-white
                                                        font-bold
                                                        mb-1
                                                    ">

                                                        {item.title}

                                                    </h1>

                                                    <p className="
                                                        text-zinc-500
                                                        text-sm
                                                    ">

                                                        {item.location}

                                                    </p>

                                                </div>

                                            </div>


                                            <div className="
                                                px-4
                                                py-2
                                                rounded-xl
                                                bg-red-500/10
                                                text-red-400
                                                font-bold
                                                text-sm
                                            ">

                                                {item.severity}

                                            </div>

                                        </div>

                                    </motion.div>
                                ))
                            }

                        </div>

                    </div>


                    {/* STATS */}

                    <div className="
                        grid
                        grid-cols-2
                        gap-5
                    ">

                        {
                            [

                                {
                                    title: "Emergency Nodes",
                                    value: "48",
                                    icon: <Radio />,
                                    color: "text-red-400",
                                    bg: "bg-red-500/10"
                                },

                                {
                                    title: "Connected Users",
                                    value: "12K",
                                    icon: <Users />,
                                    color: "text-cyan-400",
                                    bg: "bg-cyan-500/10"
                                },

                                {
                                    title: "Infrastructure",
                                    value: "ONLINE",
                                    icon: <Wifi />,
                                    color: "text-green-400",
                                    bg: "bg-green-500/10"
                                },

                                {
                                    title: "Coverage",
                                    value: "CITY-WIDE",
                                    icon: <Globe />,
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


                    {/* FOOTER */}

                    <motion.div

                        whileHover={{
                            scale: 1.01
                        }}

                        className="
                            p-6
                            rounded-[2rem]
                            bg-gradient-to-r
                            from-red-500/10
                            to-orange-500/10
                            border
                            border-red-500/20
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

                            <div className="
                                w-16
                                h-16
                                rounded-2xl
                                bg-red-500/20
                                text-red-400
                                flex
                                items-center
                                justify-center
                            ">

                                <MapPinned size={30} />

                            </div>

                            <div>

                                <h1 className="
                                    text-2xl
                                    font-black
                                    text-white
                                    mb-2
                                ">

                                    Emergency Network Operational

                                </h1>

                                <p className="
                                    text-zinc-400
                                ">

                                    Realtime city-wide emergency infrastructure active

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
                            bg-red-500/20
                            text-red-400
                            font-bold
                        ">

                            <Activity size={18} />

                            LIVE

                        </div>

                    </motion.div>

                </div>

            </div>

        </div>
    );
}