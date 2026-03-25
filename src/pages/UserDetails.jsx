import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const UserDetails = () => {
  const { id } = useParams();
  const [user, setUser] = useState();

  const handleFetchUser = async () => {
    const url = `https://jsonplaceholder.typicode.com/users/${id}`;
    const response = await fetch(url);
    const data = await response.json();
    setUser(data);
  };

  useEffect(() => {
    handleFetchUser();
  }, []);

  return (
    <div className="flex flex-col justify-center items-center min-h-full">
      <h2 className="mt-10 font-bold text-2xl text-blue-500 my-10">
        User Details
      </h2>
      <div className="grid grid-cols-1 gap-4  items-center">
        <div className="flex items-center gap-30">
          <div>Name</div>
          {user?.name}
        </div>
        <div className="flex items-center gap-30">
          <div>Email</div> {user?.email}
        </div>
        <div className="flex items-center gap-30">
          <div>Username</div> <div>{user?.username}</div>
        </div>
        <div className="flex items-center gap-30">
          <div>Website</div> <div>{user?.website}</div>
        </div>
        <div className="flex items-center gap-20">
          <div>Address street</div> <div>{user?.address?.street}</div>
        </div>
        <div className="flex items-center gap-35">
          <div>City</div> <div>{user?.address?.city}</div>
        </div>
        <div className="flex items-center gap-40">
          <div>Zip</div> <div>{user?.address?.zipcode}</div>
        </div>
        <div className="flex items-center gap-30">
          <div>Phone</div> <div>{user?.phone}</div>
        </div>
        <div className="flex items-center gap-30">
          <div>Company</div> <div>{user?.company?.name}</div>
        </div>
      </div>
    </div>
  );
};

export default UserDetails;
