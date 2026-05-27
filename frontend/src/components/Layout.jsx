import { useState } from "react";

import {

    LayoutDashboard,
    Activity,
    ShieldAlert,
    Car,
    Settings,
    Radio,
    BellRing,
    Brain,
    ChevronLeft,
    ChevronRight,
    LogOut,
    User,
    ShieldCheck

} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";

import { motion } from "framer-motion";


export default function Layout({ children }) {

    // =====================================================
    // STATES
    // =====================================================

    const [collapsed, setCollapsed] =
        useState(false);

    const navigate = useNavigate();


    // =====================================================
    // LOGOUT
    // =====================================================

    const handleLogout = () => {

        localStorage.removeItem("token");

        navigate("/");
    };


    // =====================================================
    // NAVIGATION
    // =====================================================

    const navItems = [

        {
            title: "Dashboard",
            path: "/dashboard",
            icon: <LayoutDashboard />
        },

        {
            title: "Analytics",
            path: "/analytics",
            icon: <Brain />
        },

        {
            title: "Realtime",
            path: "/realtime",
            icon: <Radio />
        },

        {
            title: "Vehicles",
            path: "/vehicles",
            icon: <Car />
        },

        {
            title: "Security",
            path: "/security",
            icon: <ShieldAlert />
        },

        {
            title: "Modules",
            path: "/modules",
            icon: <Activity />
        },

        {
            title: "Settings",
            path: "/settings",
            icon: <Settings />
        }

    ];


    return (

        <div className="
            min-h-screen
            bg-black
            text-white
            flex
        ">

            {/* =====================================
                SIDEBAR
            ====================================== */}

            <motion.div

                animate={{
                    width:
                        collapsed
                        ?
                        110
                        :
                        320
                }}

                className="
                    relative
                    border-r
                    border-zinc-800
                    bg-zinc-950
                    flex
                    flex-col
                    justify-between
                    overflow-hidden
                "
            >

                {/* GLOW */}

                <div className="
                    absolute
                    top-0
                    right-0
                    w-[220px]
                    h-[220px]
                    rounded-full
                    bg-red-500/10
                    blur-3xl
                " />


                {/* TOP */}

                <div className="
                    relative
                    z-10
                ">

                    {/* HEADER */}

                    <div className="
                        flex
                        items-center
                        justify-between
                        p-6
                        border-b
                        border-zinc-800
                    ">

                        {
                            !collapsed && (

                                <div>

                                    <h1 className="
                                        text-3xl
                                        font-black
                                        text-white
                                        mb-1
                                    ">

                                        Enterprise AI

                                    </h1>

                                    <p className="
                                        text-zinc-500
                                        text-sm
                                    ">

                                        Smart Infrastructure

                                    </p>

                                </div>
                            )
                        }


                        <button

                            onClick={() =>

                                setCollapsed(
                                    !collapsed
                                )
                            }

                            className="
                                w-14
                                h-14
                                rounded-2xl
                                bg-red-500/10
                                text-red-400
                                flex
                                items-center
                                justify-center
                            "
                        >

                            {
                                collapsed

                                ?

                                <ChevronRight size={22} />

                                :

                                <ChevronLeft size={22} />
                            }

                        </button>

                    </div>


                    {/* NAVIGATION */}

                    <div className="
                        p-5
                        space-y-3
                    ">

                        {
                            navItems.map((item, index) => (

                                <NavLink

                                    key={index}

                                    to={item.path}

                                    className={({ isActive }) => `
                                        flex
                                        items-center
                                        gap-5
                                        px-5
                                        py-5
                                        rounded-[1.7rem]
                                        transition-all

                                        ${
                                            isActive

                                            ?

                                            "bg-red-500 text-white"

                                            :

                                            "bg-black/30 text-zinc-400 hover:bg-white/5"
                                        }
                                    `}
                                >

                                    <div className="
                                        flex
                                        items-center
                                        justify-center
                                    ">

                                        {item.icon}

                                    </div>

                                    {
                                        !collapsed && (

                                            <span className="
                                                font-bold
                                                text-lg
                                            ">

                                                {item.title}

                                            </span>
                                        )
                                    }

                                </NavLink>
                            ))
                        }

                    </div>

                </div>


                {/* BOTTOM */}

                <div className="
                    relative
                    z-10
                    p-5
                    border-t
                    border-zinc-800
                ">

                    {/* PROFILE */}

                    <div className="
                        mb-5
                        p-5
                        rounded-[2rem]
                        bg-black/30
                        border
                        border-zinc-800
                    ">

                        <div className="
                            flex
                            items-center
                            gap-4
                        ">

                            <div className="
                                w-16
                                h-16
                                rounded-2xl
                                bg-cyan-500/10
                                text-cyan-400
                                flex
                                items-center
                                justify-center
                            ">

                                <User size={28} />

                            </div>

                            {
                                !collapsed && (

                                    <div>

                                        <h1 className="
                                            text-xl
                                            font-black
                                            text-white
                                            mb-1
                                        ">

                                            Admin Access

                                        </h1>

                                        <p className="
                                            text-zinc-500
                                            text-sm
                                        ">

                                            Enterprise Operator

                                        </p>

                                    </div>
                                )
                            }

                        </div>

                    </div>


                    {/* STATUS */}

                    <div className="
                        mb-5
                        p-5
                        rounded-[2rem]
                        bg-green-500/10
                        border
                        border-green-500/20
                        flex
                        items-center
                        gap-4
                    ">

                        <div className="
                            w-14
                            h-14
                            rounded-2xl
                            bg-green-500/20
                            text-green-400
                            flex
                            items-center
                            justify-center
                        ">

                            <ShieldCheck size={24} />

                        </div>

                        {
                            !collapsed && (

                                <div>

                                    <h1 className="
                                        text-white
                                        font-bold
                                        mb-1
                                    ">

                                        Infrastructure Secure

                                    </h1>

                                    <p className="
                                        text-green-400
                                        text-sm
                                    ">

                                        Realtime monitoring active

                                    </p>

                                </div>
                            )
                        }

                    </div>


                    {/* LOGOUT */}

                    <button

                        onClick={handleLogout}

                        className="
                            w-full
                            py-5
                            rounded-[1.7rem]
                            bg-red-500/10
                            border
                            border-red-500/20
                            text-red-400
                            font-bold
                            flex
                            items-center
                            justify-center
                            gap-4
                        "
                    >

                        <LogOut size={22} />

                        {
                            !collapsed &&
                            "Logout"
                        }

                    </button>

                </div>

            </motion.div>


            {/* =====================================
                MAIN
            ====================================== */}

            <div className="
                flex-1
                overflow-auto
            ">

                {/* TOPBAR */}

                <div className="
                    sticky
                    top-0
                    z-50
                    backdrop-blur-2xl
                    bg-black/40
                    border-b
                    border-zinc-800
                    px-8
                    py-5
                    flex
                    items-center
                    justify-between
                ">

                    <div>

                        <h1 className="
                            text-3xl
                            font-black
                            text-white
                            mb-1
                        ">

                            Enterprise Monitoring Dashboard

                        </h1>

                        <p className="
                            text-zinc-500
                        ">

                            Realtime smart infrastructure control center

                        </p>

                    </div>


                    <div className="
                        flex
                        items-center
                        gap-5
                    ">

                        {/* ALERTS */}

                        <button className="
                            relative
                            w-16
                            h-16
                            rounded-2xl
                            bg-black/30
                            border
                            border-zinc-800
                            flex
                            items-center
                            justify-center
                            text-white
                        ">

                            <BellRing size={24} />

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

                        </button>


                        {/* STATUS */}

                        <div className="
                            flex
                            items-center
                            gap-3
                            px-5
                            py-4
                            rounded-2xl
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

                            SYSTEM ACTIVE

                        </div>

                    </div>

                </div>


                {/* CONTENT */}

                <div className="
                    p-8
                ">

                    {children}

                </div>

            </div>

        </div>
    );
}