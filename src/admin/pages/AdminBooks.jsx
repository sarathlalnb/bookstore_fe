import { useEffect, useState } from "react";

import AdminHeader from "../components/AdminHeader";
import AdminSideBar from "../components/AdminSideBar";
import { getAllBooks, getAllUsers } from "../../services/AllApi";
import { BaseUrl } from "../../services/BaseUrl";

const AdminBooks = () => {
  const [showBooks, setShowBooks] = useState(true);

  const [searchKey, setSearchKey] = useState("");

  const [books, setBooks] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadBooks();
  }, [searchKey]);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadBooks = async () => {
    let token = localStorage.getItem("token");

    let reqHeader = {
      Authorization: `Bearer ${token}`,
    };

    let apiResponse = await getAllBooks(reqHeader, searchKey);
    setBooks(apiResponse.data);
  };

  const loadUsers = async () => {
    let token = localStorage.getItem("token");

    let reqHeader = {
      Authorization: `Bearer ${token}`,
    };

    let apiResponse = await getAllUsers(reqHeader);
    setUsers(apiResponse.data);
  };

  return (
    <>
      <AdminHeader />
      <div className="grid grid-cols-[1fr_5fr]">
        <div>
          <AdminSideBar />
        </div>
        <div>
          <h1 className="text-center text-2xl mt-4 font-bold">All Books</h1>
          <div className="flex justify-center gap-4 my-5">
            <button
              onClick={() => setShowBooks(true)}
              className="border p-2 cursor-pointer"
            >
              Book List
            </button>
            <button
              onClick={() => setShowBooks(false)}
              className="border p-2 cursor-pointer"
            >
              Users
            </button>
          </div>
          {showBooks ? (
            <>
              <div className="text-center">
                <input
                  onChange={(e) => setSearchKey(e.target.value)}
                  placeholder="Search Books"
                  className="bg-blue-900 rounded text-white p-2"
                  type="text"
                />
              </div>

              <div>
                {books?.length > 0 ? (
                  <div className="mx-6 grid grid-cols-4 gap-4 mt-3">
                    {books?.map((eachBook) => (
                      <div className=" border">
                        <img
                          className="w-75"
                          src={`${BaseUrl}/uploads/${eachBook.uploadedImages[0]}`}
                          alt=""
                        />
                        <h2 className="text-center text-blue-700">
                          {eachBook.author}
                        </h2>
                        <h2 className="text-xl text-center">
                          {eachBook.title}
                        </h2>
                        <h2 className="text-center text-blue-700">
                          {eachBook.price} $
                        </h2>
                      </div>
                    ))}
                  </div>
                ) : (
                  <h1>No Books added</h1>
                )}
              </div>
            </>
          ) : (
            <div>
              {users?.length > 0 ? (
                <div className="mx-6 grid grid-cols-3 gap-4">
                  {users?.map((eachUser, index) => (
                    <div key={index} className=" bg-gray-200">
                      <h2 className="text-red-600">
                       UserID: {eachUser._id}
                      </h2>
                      <div className="flex">
                        <img
                          className="w-25"
                          src={eachUser.profile}
                          alt=""
                        />
                        <div>
                          <h2>{eachUser.userName}</h2>
                          <h2>{eachUser.email}</h2>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <h1>No Users Found</h1>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default AdminBooks;
