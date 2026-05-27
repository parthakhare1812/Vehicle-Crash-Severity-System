import { MapPinned, Flame } from "lucide-react";
import { motion } from "framer-motion";
import { useMemo } from "react";

export default function Heatmap() {
    // =====================================================
    // GENERATE STABLE POINTS
    // =====================================================

    const points = useMemo(() => {
        return Array.from({ length: 18 }, (_, index) => ({
            id: index,
            top: Math.random() * 90,
            left: Math.random() * 90,
        }));
    }, []);

    return (
        <div
            className="
                bg-zinc-950
                border
                border-zinc-800
                rounded-3xl
                p-6
                h-[520px]
                relative
                overflow-hidden
            "
        >
            {/* =====================================
                HEADER
            ====================================== */}

            <div
                className="
                    flex
                    items-center
                    justify-between
                    mb-8
                "
            >
                <div
                    className="
                        flex
                        items-center
                        gap-4
                    "
                >
                    <div
                        className="
                            w-14
                            h-14
                            rounded-2xl
                            bg-red-500/20
                            flex
                            items-center
                            justify-center
                        "
                    >
                        <MapPinned
                            className="
                                text-red-500
                            "
                        />
                    </div>

                    <div>
                        <h1
                            className="
                                text-2xl
                                font-black
                                text-white
                            "
                        >
                            Smart City Heatmap
                        </h1>

                        <p
                            className="
                                text-zinc-500
                            "
                        >
                            AI traffic risk visualization
                        </p>
                    </div>
                </div>
            </div>

            {/* =====================================
                MAP
            ====================================== */}

            <div
                className="
                    relative
                    w-full
                    h-[380px]
                    rounded-3xl
                    bg-gradient-to-br
                    from-zinc-900
                    to-black
                    border
                    border-zinc-800
                    overflow-hidden
                "
            >
                {points.map((point) => (
                    <motion.div
                        key={point.id}
                        animate={{
                            scale: [1, 1.4, 1],
                        }}
                        transition={{
                            repeat: Infinity,
                            duration: 2,
                            delay: point.id * 0.1,
                        }}
                        className="
                            absolute
                            w-10
                            h-10
                            rounded-full
                            bg-red-500/30
                            flex
                            items-center
                            justify-center
                        "
                        style={{
                            top: `${point.top}%`,
                            left: `${point.left}%`,
                        }}
                    >
                        <Flame
                            size={18}
                            className="
                                text-red-500
                            "
                        />
                    </motion.div>
                ))}
            </div>
        </div>
    );
}