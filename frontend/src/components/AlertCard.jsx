import {
    AlertTriangle
} from "lucide-react";


export default function AlertCard({

    title,
    location,
    severity
}) {

    return (

        <div className="
            bg-zinc-900
            border
            border-zinc-800
            rounded-3xl
            p-6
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
                    bg-red-500/20
                    p-4
                    rounded-2xl
                ">

                    <AlertTriangle
                        className="text-red-500"
                    />

                </div>

                <div>

                    <h2 className="
                        text-xl
                        font-bold
                    ">
                        {title}
                    </h2>

                    <p className="text-zinc-400">
                        {location}
                    </p>

                </div>

            </div>


            <div className="
                px-4
                py-2
                rounded-xl
                bg-red-600
                font-semibold
            ">

                {severity}

            </div>

        </div>
    );
}