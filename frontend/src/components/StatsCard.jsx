export default function StatsCard({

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
            p-8
        ">

            <h2 className="
                text-zinc-400
                text-lg
                mb-4
            ">
                {title}
            </h2>

            <h1
                className={`
                    text-5xl
                    font-bold
                    ${color}
                `}
            >
                {value}
            </h1>

        </div>
    );
}