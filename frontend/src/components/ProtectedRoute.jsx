import { Navigate } from "react-router-dom";

import { motion } from "framer-motion";

import {

    ShieldCheck,
    Lock,
    LoaderCircle

} from "lucide-react";

import { useEffect, useState } from "react";


export default function ProtectedRoute({

    children

}) {

    // =====================================================
    // STATES
    // =====================================================

    const [loading, setLoading] =
        useState(true);

    const [authenticated, setAuthenticated] =
        useState(false);


    // =====================================================
    // AUTH CHECK
    // =====================================================

    useEffect(() => {

        const checkAuth = async () => {

            try {

                const token =
                    localStorage.getItem(
                        "token"
                    );

                if (!token) {

                    setAuthenticated(false);

                } else {

                    // =================================================
                    // JWT VALIDATION
                    // =================================================

                    try {

                        const payload = JSON.parse(

                            atob(
                                token.split(".")[1]
                            )
                        );

                        const currentTime =
                            Date.now() / 1000;

                        // =============================================
                        // TOKEN EXPIRED
                        // =============================================

                        if (

                            payload.exp &&

                            payload.exp < currentTime
                        ) {

                            localStorage.removeItem(
                                "token"
                            );

                            setAuthenticated(false);

                        } else {

                            setAuthenticated(true);
                        }

                    } catch (err) {

                        console.log(err);

                        localStorage.removeItem(
                            "token"
                        );

                        setAuthenticated(false);
                    }
                }

            } catch (err) {

                console.log(err);

                setAuthenticated(false);

            } finally {

                setTimeout(() => {

                    setLoading(false);

                }, 1200);
            }
        };

        checkAuth();

    }, []);


    // =====================================================
    // LOADING SCREEN
    // =====================================================

    if (loading) {

        return (

            <div className="
                relative
                min-h-screen
                overflow-hidden
                bg-black
                flex
                items-center
                justify-center
                text-white
            ">

                {/* GLOW */}

                <div className="
                    absolute
                    top-[-200px]
                    left-[-200px]
                    w-[500px]
                    h-[500px]
                    rounded-full
                    bg-red-500/10
                    blur-3xl
                " />

                <div className="
                    absolute
                    bottom-[-200px]
                    right-[-200px]
                    w-[500px]
                    h-[500px]
                    rounded-full
                    bg-cyan-500/10
                    blur-3xl
                " />


                {/* CONTENT */}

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
                        text-center
                    "
                >

                    <div className="
                        w-40
                        h-40
                        rounded-[3rem]
                        bg-red-500/10
                        border
                        border-red-500/20
                        flex
                        items-center
                        justify-center
                        mx-auto
                        mb-10
                    ">

                        <LoaderCircle

                            size={70}

                            className="
                                animate-spin
                                text-red-500
                            "
                        />

                    </div>


                    <h1 className="
                        text-6xl
                        font-black
                        mb-5
                    ">

                        Verifying Access

                    </h1>

                    <p className="
                        text-zinc-500
                        text-2xl
                        max-w-2xl
                    ">

                        Authenticating enterprise infrastructure access...

                    </p>

                </motion.div>

            </div>
        );
    }


    // =====================================================
    // NOT AUTHENTICATED
    // =====================================================

    if (!authenticated) {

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
                text-white
            ">

                {/* GLOW */}

                <div className="
                    absolute
                    top-[-200px]
                    left-[-200px]
                    w-[500px]
                    h-[500px]
                    rounded-full
                    bg-red-500/10
                    blur-3xl
                " />

                <div className="
                    absolute
                    bottom-[-200px]
                    right-[-200px]
                    w-[500px]
                    h-[500px]
                    rounded-full
                    bg-cyan-500/10
                    blur-3xl
                " />


                {/* CONTENT */}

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
                        z-10
                        max-w-3xl
                        w-full
                        rounded-[3rem]
                        bg-white/5
                        backdrop-blur-2xl
                        border
                        border-zinc-800
                        p-16
                        text-center
                    "
                >

                    {/* ICON */}

                    <div className="
                        w-40
                        h-40
                        rounded-[3rem]
                        bg-red-500/10
                        border
                        border-red-500/20
                        flex
                        items-center
                        justify-center
                        mx-auto
                        mb-10
                    ">

                        <Lock

                            size={70}

                            className="
                                text-red-500
                            "
                        />

                    </div>


                    {/* TEXT */}

                    <h1 className="
                        text-6xl
                        font-black
                        mb-5
                    ">

                        Access Denied

                    </h1>

                    <p className="
                        text-zinc-400
                        text-2xl
                        leading-relaxed
                        mb-12
                    ">

                        You must authenticate before accessing
                        enterprise AI infrastructure systems.

                    </p>


                    {/* BUTTON */}

                    <motion.a

                        whileHover={{
                            scale: 1.04
                        }}

                        whileTap={{
                            scale: 0.97
                        }}

                        href="/login"

                        className="
                            inline-flex
                            items-center
                            gap-4
                            px-10
                            py-5
                            rounded-[1.7rem]
                            bg-gradient-to-r
                            from-red-500
                            to-red-700
                            text-xl
                            font-black
                        "
                    >

                        <ShieldCheck size={26} />

                        Authenticate Access

                    </motion.a>


                    {/* STATUS */}

                    <div className="
                        mt-12
                        p-6
                        rounded-[2rem]
                        bg-black/30
                        border
                        border-zinc-800
                        flex
                        items-center
                        justify-between
                    ">

                        <div className="
                            text-left
                        ">

                            <h1 className="
                                text-white
                                font-bold
                                mb-2
                            ">

                                Enterprise Security Layer

                            </h1>

                            <p className="
                                text-zinc-500
                            ">

                                JWT Protected Infrastructure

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

                            BLOCKED

                        </div>

                    </div>

                </motion.div>

            </div>
        );
    }


    // =====================================================
    // AUTHORIZED
    // =====================================================

    return children;
}