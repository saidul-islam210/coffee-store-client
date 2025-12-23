import React from 'react';
import { useLoaderData } from 'react-router';

const CoffeeDetails = () => {
    const data = useLoaderData();
    const { name,price, photo } = data;

    console.log(data);
    return (
        <div>
            <div className="justify-center flex mt-10">
                <img className='' src={photo} alt="" />

            </div>
            <div className=" text-center">
                 <h1 className='font-bold text-3xl'>Name : {name}</h1>
                 <p>Price/Cup : {price}</p>
            </div>
        </div>
    );
};

export default CoffeeDetails;