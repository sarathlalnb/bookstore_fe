import React, { useContext, useEffect, useState } from "react";
import Header from "../components/Header";
import { Link } from "react-router-dom";
import { getAllBooks } from "../services/AllApi";
import { Card } from "flowbite-react";
import { BaseUrl } from "../services/BaseUrl";
import { AuthContext } from "../context/authContext";

const AllBooks = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [category, setcategory] = useState([]);
  const [books, setBooks] = useState([]);
  const [duplicateBooks, setDuplicateBooks] = useState([]);

  const { token } = useContext(AuthContext);

  useEffect(() => {
    if (token) {
      setIsLoggedIn(true);
      getBooks();
    }
  }, []);

  const getBooks = async (search) => {
    try {
      let header = {
        authorization: `Bearer ${token}`,
      };
      let apiResponse;
      if (search) {
        apiResponse = await getAllBooks(header, search);
      } else {
        apiResponse = await getAllBooks(header, "");
      }
      let data = apiResponse.data;
      setBooks(data);
      setDuplicateBooks(data);

      // let categories = data.map((eachBook) => eachBook.category);

      let categories = [];

      data.forEach((eachBook) => {
        // novel

        if (!categories.includes(eachBook.category)) {
          categories.push(eachBook.category);
        }
      });

      setcategory(categories);
      console.log(categories);
    } catch (error) {
      console.log(error);
    }
  };

  const filterBooks = (cat) => {
    let allBooks = books;

    let filteredBooks = duplicateBooks.filter(
      (eachBook) => eachBook.category == cat
    );
    console.log(filteredBooks);
    // allbooks = 10
    setBooks(filteredBooks);
    // all =2
  };

  return (
    <>
      <Header />
      {/* give the condition for login here */}
      {isLoggedIn ? (
        <div>
          <h1 className="text-center text-2xl my-4">Colllections</h1>
          <div className="flex justify-center">
            <div>
              <input
                onChange={(e) => {
                  getBooks(e.target.value);
                }}
                className="border p-2 w-md rounded"
                placeholder="Search By Book Name"
                type="text"
              />
              <button
                onClick={getBooks}
                className="bg-blue-800 text-white border rounded p-2"
              >
                Search
              </button>
            </div>
          </div>
          <div className="grid grid-cols-[1fr_5fr] mt-10 ms-10">
            <div>
              {/* grid to show categories */}
              {category?.map((eachCategory, index) => (
                <div>
                  <input
                    onChange={() => filterBooks(eachCategory)}
                    type="radio"
                    name="category"
                    id={index}
                  />
                  <label htmlFor={index}>{eachCategory}</label>
                </div>
              ))}
            </div>
            <div>
              {/* grid to show books */}
              {books.length > 0 ? (
                <div className="grid grid-cols-3 gap-4">
                  {books?.map((eachBook, index) => (
                    <Card
                      key={index}
                      className="max-w-sm"
                      imgAlt="Meaningful alt text for an image that is not purely decorative"
                      imgSrc={`${BaseUrl}/uploads/${eachBook.uploadedImages[0]}`}
                    >
                      <h5 className="text-2xl font-bold  text-gray-900 ">
                        {eachBook.title}
                      </h5>
                      <p className="font-normal text-gray-700 dark:text-gray-400">
                        {eachBook.abstract}
                      </p>
                      <Link
                        to={`/view-books/${eachBook._id}`}
                        className="bg-blue-900 w-25 p-2 rounded-xl text-white"
                      >
                        View More
                      </Link>
                    </Card>
                  ))}
                </div>
              ) : (
                <h1 className="text-center text-xl text-shadow-red-700">
                  Noo Books Found
                </h1>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex justify-center">
          <div>
            <img
              className="w-75"
              src="https://cdn-icons-gif.flaticon.com/17905/17905768.gif"
              alt=""
            />
            <h2 className="text-2xl">
              Please{" "}
              <Link className="text-blue-700 underline" to={"/login"}>
                Login
              </Link>{" "}
              To Explore More
            </h2>
          </div>
        </div>
      )}
    </>
  );
};

export default AllBooks;
