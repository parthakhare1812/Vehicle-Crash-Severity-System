import { useEffect, useState } from "react";

import {

    Bell,
    Search,
    ShieldCheck,
    Wifi,
    Brain,
    Activity,
    ChevronDown,
    Clock3,
    Radio,
    Cpu,
    Database,
    AlertTriangle,
    UserCircle2

} from "lucide-react";

import { motion } from "framer-motion";


export default function Navbar() {

    // =====================================================
    // STATES
    // =====================================================

    const [time, setTime] =
        useState(new Date());

    const [notificationsOpen, setNotificationsOpen] =
        useState(false);

    const [profileOpen, setProfileOpen] =
        useState(false);

    const [search, setSearch] =
        useState("");


    // =====================================================
    // CLOCK
    // =====================================================

    useEffect(() => {

        const interval = setInterval(() => {

            setTime(new Date());

        }, 1000);

        return () => clearInterval(interval);

    }, []);


    // =====================================================
    // NOTIFICATIONS
    // =====================================================

    const notifications = [

        {
            title: "Realtime AI monitoring active",
            type: "success"
        },

        {
            title: "Emergency infrastructure online",
            type: "warning"
        },

        {
            title: "Security layer updated",
            type: "info"
        }

    ];


    return (

        <div className="
            sticky
            top-0
            z-50
            backdrop-blur-2xl
            bg-black/60
            border-b
            border-zinc-800
        ">

            <div className="
                px-8
                py-5
                flex
                items-center
                justify-between
                gap-8
            ">

                {/* =====================================
                    LEFT
                ====================================== */}

                <div className="
                    flex
                    items-center
                    gap-6
                    flex-1
                ">

                    {/* SEARCH */}

                    <div className="
                        relative
                        max-w-2xl
                        w-full
                    ">

                        <Search

                            size={22}

                            className="
                                absolute
                                left-5
                                top-1/2
                                -translate-y-1/2
                                text-zinc-500
                            "
                        />

                        <input

                            type="text"

                            placeholder="
                                Search enterprise infrastructure...
                            "

                            value={search}

                            onChange={(e) =>

                                setSearch(e.target.value)
                            }

                            className="
                                w-full
                                pl-14
                                pr-5
                                py-4
                                rounded-[1.5rem]
                                bg-white/5
                                border
                                border-zinc-800
                                outline-none
                                text-white
                            "
                        />

                    </div>


                    {/* LIVE STATUS */}

                    <motion.div

                        whileHover={{
                            scale: 1.03
                        }}

                        className="
                            hidden
                            xl:flex
                            items-center
                            gap-4
                            px-5
                            py-4
                            rounded-[1.5rem]
                            bg-green-500/10
                            border
                            border-green-500/20
                            whitespace-nowrap
                        "
                    >

                        <div className="
                            w-3
                            h-3
                            rounded-full
                            bg-green-500
                            animate-pulse
                        " />

                        <span className="
                            text-green-400
                            font-bold
                        ">

                            Infrastructure Live

                        </span>

                    </motion.div>

                </div>


                {/* =====================================
                    RIGHT
                ====================================== */}

                <div className="
                    flex
                    items-center
                    gap-5
                ">

                    {/* CLOCK */}

                    <motion.div

                        whileHover={{
                            scale: 1.03
                        }}

                        className="
                            hidden
                            lg:flex
                            items-center
                            gap-4
                            px-5
                            py-4
                            rounded-[1.5rem]
                            bg-white/5
                            border
                            border-zinc-800
                        "
                    >

                        <Clock3
                            size={20}
                            className="
                                text-red-400
                            "
                        />

                        <div>

                            <h1 className="
                                text-white
                                font-bold
                            ">

                                {
                                    time.toLocaleTimeString()
                                }

                            </h1>

                            <p className="
                                text-zinc-500
                                text-sm
                            ">

                                Live System Time

                            </p>

                        </div>

                    </motion.div>


                    {/* AI STATUS */}

                    <motion.div

                        whileHover={{
                            scale: 1.03
                        }}

                        className="
                            hidden
                            xl:flex
                            items-center
                            gap-4
                            px-5
                            py-4
                            rounded-[1.5rem]
                            bg-cyan-500/10
                            border
                            border-cyan-500/20
                        "
                    >

                        <Brain
                            size={22}
                            className="
                                text-cyan-400
                            "
                        />

                        <div>

                            <h1 className="
                                text-cyan-400
                                font-bold
                            ">

                                AI Monitoring

                            </h1>

                            <p className="
                                text-zinc-500
                                text-sm
                            ">

                                98.2% Accuracy

                            </p>

                        </div>

                    </motion.div>


                    {/* SYSTEM ICONS */}

                    <div className="
                        hidden
                        md:flex
                        items-center
                        gap-3
                    ">

                        {
                            [

                                {
                                    icon: <Radio size={20} />,
                                    color: "text-red-400",
                                    bg: "bg-red-500/10"
                                },

                                {
                                    icon: <Database size={20} />,
                                    color: "text-green-400",
                                    bg: "bg-green-500/10"
                                },

                                {
                                    icon: <Cpu size={20} />,
                                    color: "text-yellow-400",
                                    bg: "bg-yellow-500/10"
                                },

                                {
                                    icon: <Wifi size={20} />,
                                    color: "text-cyan-400",
                                    bg: "bg-cyan-500/10"
                                }

                            ].map((item, index) => (

                                <motion.div

                                    key={index}

                                    whileHover={{
                                        scale: 1.08
                                    }}

                                    className={`
                                        w-14
                                        h-14
                                        rounded-2xl
                                        flex
                                        items-center
                                        justify-center
                                        border
                                        border-zinc-800

                                        ${item.bg}
                                        ${item.color}
                                    `}
                                >

                                    {item.icon}

                                </motion.div>
                            ))
                        }

                    </div>


                    {/* NOTIFICATIONS */}

                    <div className="
                        relative
                    ">

                        <motion.button

                            whileHover={{
                                scale: 1.08
                            }}

                            whileTap={{
                                scale: 0.96
                            }}

                            onClick={() =>

                                setNotificationsOpen(
                                    !notificationsOpen
                                )
                            }

                            className="
                                relative
                                w-14
                                h-14
                                rounded-2xl
                                bg-white/5
                                border
                                border-zinc-800
                                flex
                                items-center
                                justify-center
                            "
                        >

                            <Bell
                                size={22}
                                className="
                                    text-white
                                "
                            />

                            <div className="
                                absolute
                                top-3
                                right-3
                                w-3
                                h-3
                                rounded-full
                                bg-red-500
                                animate-pulse
                            " />

                        </motion.button>


                        {/* DROPDOWN */}

                        {
                            notificationsOpen && (

                                <motion.div

                                    initial={{
                                        opacity: 0,
                                        y: 10
                                    }}

                                    animate={{
                                        opacity: 1,
                                        y: 0
                                    }}

                                    className="
                                        absolute
                                        right-0
                                        top-20
                                        w-[380px]
                                        rounded-[2rem]
                                        bg-zinc-950
                                        border
                                        border-zinc-800
                                        p-6
                                        shadow-2xl
                                    "
                                >

                                    <div className="
                                        flex
                                        items-center
                                        justify-between
                                        mb-6
                                    ">

                                        <h1 className="
                                            text-2xl
                                            font-black
                                            text-white
                                        ">

                                            Notifications

                                        </h1>

                                        <div className="
                                            px-3
                                            py-1
                                            rounded-xl
                                            bg-red-500/10
                                            text-red-400
                                            text-sm
                                            font-bold
                                        ">

                                            3 New

                                        </div>

                                    </div>


                                    <div className="
                                        space-y-4
                                    ">

                                        {
                                            notifications.map((item, index) => (

                                                <div

                                                    key={index}

                                                    className="
                                                        p-5
                                                        rounded-2xl
                                                        bg-black/30
                                                        border
                                                        border-zinc-800
                                                        flex
                                                        items-start
                                                        gap-4
                                                    "
                                                >

                                                    <div className="
                                                        w-12
                                                        h-12
                                                        rounded-xl
                                                        bg-red-500/10
                                                        flex
                                                        items-center
                                                        justify-center
                                                    ">

                                                        <AlertTriangle
                                                            size={20}
                                                            className="
                                                                text-red-400
                                                            "
                                                        />

                                                    </div>

                                                    <div>

                                                        <h1 className="
                                                            text-white
                                                            font-bold
                                                            mb-2
                                                        ">

                                                            {item.title}

                                                        </h1>

                                                        <p className="
                                                            text-zinc-500
                                                            text-sm
                                                        ">

                                                            Enterprise system
                                                            update

                                                        </p>

                                                    </div>

                                                </div>
                                            ))
                                        }

                                    </div>

                                </motion.div>
                            )
                        }

                    </div>


                    {/* PROFILE */}

                    <div className="
                        relative
                    ">

                        <motion.button

                            whileHover={{
                                scale: 1.03
                            }}

                            onClick={() =>

                                setProfileOpen(
                                    !profileOpen
                                )
                            }

                            className="
                                flex
                                items-center
                                gap-4
                                px-4
                                py-3
                                rounded-[1.5rem]
                                bg-white/5
                                border
                                border-zinc-800
                            "
                        >

                            <div className="
                                w-14
                                h-14
                                rounded-2xl
                                bg-gradient-to-br
                                from-red-500
                                to-red-700
                                flex
                                items-center
                                justify-center
                            ">

                                <UserCircle2
                                    size={28}
                                    className="
                                        text-white
                                    "
                                />

                            </div>

                            <div className="
                                hidden
                                lg:block
                                text-left
                            ">

                                <h1 className="
                                    text-white
                                    font-bold
                                ">

                                    Enterprise Admin

                                </h1>

                                <p className="
                                    text-zinc-500
                                    text-sm
                                ">

                                    Super Administrator

                                </p>

                            </div>

                            <ChevronDown
                                size={20}
                                className="
                                    text-zinc-500
                                "
                            />

                        </motion.button>


                        {/* PROFILE MENU */}

                        {
                            profileOpen && (

                                <motion.div

                                    initial={{
                                        opacity: 0,
                                        y: 10
                                    }}

                                    animate={{
                                        opacity: 1,
                                        y: 0
                                    }}

                                    className="
                                        absolute
                                        right-0
                                        top-20
                                        w-[320px]
                                        rounded-[2rem]
                                        bg-zinc-950
                                        border
                                        border-zinc-800
                                        p-6
                                        shadow-2xl
                                    "
                                >

                                    <div className="
                                        flex
                                        items-center
                                        gap-5
                                        mb-6
                                    ">

                                        <div className="
                                            w-16
                                            h-16
                                            rounded-2xl
                                            bg-gradient-to-br
                                            from-red-500
                                            to-red-700
                                            flex
                                            items-center
                                            justify-center
                                        ">

                                            <UserCircle2
                                                size={32}
                                                className="
                                                    text-white
                                                "
                                            />

                                        </div>

                                        <div>

                                            <h1 className="
                                                text-white
                                                font-bold
                                                text-lg
                                            ">

                                                Enterprise Admin

                                            </h1>

                                            <p className="
                                                text-zinc-500
                                            ">

                                                admin@smartroad.ai

                                            </p>

                                        </div>

                                    </div>


                                    <div className="
                                        space-y-3
                                    ">

                                        {
                                            [

                                                "Profile Settings",
                                                "Security Center",
                                                "Infrastructure",
                                                "Logout"

                                            ].map((item, index) => (

                                                <motion.button

                                                    key={index}

                                                    whileHover={{
                                                        x: 5
                                                    }}

                                                    className="
                                                        w-full
                                                        px-5
                                                        py-4
                                                        rounded-2xl
                                                        bg-black/30
                                                        border
                                                        border-zinc-800
                                                        text-left
                                                        font-semibold
                                                        text-zinc-300
                                                        hover:text-red-400
                                                    "
                                                >

                                                    {item}

                                                </motion.button>
                                            ))
                                        }

                                    </div>

                                </motion.div>
                            )
                        }

                    </div>

                </div>

            </div>

        </div>
    );
}