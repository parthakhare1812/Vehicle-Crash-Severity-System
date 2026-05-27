import { useState, useEffect } from "react";

import axios from "axios";

import toast, {
    Toaster
} from "react-hot-toast";

import {

    UploadCloud,
    FileVideo,
    Loader2,
    ShieldAlert,
    BrainCircuit,
    Download,
    Activity,
    CheckCircle2,
    AlertTriangle,
    Gauge,
    Cpu,
    Database,
    TimerReset,
    PlayCircle

} from "lucide-react";


export default function VideoUpload() {

    // =====================================================
    // STATES
    // =====================================================

    const [selectedFile, setSelectedFile] =
        useState(null);

    const [dragging, setDragging] =
        useState(false);

    const [uploading, setUploading] =
        useState(false);

    const [processing, setProcessing] =
        useState(false);

    const [videoData, setVideoData] =
        useState(null);

    const [videoId, setVideoId] =
        useState(null);

    const [progress, setProgress] =
        useState(0);


    // =====================================================
    // FILE SELECT
    // =====================================================

    const handleFileChange = (e) => {

        const file = e.target.files[0];

        if (file) {

            setSelectedFile(file);
        }
    };


    // =====================================================
    // DRAG DROP
    // =====================================================

    const handleDrop = (e) => {

        e.preventDefault();

        setDragging(false);

        const file = e.dataTransfer.files[0];

        if (file) {

            setSelectedFile(file);
        }
    };


    // =====================================================
    // VIDEO UPLOAD
    // =====================================================

    const uploadVideo = async () => {

        if (!selectedFile) {

            toast.error(
                "Please select a video"
            );

            return;
        }

        try {

            setUploading(true);

            const formData =
                new FormData();

            formData.append(
                "file",
                selectedFile
            );

            const response =
                await axios.post(

                    "http://127.0.0.1:8000/api/upload/video",

                    formData,

                    {

                        headers: {

                            "Content-Type":
                                "multipart/form-data"
                        },

                        onUploadProgress: (
                            progressEvent
                        ) => {

                            const percent =
                                Math.round(

                                    (
                                        progressEvent.loaded
                                        * 100
                                    )

                                    /

                                    progressEvent.total
                                );

                            setProgress(percent);
                        }
                    }
                );

            toast.success(
                "Video Uploaded Successfully"
            );

            const id =
                response.data.data.video_id;

            setVideoId(id);

            setProcessing(true);

        } catch (error) {

            console.log(error);

            toast.error(
                "Upload Failed"
            );

        } finally {

            setUploading(false);
        }
    };


    // =====================================================
    // POLLING STATUS
    // =====================================================

    useEffect(() => {

        if (!videoId) return;

        const interval = setInterval(

            async () => {

                try {

                    const response =
                        await axios.get(

                            `http://127.0.0.1:8000/api/upload/status/${videoId}`
                        );

                    const data =
                        response.data.data;

                    if (
                        data.status ===
                        "COMPLETED"
                    ) {

                        setVideoData(data);

                        setProcessing(false);

                        toast.success(
                            "AI Processing Completed"
                        );

                        clearInterval(
                            interval
                        );
                    }

                    if (
                        data.status ===
                        "FAILED"
                    ) {

                        toast.error(
                            "AI Processing Failed"
                        );

                        clearInterval(
                            interval
                        );

                        setProcessing(false);
                    }

                } catch (error) {

                    console.log(error);
                }

            },

            3000
        );

        return () =>
            clearInterval(interval);

    }, [videoId]);


    return (

        <div className="
            space-y-10
        ">

            <Toaster />


            {/* =================================================
                HERO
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

                        AI Video
                        <span className="
                            text-red-500
                        ">
                            {" "}Processing
                        </span>

                    </h1>

                    <p className="
                        text-zinc-400
                        text-lg
                        max-w-3xl
                    ">

                        Upload transportation surveillance videos
                        for intelligent AI analysis, emergency
                        detection and enterprise monitoring.

                    </p>

                </div>


                <div className="
                    flex
                    gap-4
                    flex-wrap
                ">

                    <div className="
                        px-6
                        py-4
                        rounded-2xl
                        bg-green-500/10
                        border
                        border-green-500/20
                        text-green-400
                        font-semibold
                    ">

                        AI ENGINE ACTIVE

                    </div>


                    <div className="
                        px-6
                        py-4
                        rounded-2xl
                        bg-cyan-500/10
                        border
                        border-cyan-500/20
                        text-cyan-400
                        font-semibold
                    ">

                        REALTIME PROCESSING

                    </div>

                </div>

            </div>


            {/* =================================================
                UPLOAD SECTION
            ================================================== */}

            <div

                onDrop={handleDrop}

                onDragOver={(e) => {

                    e.preventDefault();

                    setDragging(true);
                }}

                onDragLeave={() =>
                    setDragging(false)
                }

                className={`
                    border-2
                    border-dashed
                    rounded-[40px]
                    p-16
                    text-center
                    transition-all
                    bg-zinc-900
                    ${dragging
                        ? "border-red-500 bg-red-500/10"
                        : "border-zinc-700"
                    }
                `}
            >

                <UploadCloud

                    size={80}

                    className="
                        mx-auto
                        mb-8
                        text-red-500
                    "
                />

                <h1 className="
                    text-4xl
                    font-bold
                    mb-5
                ">

                    Upload Surveillance Video

                </h1>

                <p className="
                    text-zinc-400
                    text-lg
                    mb-10
                ">

                    Drag & Drop or Select Video Files

                </p>


                <input

                    type="file"

                    accept="video/*"

                    onChange={handleFileChange}

                    className="
                        hidden
                    "

                    id="videoInput"
                />


                <label
                    htmlFor="videoInput"
                >

                    <div className="
                        inline-flex
                        items-center
                        gap-4
                        px-8
                        py-5
                        rounded-2xl
                        bg-red-500
                        hover:bg-red-600
                        transition-all
                        cursor-pointer
                        text-lg
                        font-bold
                    ">

                        <FileVideo />

                        Choose Video

                    </div>

                </label>


                {
                    selectedFile && (

                        <div className="
                            mt-10
                            bg-black/40
                            border
                            border-zinc-800
                            rounded-3xl
                            p-6
                            max-w-2xl
                            mx-auto
                        ">

                            <div className="
                                flex
                                items-center
                                justify-between
                            ">

                                <div className="
                                    flex
                                    items-center
                                    gap-4
                                ">

                                    <FileVideo
                                        className="
                                            text-cyan-400
                                        "
                                    />

                                    <div>

                                        <h1 className="
                                            font-bold
                                        ">
                                            {selectedFile.name}
                                        </h1>

                                        <p className="
                                            text-zinc-500
                                        ">
                                            {
                                                (
                                                    selectedFile.size
                                                    / 1024
                                                    / 1024
                                                ).toFixed(2)
                                            } MB
                                        </p>

                                    </div>

                                </div>


                                <button

                                    onClick={uploadVideo}

                                    disabled={uploading}

                                    className="
                                        px-6
                                        py-3
                                        rounded-xl
                                        bg-green-500
                                        hover:bg-green-600
                                        transition-all
                                        font-semibold
                                    "
                                >

                                    {
                                        uploading

                                            ? "Uploading..."

                                            : "Start AI Analysis"
                                    }

                                </button>

                            </div>

                        </div>
                    )
                }

            </div>


            {/* =================================================
                PROGRESS
            ================================================== */}

            {
                uploading && (

                    <div className="
                        bg-zinc-900
                        border
                        border-zinc-800
                        rounded-3xl
                        p-8
                    ">

                        <div className="
                            flex
                            justify-between
                            mb-5
                        ">

                            <h1 className="
                                text-2xl
                                font-bold
                            ">
                                Upload Progress
                            </h1>

                            <span className="
                                text-red-400
                                font-bold
                            ">
                                {progress}%
                            </span>

                        </div>

                        <div className="
                            h-4
                            bg-zinc-800
                            rounded-full
                        ">

                            <div

                                className="
                                    h-4
                                    rounded-full
                                    bg-red-500
                                    transition-all
                                "

                                style={{
                                    width:
                                        `${progress}%`
                                }}
                            />

                        </div>

                    </div>
                )
            }


            {/* =================================================
                PROCESSING
            ================================================== */}

            {
                processing && (

                    <div className="
                        bg-zinc-900
                        border
                        border-zinc-800
                        rounded-3xl
                        p-12
                        text-center
                    ">

                        <Loader2

                            size={70}

                            className="
                                mx-auto
                                mb-8
                                animate-spin
                                text-red-500
                            "
                        />

                        <h1 className="
                            text-4xl
                            font-bold
                            mb-5
                        ">

                            AI Processing Video

                        </h1>

                        <p className="
                            text-zinc-400
                            text-lg
                        ">

                            Computer vision models are analyzing
                            frames, generating risk scores and
                            building annotated AI output.

                        </p>

                    </div>
                )
            }


            {/* =================================================
                RESULT
            ================================================== */}

            {
                videoData && (

                    <div className="
                        space-y-10
                    ">


                        {/* =========================================
                            STATS
                        ========================================== */}

                        <div className="
                            grid
                            grid-cols-1
                            md:grid-cols-4
                            gap-6
                        ">

                            <StatCard
                                icon={<CheckCircle2 />}
                                title="AI Status"
                                value={videoData.status}
                                color="text-green-400"
                            />

                            <StatCard
                                icon={<Activity />}
                                title="Frames Processed"
                                value={videoData.frames_processed}
                                color="text-cyan-400"
                            />

                            <StatCard
                                icon={<ShieldAlert />}
                                title="Risk Score"
                                value={videoData.average_risk_score}
                                color="text-red-500"
                            />

                            <StatCard
                                icon={<Cpu />}
                                title="AI Engine"
                                value="ACTIVE"
                                color="text-purple-400"
                            />

                        </div>


                        {/* =========================================
                            VIDEO PREVIEW
                        ========================================== */}

                        <div className="
                            grid
                            grid-cols-1
                            xl:grid-cols-2
                            gap-8
                        ">


                            {/* =====================================
                                ORIGINAL VIDEO
                            ====================================== */}

                            <div className="
                                bg-zinc-900
                                border
                                border-zinc-800
                                rounded-3xl
                                p-8
                            ">

                                <div className="
                                    flex
                                    items-center
                                    gap-4
                                    mb-8
                                ">

                                    <PlayCircle
                                        className="
                                            text-cyan-400
                                        "
                                    />

                                    <h1 className="
                                        text-3xl
                                        font-bold
                                    ">
                                        Original Video
                                    </h1>

                                </div>

                                <video

                                    controls

                                    className="
                                        w-full
                                        rounded-3xl
                                    "
                                >

                                    <source

                                        src={`http://127.0.0.1:8000/${videoData.upload_path}`}

                                        type="video/mp4"
                                    />

                                </video>

                            </div>


                            {/* =====================================
                                PROCESSED VIDEO
                            ====================================== */}

                            <div className="
                                bg-zinc-900
                                border
                                border-zinc-800
                                rounded-3xl
                                p-8
                            ">

                                <div className="
                                    flex
                                    items-center
                                    justify-between
                                    mb-8
                                ">

                                    <div className="
                                        flex
                                        items-center
                                        gap-4
                                    ">

                                        <BrainCircuit
                                            className="
                                                text-red-500
                                            "
                                        />

                                        <h1 className="
                                            text-3xl
                                            font-bold
                                        ">
                                            AI Processed Video
                                        </h1>

                                    </div>


                                    <a

                                        href={`http://127.0.0.1:8000/${videoData.processed_video}`}

                                        download

                                        className="
                                            px-5
                                            py-3
                                            rounded-xl
                                            bg-red-500
                                            hover:bg-red-600
                                            transition-all
                                            flex
                                            items-center
                                            gap-3
                                            font-semibold
                                        "
                                    >

                                        <Download size={18} />

                                        Download

                                    </a>

                                </div>

                                <video

                                    controls

                                    className="
                                        w-full
                                        rounded-3xl
                                    "
                                >

                                    <source

                                        src={`http://127.0.0.1:8000/${videoData.processed_video}`}

                                        type="video/mp4"
                                    />

                                </video>

                            </div>

                        </div>


                        {/* =========================================
                            ENTERPRISE AI INSIGHTS
                        ========================================== */}

                        <div className="
                            grid
                            grid-cols-1
                            md:grid-cols-4
                            gap-6
                        ">

                            <InsightCard
                                icon={<Gauge />}
                                title="AI Confidence"
                                value="96%"
                            />

                            <InsightCard
                                icon={<Database />}
                                title="Cloud Analytics"
                                value="CONNECTED"
                            />

                            <InsightCard
                                icon={<AlertTriangle />}
                                title="Threat Detection"
                                value="ACTIVE"
                            />

                            <InsightCard
                                icon={<TimerReset />}
                                title="Realtime Engine"
                                value="LIVE"
                            />

                        </div>

                    </div>
                )
            }

        </div>
    );
}


// =====================================================
// STAT CARD
// =====================================================

function StatCard({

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
// INSIGHT CARD
// =====================================================

function InsightCard({

    icon,
    title,
    value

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
                text-lg
            ">
                {value}
            </p>

        </div>
    );
}