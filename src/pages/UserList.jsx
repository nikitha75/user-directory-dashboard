import React from "react";
import { Link } from "react-router-dom";

const UserList = ({ id, name, email, phone, company }) => {
  return (
    <Link to={`/users/${id}`}>
      <div className="grid grid-cols-4 text-start p-4">
        <div>{name}</div>
        <div>{email}</div>
        <div>{phone}</div>
        <div>{company.name}</div>
      </div>
    </Link>
  );
};

export default UserList;
