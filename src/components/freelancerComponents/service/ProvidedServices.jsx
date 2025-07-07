import React, { useState } from 'react';

const ProvidedServices = () => {

    const [search, setSearch] = useState("");
    const [inputValue, setInputValue] = useState("");

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            setSearch(inputValue);
        }
    };
    console.log(search);



    return (
        <div>
            <div className="xmd:w-1/2 flex flex-col gap-2 xmd:gap-4">
                <p className=' text-lg xmd:text-5xl font-bold font-merriweather'>Welcome to this  Marketplace for Anything You Want</p>
                <p className="text-sm text-gray">
                    Discover a seamless shopping experience tailored to your lifestyle. From everyday essentials to exclusive finds, we make it easy for you to browse, compare, and order — all in one convenient place.
                </p>
                <div className="border px-4 py-2 rounded-full">
                    <input type="text" placeholder="Search Here" className="w-full outline-none" value={inputValue} onChange={(e) => setInputValue(e.target.value)} onKeyDown={handleKeyDown} />
                </div>
            </div>

           

        </div>
    );
};

export default ProvidedServices;