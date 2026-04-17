import React from 'react';
import bgshadow from '../../../assets/bg-shadow.png';
import bannermain from '../../../assets/banner-main.png';

const Banner = () => {
    return (
        <div className='container mx-auto'>
            <div className="relative mx-auto overflow-hidden bg-black rounded-xl">

                {/* Background Image */}
                <img
                    src={bgshadow}
                    alt=""
                    className="w-full h-[350px] object-cover"
                />

                {/* Overlay Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">

                    <img src={bannermain} alt="" className="w-32 mb-4" />

                    <h1 className="text-2xl md:text-4xl font-bold">
                        Assemble Your Ultimate Dream 11 Cricket Team
                    </h1>

                    <p className="mt-2 text-gray-300">
                        Beyond Boundaries Beyond Limits
                    </p>

                    <button className="mt-4 bg-[#E7FE29] text-black px-5 py-2 rounded-lg font-semibold hover:bg-amber-700">
                        Claim Free Credit
                    </button>

                </div>
            </div>
        </div>

    );
};

export default Banner;