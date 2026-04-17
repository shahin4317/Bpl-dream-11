import React from 'react';
import { FaFlag, FaUser } from 'react-icons/fa';

const Card = ({player}) => {
    return (
        <div>
            <div className="card bg-base-100 shadow-sm">
                <figure>
                    <img
                        src={player.playerImg} />
                </figure>
                <div className="card-body">
                    <h2 className="card-title"><FaUser />{player.playerName}</h2>
                    <div className='flex justify-between gap-2 items-center'>
                        <div className='flex gap-2 items-center'>
                            <FaFlag />
                            <p>{player.playerCountry}</p>
                        </div>
                        <button className='btn btn-soft'>{player.playerType}</button>
                    </div>
                    <div className="divider"></div>
                    <h2 className='font-bold'>( {player.rating} )</h2>
                    <div className='flex font-bold'>
                        <p>{player.battingStyle}</p>
                        <p className='text-right'>{player.bowlingStyle}</p>
                    </div>

                    <div className="card-actions justify-between items-center">
                        <p className='font-semibold'>${player.price}</p>
                        <button className="btn btn-soft">chooes player</button>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Card;