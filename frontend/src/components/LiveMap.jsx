import {

    MapContainer,
    TileLayer,
    Marker,
    Popup

} from "react-leaflet";

import "leaflet/dist/leaflet.css";


export default function LiveMap() {

    const accidentLocations = [

        {
            id: 1,
            position: [23.2599, 77.4126],
            type: "Fatal Collision"
        },

        {
            id: 2,
            position: [23.2500, 77.4000],
            type: "Driver Fatigue"
        },

        {
            id: 3,
            position: [23.2700, 77.4300],
            type: "Lane Violation"
        }
    ];


    return (

        <div className="
            bg-zinc-900
            border
            border-zinc-800
            rounded-3xl
            overflow-hidden
            mt-14
        ">

            <div className="
                p-6
                border-b
                border-zinc-800
            ">

                <h1 className="
                    text-3xl
                    font-bold
                    text-white
                ">
                    Live Emergency Map
                </h1>

                <p className="
                    text-zinc-400
                    mt-2
                ">
                    Realtime accident and safety monitoring
                </p>

            </div>


            <div className="
                h-[500px]
                w-full
            ">

                <MapContainer

                    center={[23.2599, 77.4126]}

                    zoom={12}

                    scrollWheelZoom={true}

                    className="
                        h-full
                        w-full
                    "
                >

                    <TileLayer

                        attribution='&copy; OpenStreetMap contributors'

                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />

                    {
                        accidentLocations.map(
                            (location) => (

                                <Marker

                                    key={location.id}

                                    position={
                                        location.position
                                    }
                                >

                                    <Popup>

                                        🚨 {location.type}

                                    </Popup>

                                </Marker>
                            )
                        )
                    }

                </MapContainer>

            </div>

        </div>
    );
}