import React from "react";

const AdminHeader = () => {
  return (
    <div>
      <div className="flex justify-between items-center">
        <div className="flex items-center">
          <img
            className="w-25"
            src="https://static.vecteezy.com/system/resources/previews/017/608/959/non_2x/open-the-book-icon-template-black-and-white-book-icon-vector.jpg"
            alt="Logo "
          />
          <h1 className="text-2xl font-bold">BOOK STORE</h1>
        </div>
        <div>
          <button className="mx-5 border border-black p-3 rounded-4xl cursor-pointer">
            Logout
          </button>
        </div>
      </div>
      <div className="bg-gray-800 text-white p-2">
        <marquee behavior="" direction="">
          Welcome, Admin! You're all set to manage and monitor the system. Let’s
          get to work!
        </marquee>
      </div>
    </div>
  );
};

export default AdminHeader;
