import React from "react";
import AdminHeader from "../components/AdminHeader";
import AdminSideBar from "../components/AdminSideBar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBook, faPerson, faUsers } from "@fortawesome/free-solid-svg-icons";

const AdminHome = () => {
  return (
    <>
      <AdminHeader />
      <div className="grid grid-cols-[1fr_5fr]">
        <div>
          <AdminSideBar />
        </div>
        <div>
          <div className="flex justify-evenly mt-8">
            <div className="box bg-blue-800 rounded flex items-center justify-center text-white">
              <FontAwesomeIcon className="text-5xl " icon={faBook} />
              <div>
                <h2>Total Number of Books</h2>
                <h2 className="text-xl">100+</h2>
              </div>
            </div>

            <div className="box bg-green-800 rounded flex items-center justify-center text-white">
              <FontAwesomeIcon className="text-5xl " icon={faUsers} />
              <div>
                <h2>Total Number of Users</h2>
                <h2 className="text-xl">100+</h2>
              </div>
            </div>

            <div className="box bg-amber-600 rounded flex items-center justify-center text-white">
              <FontAwesomeIcon className="text-5xl " icon={faPerson} />
              <div>
                <h2>Total Number of Employees</h2>
                <h2 className="text-xl">100+</h2>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminHome;
