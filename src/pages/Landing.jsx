import React, { useEffect, useState } from "react";
import Footer from "../components/Footer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import { getHomeBooks } from "../services/AllApi";
import { BaseUrl } from "../services/BaseUrl";

function Landing() {
  const [bookData, setBookData] = useState([]);

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    let apiResponse = await getHomeBooks();
    let data = apiResponse.data;
    setBookData(data);
  };

  return (
    <>
      <Header />

      {/* Hero Section */}
      <header className="flex justify-center items-center">
        <div id="main" className="flex justify-center items-center w-full">
          <div className="md:grid grid-cols-3 w-full">
            <div></div>
            <div className="text-white flex justify-center items-center flex-col px-5">
              <h1 className="text-5xl">Wonderful Gifts</h1>
              <p>Give your family and friends a book</p>

              <div className="flex mt-10 w-full">
                <input
                  type="text"
                  placeholder="Search Books"
                  className="py-2 px-4 bg-white rounded-3xl placeholder-gray-400 w-full text-black"
                />
                <FontAwesomeIcon
                  icon={faMagnifyingGlass}
                  className="text-blue-800"
                  style={{ marginTop: "11px", marginLeft: "-30px" }}
                />
              </div>
            </div>
            <div></div>
          </div>
        </div>
      </header>

      {/* New Arrivals */}
      <section className="flex justify-center items-center flex-col md:p-10 md:px-40 p-5">
        <h2>NEW ARRIVALS</h2>
        <h4 className="text-2xl">Explore Our Latest Collection</h4>

        <div>
          {/* Static Books */}

          {bookData?.length > 0 ? (
            <div className="md:grid grid-cols-4 w-full mt-5">
              {bookData?.map((eachBook) => (
                <div className="p-3">
                  <div className="p-3 shadow-md">
                    <img
                      src={`${BaseUrl}/uploads/${eachBook.uploadedImages[0]}`}
                      alt="Book"
                      style={{ width: "100%", height: "300px" }}
                    />
                    <div className="flex justify-center flex-col items-center mt-3">
                      <h3>{eachBook.title}</h3>
                      <p>${eachBook.price}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <h1>No Books Found</h1>
          )}
        </div>

        <div className="flex justify-center items-center my-5">
          <Link to={"/all-Books"}>
            <button className="px-3 py-2 bg-blue-900 text-white hover:border hover:border-blue-900 hover:text-blue-900 hover:bg-white">
              Explore More
            </button>
          </Link>
        </div>
      </section>

      {/* Author Section */}
      <section className="flex justify-center items-center flex-col md:p-10 md:px-40 p-5">
        <div className="md:grid grid-cols-2 w-full">
          <div>
            <div className="flex justify-center items-center flex-col">
              <h4>FEATURED AUTHORS</h4>
              <h3 className="text-2xl">Captivates with every word</h3>
            </div>
            <p className="mt-6 text-justify">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt
              fuga nostrum illum distinctio eum quidem recusandae soluta.
            </p>
            <p className="mt-5 text-justify">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt
              vel quia voluptates dicta incidunt illo fuga pariatur sequi error.
            </p>
          </div>

          <div className="px-10 pt-8">
            <img
              src="https://thumbs.dreamstime.com/b/portrait-male-african-american-professional-possibly-business-executive-corporate-ceo-finance-attorney-lawyer-sales-stylish-155546880.jpg"
              alt="Author"
              className="w-full"
            />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <div className="flex justify-center items-center flex-col md:py-10 md:px-40 p-6">
        <h3>TESTIMONIALS</h3>
        <h3 className="text-2xl">See What Others Are Saying</h3>

        <img
          src="https://images.pexels.com/photos/2381069/pexels-photo-2381069.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
          alt="Testimonial"
          style={{ width: "150px", height: "150px", borderRadius: "50%" }}
          className="mt-5"
        />
        <h6 className="mt-3">Treesa Joseph</h6>
        <p className="mt-3 text-center">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore
          perspiciatis porro eveniet. Optio necessitatibus provident autem.
        </p>
      </div>
    </>
  );
}

export default Landing;
