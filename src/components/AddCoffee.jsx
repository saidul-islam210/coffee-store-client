import React from 'react';
import Swal from 'sweetalert2'

const AddCoffee = () => {
    const handleAddCoffee = (e) => {
        e.preventDefault();
        const form = e.target;
        const name = form.name.value;
        const details = form.details.value;
        const quantity = form.quantity.value;
        const supplier = form.supplier.value;
        const taste = form.taste.value;
        const price = form.price.value;
        const photo = form.photo.value;
        // console.log(name,quantity,supplier,taste,price);
        const newCoffee = { name, quantity, supplier, taste, price,details, photo };
        console.log(newCoffee);

        fetch('http://localhost:3000/coffees', {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(newCoffee)
        })

            .then(res => res.json())

            .then(data => {
                console.log('after adding coffee to db', data);
                if (data.insertedId) {
                    Swal.fire({
                        title: "Coffee Added Successfully !",
                        icon: "success",
                        draggable: true
                    });
                    form.reset()
                }
            })

    }
    return (
        <div className='p-24'>
            <div className="p-12 text-center space-y-4">
                <h1 className='text-6xl'>Add Coffee</h1>
                <p>It is a long established fact that a reader will be distraceted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using Content here.</p>
            </div>
            {/* form  */}
            <form onSubmit={handleAddCoffee}>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6 '>
                    {/* name  */}
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                        <label className="label">Name</label>
                        <input type="text" name='name' className="input w-full" placeholder="Coffee Name" />
                    </fieldset>
                    {/* Quantity */}
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                        <label className="label">Quantity</label>
                        <input type="text" name='quantity' className="input w-full" placeholder="Quantity" />
                    </fieldset>
                    {/* Supplier */}
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                        <label className="label">Supplier</label>
                        <input type="text" name='supplier' className="input w-full" placeholder="Supplier Name" />
                    </fieldset>
                    {/* Taste */}
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                        <label className="label">Taste</label>
                        <input type="text" name='taste' className="input w-full" placeholder="Taste Name" />
                    </fieldset>
                    {/* price */}
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                        <label className="label">Price</label>
                        <input type="text" name='price' className="input w-full" placeholder="Price per Cup" />
                    </fieldset>
                    {/* Details */}
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                        <label className="label">Details</label>
                        <input type="text" name='details' className="input w-full" placeholder="Details Name" />
                    </fieldset>

                </div>
                {/* photoURL */}

                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4 my-6">
                    <label className="label">Photo</label>
                    <input type="text" name='photo' className="input w-full" placeholder="Photo URL" />
                </fieldset>

                {/* btn  */}
                <input type="submit" className='btn w-full' value="Add Coffee" />
            </form>
        </div>
    );
};

export default AddCoffee;