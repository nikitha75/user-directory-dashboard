import React, { useEffect, useState } from "react";
import UserList from "./UserList";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [sortBy, setSortBy] = useState("");
  const [sortedUsers, setSortedUsers] = useState([]);

  const handleFetchUsers = async () => {
    const url = "https://jsonplaceholder.typicode.com/users";
    const response = await fetch(url);
    const data = await response.json();
    setUsers(data);
    setFilteredUsers(data);
  };

  useEffect(() => {
    handleFetchUsers();
  }, []);

  const handleChangeSearch = (e) => {
    const searchVal = e.target.value;
    setSearchInput(searchVal);
  };

  const handleFilterUsers = () => {
    const updatedUsers = users.filter(
      (user) =>
        user.name.toLowerCase().includes(searchInput.toLocaleLowerCase()) ||
        user.email.toLowerCase().includes(searchInput.toLocaleLowerCase()),
    );
    setFilteredUsers(updatedUsers);
  };

  const handleSortBy = (e) => {
    setSortBy(e.target.value);
  };

  const handleSortUsers = () => {
    const sUsers = [...filteredUsers];
    if (sortBy == "name") {
      sUsers.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy == "company") {
      sUsers.sort((a, b) => a.company.name.localeCompare(b.company.name));
    }
    setSortedUsers(sUsers);
  };

  useEffect(() => {
    handleSortUsers();
  }, [filteredUsers, sortBy]);

  return (
    <div className="p-20">
      <h1 className="font-bold text-blue-500 text-2xl">Users Dashboard</h1>
      <div className="flex gap-10 items-start justify-end">
        <div className="flex gap-4 items-center">
          <div>
            <input
              type="text"
              name="search"
              id="search"
              value={searchInput}
              onChange={handleChangeSearch}
              className="border border-blue-800 rounded-sm w-60 py-1"
            />
          </div>
          <div>
            <button
              type="button"
              onClick={handleFilterUsers}
              className="bg-blue-500 hover:bg-blue-700 px-4 py-1 rounded-sm text-white cursor-pointer"
            >
              Search
            </button>
          </div>
        </div>
        <div className="cursor-pointer">
          <select
            onChange={handleSortBy}
            className="mt-1 bg-blue-400 text-white rounded-sm w-35 flex flex-col"
          >
            <option
              value=""
              className="hover:bg-blue-500 p-4 text-center border border-b-white cursor-pointer"
            >
              Sort
            </option>
            <option
              value="name"
              className="hover:bg-blue-500 p-4 text-center border border-b-white cursor-pointer"
            >
              Name
            </option>
            <option
              value="company"
              className="hover:bg-blue-500 p-4 text-center cursor-pointer"
            >
              Company
            </option>
          </select>
        </div>
      </div>
      <div className="mt-12 mb-4 grid grid-cols-4 text-start font-bold text-xl text-blue-400">
        <div>Name</div>
        <div>Email</div>
        <div>Phone</div>
        <div>Company</div>
      </div>
      <div>
        {sortedUsers.map((user) => {
          return <UserList key={user.id} {...user} />;
        })}
      </div>
    </div>
  );
};

export default Users;
