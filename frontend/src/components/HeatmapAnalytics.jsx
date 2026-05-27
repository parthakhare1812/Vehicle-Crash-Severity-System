import { useEffect, useState } from "react";

import { motion } from "framer-motion";

import {

    MapPinned,
    ShieldAlert,
    Activity,
    BrainCircuit,
    Radar,
    AlertTriangle,
    Siren,
    Globe2,
    Cpu,
    Zap,
    Database,
    Wifi,
    Gauge,
    BarChart3

} from "lucide-react";

import {
    createSocketConnection
} from "../services/socket";


export default function HeatmapAnalytics() {

    // =====================================================
    // INCIDENTS
    // =====================================================

    const [incidents, setIncidents] =
        useState([

            {
                id: 1,
                top: "18%",
                left: "28%",
                severity: "HIGH",
                pulse: "bg-red-500",
                size: "w-20 h-20"
            },

            {
                id: 2,
                top: "38%",
                left: "58%",
                severity: "MEDIUM",
                pulse: "bg-yellow-400",
                size: "w-16 h-16"
            },

            {
                id: 3,
                top: "64%",
                left: "40%",
                severity: "CRITICAL",
                pulse: "bg-red-600",
                size: "w-28 h-28"
            },

            {
                id: 4,
                top: "72%",
                left: "72%",
                severity: "LOW",
                pulse: "bg-green-500",
                size: "w-14 h-14"
            }

        ]);


    // =====================================================
    // LIVE UPDATES
    // =====================================================

    useEffect(() => {

        const socket =
            createSocketConnection();

        socket.onmessage = (event) => {

            try {

                const data =
                    JSON.parse(event.data);

                if (
                    data.type ===
                    "emergency_alert"
                ) {

                    const newIncident = {

                        id: Date.now(),

                        top:
                            `${Math.floor(Math.random() * 80)}%`,

                        left:
                            `${Math.floor(Math.random() * 80)}%`,

                        severity:
                            "CRITICAL",

                        pulse:
                            "bg-red-500",

                        size:
                            "w-24 h-24"
                    };

                    setIncidents((prev) => [

                        newIncident,
                        ...prev
                    ]);

                }

            } catch (error) {

                console.log(error);
            }
        };

        return () => {

            socket.close();
        };

    }, []);


    return (

        <div className="
            space-y-10
        ">


            {/* =================================================
                HEADER
            ================================================== */}

            <div className="
                flex
                flex-col
                xl:flex-row
                justify-between
                gap-8
            ">

                <div>

                    <h1 className="
                        text-5xl
                        font-bold
                        mb-5
                    ">

                        Smart City
                        <span className="
                            text-red-500
                        ">
                            {" "}Heatmap
                        </span>

                    </h1>

                    <p className="
                        text-zinc-400
                        text-lg
                        max-w-3xl
                    ">

                        Realtime AI-powered transportation
                        risk visualization and emergency
                        hotspot analytics for enterprise
                        smart city infrastructure.

                    </p>

                </div>


                <div className="
                    flex
                    flex-wrap
                    gap-4
                ">

                    <StatusPill
                        icon={<Radar size={18} />}
                        label="LIVE MONITORING"
                        color="red"
                    />

                    <StatusPill
                        icon={<BrainCircuit size={18} />}
                        label="AI ENGINE ACTIVE"
                        color="purple"
                    />

                    <StatusPill
                        icon={<Wifi size={18} />}
                        label="REALTIME ANALYTICS"
                        color="cyan"
                    />

                </div>

            </div>


            {/* =================================================
                STATS
            ================================================== */}

            <div className="
                grid
                grid-cols-1
                md:grid-cols-2
                xl:grid-cols-4
                gap-6
            ">

                <OverviewCard
                    icon={<ShieldAlert />}
                    title="Critical Zones"
                    value="18"
                    color="text-red-500"
                />

                <OverviewCard
                    icon={<Activity />}
                    title="AI Accuracy"
                    value="96%"
                    color="text-green-400"
                />

                <OverviewCard
                    icon={<MapPinned />}
                    title="Active Regions"
                    value="42"
                    color="text-cyan-400"
                />

                <OverviewCard
                    icon={<Cpu />}
                    title="AI Engine"
                    value="LIVE"
                    color="text-purple-400"
                />

            </div>


            {/* =================================================
                MAIN GRID
            ================================================== */}

            <div className="
                grid
                grid-cols-1
                xl:grid-cols-4
                gap-8
            ">


                {/* =============================================
                    HEATMAP
                ============================================== */}

                <div className="
                    xl:col-span-3
                    bg-zinc-900
                    border
                    border-zinc-800
                    rounded-[40px]
                    overflow-hidden
                    relative
                    min-h-[750px]
                ">


                    {/* =========================================
                        TOP
                    ========================================== */}

                    <div className="
                        p-8
                        border-b
                        border-zinc-800
                        flex
                        items-center
                        justify-between
                    ">

                        <div className="
                            flex
                            items-center
                            gap-4
                        ">

                            <Globe2
                                className="
                                    text-red-500
                                "
                            />

                            <h1 className="
                                text-3xl
                                font-bold
                            ">

                                AI Incident Heatmap

                            </h1>

                        </div>


                        <div className="
                            px-5
                            py-3
                            rounded-2xl
                            bg-red-500/10
                            border
                            border-red-500/20
                            text-red-400
                            font-semibold
                        ">

                            LIVE CITY ANALYTICS

                        </div>

                    </div>


                    {/* =========================================
                        MAP
                    ========================================== */}

                    <div className="
                        relative
                        h-[650px]
                        overflow-hidden
                        bg-black
                    ">


                        {/* =====================================
                            GRID
                        ====================================== */}

                        <div className="
                            absolute
                            inset-0
                            opacity-20
                        ">

                            <div className="
                                h-full
                                w-full
                                bg-[linear-gradient(to_right,#ffffff11_1px,transparent_1px),linear-gradient(to_bottom,#ffffff11_1px,transparent_1px)]
                                bg-[size:60px_60px]
                            " />

                        </div>


                        {/* =====================================
                            MAP GLOW
                        ====================================== */}

                        <div className="
                            absolute
                            inset-0
                            bg-gradient-to-br
                            from-zinc-950
                            via-black
                            to-zinc-900
                        " />


                        {/* =====================================
                            INCIDENTS
                        ====================================== */}

                        {
                            incidents.map((incident) => (

                                <motion.div

                                    key={incident.id}

                                    initial={{
                                        scale: 0.5,
                                        opacity: 0
                                    }}

                                    animate={{
                                        scale: 1,
                                        opacity: 1
                                    }}

                                    transition={{
                                        duration: 0.5
                                    }}

                                    className="
                                        absolute
                                        flex
                                        items-center
                                        justify-center
                                    "

                                    style={{

                                        top: incident.top,

                                        left: incident.left
                                    }}
                                >

                                    <div className={`
                                        absolute
                                        rounded-full
                                        opacity-30
                                        animate-ping
                                        ${incident.pulse}
                                        ${incident.size}
                                    `} />


                                    <div className={`
                                        relative
                                        rounded-full
                                        ${incident.pulse}
                                        w-6
                                        h-6
                                        border-4
                                        border-white
                                    `} />


                                    <div className="
                                        absolute
                                        top-10
                                        whitespace-nowrap
                                        px-4
                                        py-2
                                        rounded-xl
                                        bg-black/80
                                        border
                                        border-zinc-700
                                        text-sm
                                        font-semibold
                                    ">

                                        {incident.severity} RISK

                                    </div>

                                </motion.div>
                            ))
                        }


                        {/* =====================================
                            AI RADAR
                        ====================================== */}

                        <div className="
                            absolute
                            inset-0
                            flex
                            items-center
                            justify-center
                        ">

                            <div className="
                                w-[400px]
                                h-[400px]
                                rounded-full
                                border
                                border-cyan-500/20
                                animate-ping
                            " />

                        </div>

                    </div>

                </div>


                {/* =============================================
                    SIDE PANEL
                ============================================== */}

                <div className="
                    space-y-8
                ">


                    {/* =========================================
                        LIVE ALERTS
                    ========================================== */}

                    <div className="
                        bg-zinc-900
                        border
                        border-zinc-800
                        rounded-[40px]
                        p-8
                    ">

                        <div className="
                            flex
                            items-center
                            gap-4
                            mb-8
                        ">

                            <AlertTriangle
                                className="
                                    text-red-500
                                "
                            />

                            <h1 className="
                                text-2xl
                                font-bold
                            ">

                                AI Alerts

                            </h1>

                        </div>


                        <div className="
                            space-y-5
                        ">

                            <AlertCard
                                title="Critical Accident"
                                location="Sector 7 Highway"
                                level="CRITICAL"
                            />

                            <AlertCard
                                title="Traffic Congestion"
                                location="Tunnel Junction"
                                level="MEDIUM"
                            />

                            <AlertCard
                                title="Emergency Vehicle"
                                location="City Zone 12"
                                level="HIGH"
                            />

                        </div>

                    </div>


                    {/* =========================================
                        AI ANALYTICS
                    ========================================== */}

                    <div className="
                        bg-zinc-900
                        border
                        border-zinc-800
                        rounded-[40px]
                        p-8
                    ">

                        <div className="
                            flex
                            items-center
                            gap-4
                            mb-8
                        ">

                            <BarChart3
                                className="
                                    text-cyan-400
                                "
                            />

                            <h1 className="
                                text-2xl
                                font-bold
                            ">

                                AI Analytics

                            </h1>

                        </div>


                        <div className="
                            space-y-8
                        ">

                            <AnalyticsBar
                                label="Emergency Risk"
                                value="92%"
                                width="92%"
                                color="bg-red-500"
                            />

                            <AnalyticsBar
                                label="Traffic Density"
                                value="74%"
                                width="74%"
                                color="bg-yellow-400"
                            />

                            <AnalyticsBar
                                label="AI Monitoring"
                                value="96%"
                                width="96%"
                                color="bg-cyan-400"
                            />

                        </div>

                    </div>


                    {/* =========================================
                        COMMAND CENTER
                    ========================================== */}

                    <div className="
                        bg-gradient-to-br
                        from-red-500
                        to-red-700
                        rounded-[40px]
                        p-8
                    ">

                        <Siren
                            size={60}
                            className="
                                mb-8
                            "
                        />

                        <h1 className="
                            text-4xl
                            font-bold
                            mb-5
                        ">

                            Emergency
                            Command Center

                        </h1>

                        <p className="
                            text-white/80
                            leading-relaxed
                            mb-8
                        ">

                            AI continuously analyzes smart city
                            transportation data to identify
                            emergency hotspots and danger zones.

                        </p>


                        <button className="
                            w-full
                            py-4
                            rounded-2xl
                            bg-black
                            hover:bg-zinc-900
                            transition-all
                            font-bold
                            flex
                            items-center
                            justify-center
                            gap-3
                        ">

                            <Zap size={20} />

                            Activate Emergency Mode

                        </button>

                    </div>

                </div>

            </div>


            {/* =================================================
                FOOTER CARDS
            ================================================== */}

            <div className="
                grid
                grid-cols-1
                md:grid-cols-3
                gap-6
            ">

                <FooterCard
                    icon={<Database />}
                    title="MongoDB Analytics"
                    description="Realtime cloud-based incident tracking and AI monitoring."
                />

                <FooterCard
                    icon={<Radar />}
                    title="Smart Surveillance"
                    description="AI continuously tracks transportation hotspots."
                />

                <FooterCard
                    icon={<Gauge />}
                    title="Risk Intelligence"
                    description="Advanced predictive risk analysis infrastructure."
                />

            </div>

        </div>
    );
}


// =====================================================
// STATUS PILL
// =====================================================

function StatusPill({

    icon,
    label,
    color

}) {

    const colors = {

        red:
            "bg-red-500/10 border-red-500/20 text-red-400",

        cyan:
            "bg-cyan-500/10 border-cyan-500/20 text-cyan-400",

        purple:
            "bg-purple-500/10 border-purple-500/20 text-purple-400"
    };

    return (

        <div className={`
            px-6
            py-4
            rounded-2xl
            border
            flex
            items-center
            gap-3
            font-semibold
            ${colors[color]}
        `}>

            {icon}

            {label}

        </div>
    );
}


// =====================================================
// OVERVIEW CARD
// =====================================================

function OverviewCard({

    icon,
    title,
    value,
    color

}) {

    return (

        <div className="
            bg-zinc-900
            border
            border-zinc-800
            rounded-3xl
            p-6
        ">

            <div className={`
                mb-5
                ${color}
            `}>
                {icon}
            </div>

            <h1 className="
                text-zinc-400
                mb-3
            ">
                {title}
            </h1>

            <p className={`
                text-4xl
                font-bold
                ${color}
            `}>
                {value}
            </p>

        </div>
    );
}


// =====================================================
// ALERT CARD
// =====================================================

function AlertCard({

    title,
    location,
    level

}) {

    return (

        <div className="
            bg-black/40
            border
            border-zinc-800
            rounded-2xl
            p-5
        ">

            <div className="
                flex
                justify-between
                items-center
                mb-4
            ">

                <h1 className="
                    font-bold
                ">

                    {title}

                </h1>

                <span className="
                    text-red-400
                    text-sm
                    font-semibold
                ">

                    {level}

                </span>

            </div>

            <p className="
                text-zinc-400
            ">

                {location}

            </p>

        </div>
    );
}


// =====================================================
// ANALYTICS BAR
// =====================================================

function AnalyticsBar({

    label,
    value,
    width,
    color

}) {

    return (

        <div>

            <div className="
                flex
                justify-between
                mb-3
            ">

                <h1>
                    {label}
                </h1>

                <span className="
                    font-semibold
                ">
                    {value}
                </span>

            </div>

            <div className="
                h-3
                bg-zinc-800
                rounded-full
            ">

                <div

                    className={`
                        h-3
                        rounded-full
                        ${color}
                    `}

                    style={{
                        width
                    }}
                />

            </div>

        </div>
    );
}


// =====================================================
// FOOTER CARD
// =====================================================

function FooterCard({

    icon,
    title,
    description

}) {

    return (

        <div className="
            bg-zinc-900
            border
            border-zinc-800
            rounded-3xl
            p-8
        ">

            <div className="
                text-red-500
                mb-6
            ">

                {icon}

            </div>

            <h1 className="
                text-2xl
                font-bold
                mb-4
            ">

                {title}

            </h1>

            <p className="
                text-zinc-400
                leading-relaxed
            ">

                {description}

            </p>

        </div>
    );
}