import React from "react";
import { Link } from "react-router-dom";

const AdminSideBar = () => {
  return (
    <div style={{minHeight:'100vh'}} className="bg-blue-600 ">
      <div className="mx-8 p-4">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4YreOWfDX3kK-QLAbAL4ufCPc84ol2MA8Xg&s"
          alt=""
        />
        <h2 className="text-xl mt-2 text-white">User Name</h2>

        <ul className="mt-10">
          <li>
            <Link to={"/admin-home"} className="text-white cursor-pointer">
              Home
            </Link>
          </li>
          <li>
            <Link to={"/admin-books"} className="text-white cursor-pointer">
              {" "}
              All Books/Users
            </Link>
          </li>
          <li>
            <Link to={"/admin-careers"} className="text-white cursor-pointer">
              Careers
            </Link>
          </li>
          <li>
            <Link to={"/admin-settings"} className="text-white cursor-pointer">
              Settings
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default AdminSideBar;
