import { FaEdit } from "react-icons/fa";
import { RiDeleteBin5Fill } from "react-icons/ri";
import { TbViewportWide } from "react-icons/tb";
import { NavLink } from "react-router";
import Swal from "sweetalert2";


const CoffeeCard = ({ coffee, setCoffees, coffees }) => {
    const { _id, name, photo, price, quantity } = (coffee)

    const handleDelete = (_id) => {
        console.log(_id);
        Swal.fire({
            title: "Are you sure ?",
            text: "You won't be able to revert this !",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            // console.log(result.isConfirmed);
            if (result.isConfirmed) {
                Swal.fire({
                    title: "Deleted!",
                    text: "Your Coffee has been deleted.",
                    icon: "success"
                });

                // stard delete coffee
                fetch(`http://localhost:3000/coffees/${_id}`, {
                    method: 'DELETE',
                    // headers: {
                    //     'content-type': 'application/json'
                    // },
                    // body: JSON.stringify(coffee)
                })
                    .then(res => res.json())
                    .then(data => {
                        console.log(data);
                    })
                // remove the coffee from the state
                const remainingCoffees = coffees.filter(cof => cof._id !== _id)
                setCoffees(remainingCoffees);


            }
        });

    }
    return (
        <div className="card card-side bg-base-100 shadow-sm border-2 mt-12">
            <figure>
                <img
                    src={photo}
                    alt="photo" />
            </figure>
            <div className="flex mt-6 justify-around w-full">
                <div >
                    <h2 className="">Name : {name}</h2>
                    <p>Price : {price}</p>
                    <p>Quantity : {quantity}</p>
                </div>
                <div className="card-actions justify-end">
                    <div className="join join-vertical space-y-2">
                        <NavLink to={`/coffeeDetails/${_id}`}>
                            <button className="btn join-item w-40">Show Details<TbViewportWide /> </button>
                        </NavLink>
                        <NavLink to={`updateCoffee/${_id}`}>
                            <button className="btn join-item w-40">Update Coffee<FaEdit /></button>
                        </NavLink>
                        <button onClick={() => handleDelete(_id)} className="btn join-item w-40">Delete <RiDeleteBin5Fill /></button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CoffeeCard;