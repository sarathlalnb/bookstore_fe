import React, { useEffect, useState } from "react";
import { getSingleBook, makePayemnt } from "../services/AllApi";
import { Link, useParams } from "react-router-dom";
import { BaseUrl } from "../services/BaseUrl";
import Header from "../components/Header";
import { loadStripe } from "@stripe/stripe-js";

const ViewBooks = () => {
  const [bookDetails, setBookDetails] = useState({});

  let { id } = useParams();

  useEffect(() => {
    getBookDetails();
  }, []);

  const getBookDetails = async () => {
    let token = localStorage.getItem("token");

    let reqHeader = {
      authorization: `Bearer ${token}`,
    };

    let apiResponse = await getSingleBook(id, reqHeader);
    console.log(apiResponse);
    setBookDetails(apiResponse.data);
  };

  const buyBook = async () => {
    const stripe = await loadStripe(
      "pk_test_51SNUjmJclTGe5FyLFaqhUwJgGmtVd5H9dTVZZHx7h14EWyp0wz0c51YRhpNuMbtoQFtEddKMmCKfw8J2cujG0uAl00YK2NjMtS"
    );

    let token = localStorage.getItem("token");
    let reqHeader = {
      Authorization: `Bearer ${token}`,
    };
    let reqBody = {
      bookDetails: bookDetails,
    };

    let apiResponse = await makePayemnt(reqBody, reqHeader);

    if (apiResponse.status == 200) {
      let session = apiResponse.data.session;

      window.location.href = session.url;
    } else {
      console.log("error occured");
    }
  };

  return (
    <div>
      <Header />
      <div className="mx-30 my-30 border p-5">
        <h1 className="text-center text-5xl">{bookDetails?.title}</h1>
        <h5 className="text-center text-2xl text-blue-800">
          {bookDetails?.author}
        </h5>

        <div className="grid grid-cols-[1fr_5fr] gap-10">
          <div className="image">
            <img
              src={`${BaseUrl}/uploads/${bookDetails?.uploadedImages?.[0]}`}
              alt="Image Of Book"
            />
          </div>

          <div className="">
            <div className="flex justify-between">
              <h2>Publisher : {bookDetails?.publisher}</h2>
              <h2>Language : {bookDetails?.language}</h2>

              <h2>No Of Pages : {bookDetails?.noOfPages}</h2>
            </div>
            <div className="flex justify-between mt-5">
              <h2>Seller Mail : {bookDetails?.userMail}</h2>
              <h2>Real Price : {bookDetails?.price}</h2>

              <h2>ISBN : {bookDetails?.isbn}</h2>
            </div>

            <p className="mt-5 font-bold">{bookDetails.abstract}</p>

            <Link className="bg-blue-800 p-1 text-white mt-3" to={"/my-books"}>
              {" "}
              Go Back
            </Link>
            <button
              onClick={buyBook}
              className="bg-green-800 p-1 w-20 ms-5 text-white mt-3"
            >
              Buy Book
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewBooks;
