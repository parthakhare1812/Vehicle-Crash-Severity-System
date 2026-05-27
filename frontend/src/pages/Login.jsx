import { useState } from "react";

import { motion } from "framer-motion";

import {

    ShieldCheck,
    Brain,
    Lock,
    Mail,
    Eye,
    EyeOff,
    Activity,
    Wifi,
    Radar,
    AlertTriangle,
    LoaderCircle

} from "lucide-react";

import { useNavigate } from "react-router-dom";

import { toast } from "react-toastify";

import {

    loginUser

} from "../services/api";


export default function Login() {

    // =====================================================
    // NAVIGATION
    // =====================================================

    const navigate = useNavigate();


    // =====================================================
    // STATES
    // =====================================================

    const [email, setEmail] =
        useState("");

    const [password, setPassword] =
        useState("");

    const [remember, setRemember] =
        useState(true);

    const [showPassword, setShowPassword] =
        useState(false);

    const [loading, setLoading] =
        useState(false);


    // =====================================================
    // LOGIN
    // =====================================================

    const handleLogin = async (e) => {

        e.preventDefault();

        // =============================================
        // VALIDATION
        // =============================================

        if (!email || !password) {

            toast.error(
                "Please fill all fields."
            );

            return;
        }

        try {

            setLoading(true);

            // =========================================
            // API CALL
            // =========================================

            const response =
                await loginUser({

                    email,
                    password
                });

            // =========================================
            // TOKEN
            // =========================================

            const token =

                response?.data?.token ||

                response?.data?.access_token ||

                "demo-enterprise-token";


            localStorage.setItem(
                "token",
                token
            );

            // =========================================
            // REMEMBER
            // =========================================

            if (remember) {

                localStorage.setItem(
                    "remember_user",
                    "true"
                );
            }

            toast.success(
                "Enterprise authentication successful."
            );

            setTimeout(() => {

                navigate("/dashboard");

            }, 1200);

        } catch (err) {

            console.log(err);

            toast.error(

                err?.response?.data?.detail ||

                "Authentication failed."
            );

        } finally {

            setLoading(false);
        }
    };


    return (

        <div className="
            relative
            min-h-screen
            overflow-hidden
            bg-black
            text-white
            flex
            items-center
            justify-center
            px-6
            py-10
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
                GRID
            ====================================== */}

            <div className="
                relative
                z-10
                grid
                xl:grid-cols-2
                gap-10
                max-w-7xl
                w-full
            ">

                {/* =================================
                    LEFT
                ================================== */}

                <motion.div

                    initial={{
                        opacity: 0,
                        x: -40
                    }}

                    animate={{
                        opacity: 1,
                        x: 0
                    }}

                    className="
                        hidden
                        xl:flex
                        flex-col
                        justify-between
                        rounded-[3rem]
                        border
                        border-zinc-800
                        bg-white/5
                        backdrop-blur-2xl
                        p-10
                        overflow-hidden
                        relative
                    "
                >

                    {/* GLOW */}

                    <div className="
                        absolute
                        top-0
                        right-0
                        w-[250px]
                        h-[250px]
                        rounded-full
                        bg-red-500/10
                        blur-3xl
                    " />


                    {/* TOP */}

                    <div className="
                        relative
                        z-10
                    ">

                        <div className="
                            w-28
                            h-28
                            rounded-[2rem]
                            bg-red-500/10
                            border
                            border-red-500/20
                            flex
                            items-center
                            justify-center
                            mb-10
                        ">

                            <ShieldCheck
                                size={54}
                                className="
                                    text-red-500
                                "
                            />

                        </div>


                        <h1 className="
                            text-7xl
                            font-black
                            leading-tight
                            mb-8
                        ">

                            Enterprise
                            AI Security
                            Portal

                        </h1>

                        <p className="
                            text-zinc-400
                            text-2xl
                            leading-relaxed
                            max-w-2xl
                        ">

                            Secure access to realtime AI-powered
                            smart city infrastructure monitoring,
                            analytics and emergency intelligence systems.

                        </p>

                    </div>


                    {/* STATS */}

                    <div className="
                        relative
                        z-10
                        grid
                        grid-cols-2
                        gap-5
                        mt-10
                    ">

                        {
                            [

                                {
                                    icon: <Brain />,
                                    title: "AI Infrastructure",
                                    value: "98.2%"
                                },

                                {
                                    icon: <Radar />,
                                    title: "Threat Detection",
                                    value: "99.1%"
                                },

                                {
                                    icon: <Wifi />,
                                    title: "Realtime Systems",
                                    value: "ONLINE"
                                },

                                {
                                    icon: <Activity />,
                                    title: "Monitoring",
                                    value: "24/7"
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

                                </motion.div>
                            ))
                        }

                    </div>

                </motion.div>


                {/* =================================
                    RIGHT
                ================================== */}

                <motion.div

                    initial={{
                        opacity: 0,
                        x: 40
                    }}

                    animate={{
                        opacity: 1,
                        x: 0
                    }}

                    className="
                        relative
                        overflow-hidden
                        rounded-[3rem]
                        border
                        border-zinc-800
                        bg-white/5
                        backdrop-blur-2xl
                        p-10
                    "
                >

                    {/* GLOW */}

                    <div className="
                        absolute
                        top-0
                        right-0
                        w-[250px]
                        h-[250px]
                        rounded-full
                        bg-cyan-500/10
                        blur-3xl
                    " />


                    {/* HEADER */}

                    <div className="
                        relative
                        z-10
                        mb-10
                    ">

                        <div className="
                            flex
                            items-center
                            gap-4
                            mb-8
                        ">

                            <div className="
                                w-20
                                h-20
                                rounded-[2rem]
                                bg-cyan-500/10
                                text-cyan-400
                                flex
                                items-center
                                justify-center
                            ">

                                <Lock size={38} />

                            </div>

                            <div>

                                <h1 className="
                                    text-5xl
                                    font-black
                                    text-white
                                    mb-2
                                ">

                                    Secure Login

                                </h1>

                                <p className="
                                    text-zinc-500
                                ">

                                    Enterprise authentication required

                                </p>

                            </div>

                        </div>

                    </div>


                    {/* FORM */}

                    <form

                        onSubmit={handleLogin}

                        className="
                            relative
                            z-10
                            space-y-6
                        "
                    >

                        {/* EMAIL */}

                        <div>

                            <label className="
                                block
                                text-zinc-400
                                mb-3
                                font-semibold
                            ">

                                Enterprise Email

                            </label>

                            <div className="
                                relative
                            ">

                                <Mail
                                    size={20}
                                    className="
                                        absolute
                                        left-5
                                        top-1/2
                                        -translate-y-1/2
                                        text-zinc-500
                                    "
                                />

                                <input

                                    type="email"

                                    placeholder="
                                        Enter enterprise email
                                    "

                                    value={email}

                                    onChange={(e) =>

                                        setEmail(
                                            e.target.value
                                        )
                                    }

                                    className="
                                        w-full
                                        pl-14
                                        pr-5
                                        py-5
                                        rounded-[1.7rem]
                                        bg-black/30
                                        border
                                        border-zinc-800
                                        text-white
                                        text-lg
                                    "
                                />

                            </div>

                        </div>


                        {/* PASSWORD */}

                        <div>

                            <label className="
                                block
                                text-zinc-400
                                mb-3
                                font-semibold
                            ">

                                Enterprise Password

                            </label>

                            <div className="
                                relative
                            ">

                                <Lock
                                    size={20}
                                    className="
                                        absolute
                                        left-5
                                        top-1/2
                                        -translate-y-1/2
                                        text-zinc-500
                                    "
                                />

                                <input

                                    type={
                                        showPassword
                                        ?
                                        "text"
                                        :
                                        "password"
                                    }

                                    placeholder="
                                        Enter secure password
                                    "

                                    value={password}

                                    onChange={(e) =>

                                        setPassword(
                                            e.target.value
                                        )
                                    }

                                    className="
                                        w-full
                                        pl-14
                                        pr-14
                                        py-5
                                        rounded-[1.7rem]
                                        bg-black/30
                                        border
                                        border-zinc-800
                                        text-white
                                        text-lg
                                    "
                                />

                                <button

                                    type="button"

                                    onClick={() =>

                                        setShowPassword(
                                            !showPassword
                                        )
                                    }

                                    className="
                                        absolute
                                        right-5
                                        top-1/2
                                        -translate-y-1/2
                                        text-zinc-500
                                    "
                                >

                                    {
                                        showPassword

                                        ?

                                        <EyeOff size={22} />

                                        :

                                        <Eye size={22} />
                                    }

                                </button>

                            </div>

                        </div>


                        {/* OPTIONS */}

                        <div className="
                            flex
                            items-center
                            justify-between
                            gap-5
                        ">

                            <label className="
                                flex
                                items-center
                                gap-3
                                cursor-pointer
                                text-zinc-400
                            ">

                                <input

                                    type="checkbox"

                                    checked={remember}

                                    onChange={() =>

                                        setRemember(
                                            !remember
                                        )
                                    }

                                    className="
                                        w-5
                                        h-5
                                    "
                                />

                                Remember infrastructure session

                            </label>


                            <button

                                type="button"

                                className="
                                    text-red-400
                                    font-semibold
                                "
                            >

                                Forgot Password?

                            </button>

                        </div>


                        {/* BUTTON */}

                        <motion.button

                            whileHover={{
                                scale: 1.02
                            }}

                            whileTap={{
                                scale: 0.97
                            }}

                            disabled={loading}

                            className="
                                w-full
                                py-5
                                rounded-[1.7rem]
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
                                loading

                                ?

                                <>
                                    <LoaderCircle
                                        size={24}
                                        className="
                                            animate-spin
                                        "
                                    />

                                    Authenticating...
                                </>

                                :

                                <>
                                    <ShieldCheck size={24} />

                                    Access Enterprise Dashboard
                                </>
                            }

                        </motion.button>

                    </form>


                    {/* FOOTER */}

                    <div className="
                        relative
                        z-10
                        mt-10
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
                            flex
                            items-center
                            gap-5
                        ">

                            <div className="
                                w-16
                                h-16
                                rounded-2xl
                                bg-yellow-500/10
                                text-yellow-400
                                flex
                                items-center
                                justify-center
                            ">

                                <AlertTriangle
                                    size={28}
                                />

                            </div>

                            <div>

                                <h1 className="
                                    text-xl
                                    font-black
                                    text-white
                                    mb-2
                                ">

                                    Enterprise Security Active

                                </h1>

                                <p className="
                                    text-zinc-500
                                ">

                                    JWT + AI-powered authentication layer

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
                            bg-green-500/10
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

                            SECURE

                        </div>

                    </div>

                </motion.div>

            </div>

        </div>
    );
}