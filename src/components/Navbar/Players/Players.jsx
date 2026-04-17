import { use, useState } from 'react';
import AvailablePlayers from '../AvailablePlayers/AvailablePlayers';

const Players = ({ playsersPromise }) => {
    const players = use(playsersPromise)
    console.log(players);
    const [SelectedType, setSelectedType] = useState("available")



    return (
        <div className='container mx-auto my-7'>
            <div className='flex justify-between mb-6 items-center'>
                <h2 className='font-bold text-2xl'>Avilable Playeer</h2>

                <div className=''>
                    <button
                    onClick={() => setSelectedType("available")}
                     className={`btn ${SelectedType === "available" ? "bg-[#E7FE29]" : "btn-soft"} mr-3`}>Available</button>

                    <button
                    onClick={() => setSelectedType("Selected")}
                    className={`btn ${SelectedType === "Selected" ? "bg-[#E7FE29]" : "btn-soft"}`}>Selected</button>
                </div>

            </div>


            <AvailablePlayers players={players}></AvailablePlayers>
        </div>
    );
};

export default Players;