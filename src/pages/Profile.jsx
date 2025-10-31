import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import { createBook, getUserBooks } from "../services/AllApi";
import EditProfile from "../components/EditProfile";
import { Card } from "flowbite-react";
import { BaseUrl } from "../services/BaseUrl";

const Profile = () => {
  const [userDetails, setUserDetails] = useState({});

  const [sellFlag, setSellFlag] = useState(true);
  const [BookFlag, setBookFlag] = useState(false);
  const [purchaseFlag, setPurchaseFlag] = useState(false);

  const [preview, SetPreview] = useState("");

  const [previewList, setPreviewList] = useState([]);
  const [userBooks,setUserBooks] = useState([])

  const [bookData, setBookData] = useState({
    title: "",
    author: "",
    imageUrl: "",
    noOfPages: 0,
    price: 0,
    discountPrice: 0,
    abstract: "",
    publisher: "",
    category: "",
    language: "",
    isbn: "",
    bookImages: [],
  });

  console.log(bookData);
  useEffect(() => {
    let user = JSON.parse(localStorage.getItem("user"));

    if (user) {
      setUserDetails(user);
    }

    loadUserBooks()
  }, []);

  const loadUserBooks = async()=>{

    let token = localStorage.getItem("token");


    let reqHeader = {
      authorization : `Bearer ${token}`
    }

    let apiResponse = await getUserBooks(reqHeader)

    setUserBooks(apiResponse.data)

  }

  const ViewSellBook = () => {
    setSellFlag(true);
    setBookFlag(false);
    setPurchaseFlag(false);
  };

  const ViewBookStatus = () => {
    setSellFlag(false);
    setBookFlag(true);
    setPurchaseFlag(false);
  };

  const ViewPurchase = () => {
    setSellFlag(false);
    setBookFlag(false);
    setPurchaseFlag(true);
  };

  const handleFileChange = (e) => {
    let imgFile = e.target.files[0];
    console.log(imgFile);
    SetPreview(URL.createObjectURL(imgFile));

    setPreviewList([...previewList, URL.createObjectURL(imgFile)]);

    let aBookImages = bookData.bookImages;
    aBookImages.push(imgFile);

    setBookData({ ...bookData, bookImages: aBookImages });
  };

  const handleSubmit = async () => {
    const {
      title,
      author,
      imageUrl,
      noOfPages,
      price,
      abstract,
      publisher,
      category,
      language,
      isbn,
      bookImages,
    } = bookData;

    if (
      title == "" ||
      author == "" ||
      imageUrl == "" ||
      noOfPages == 0 ||
      price == 0 ||
      abstract == "" ||
      publisher == "" ||
      category == "" ||
      language == "" ||
      isbn == "" ||
      bookImages == []
    ) {
      alert("Please fill the form");
    } else {
      let token = localStorage.getItem("token");

      let header = {
        authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      };

      let reqBody = new FormData();

      for (let key in bookData) {
        if (key !== "bookImages") {
          reqBody.append(key, bookData[key]);
        } else {
          bookData.bookImages.forEach((eachImageFile) => {
            reqBody.append("bookImages", eachImageFile);
          });
        }
      }

      let apiResponse = await createBook(reqBody, header);
      console.log(apiResponse);

      // proceeed to api cal
    }
  };

  return (
    <>
      <Header />
      <div style={{ height: "250px" }} className="bg-gray-800 "></div>
      <div
        style={{ width: "250px", marginTop: "-160px", marginLeft: "80px" }}
        className=""
      >
        <img
          className="w-50  border-12 border-white rounded-4xl"
          src="https://static.vecteezy.com/system/resources/previews/036/594/092/non_2x/man-empty-avatar-photo-placeholder-for-social-networks-resumes-forums-and-dating-sites-male-and-female-no-photo-images-for-unfilled-user-profile-free-vector.jpg"
          alt=""
        />
      </div>
      <div className="mx-25 ">
        <h1 className="text-xl font-bold">
          {userDetails ? userDetails.userName : "User"}
        </h1>
        <EditProfile />
      </div>

      <div className="text-center">
        <button
          onClick={ViewSellBook}
          className="bg-gray-600 text-white border-2 p-2"
        >
          Sell Book
        </button>
        <button
          onClick={ViewBookStatus}
          className="bg-gray-600 text-white border-2 p-2"
        >
          Book Status
        </button>
        <button
          onClick={ViewPurchase}
          className="bg-gray-600 text-white border-2 p-2"
        >
          Purchase History
        </button>
      </div>
      {/* truthy operator */}
      {sellFlag && (
        <div className="mx-30 bg-gray-600 text-white text-center p-10 mt-5">
          <h1 className="text-2xl">Book Details</h1>
          <div className="flex justify-center gap-5 mt-5">
            <div className="">
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, title: e.target.value })
                }
                placeholder="Title"
                className="bg-white text-black p-2 w-100 block mb-5"
                type="text"
              />
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, author: e.target.value })
                }
                placeholder="Author"
                className="bg-white  text-black p-2 w-100 block mb-5"
                type="text"
              />
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, noOfPages: e.target.value })
                }
                placeholder="No Of Pages"
                className="bg-white  text-black p-2 w-100 block mb-5"
                type="Number"
              />
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, imageUrl: e.target.value })
                }
                placeholder="Image Url"
                className="bg-white  text-black p-2 w-100 block mb-5"
                type="text"
              />
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, price: e.target.value })
                }
                placeholder="Price"
                className="bg-white  text-black p-2 w-100 block mb-5"
                type="Number"
              />
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, discountPrice: e.target.value })
                }
                placeholder="Discount Price"
                className="bg-white  text-black p-2 w-100 block"
                type="text"
              />

              <textarea
                onChange={(e) =>
                  setBookData({ ...bookData, abstract: e.target.value })
                }
                placeholder="Abstract"
                rows={5}
                cols={47}
                name=""
                className="mt-5 bg-white text-black"
                id=""
              ></textarea>
            </div>
            <div className="">
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, publisher: e.target.value })
                }
                placeholder="Publisher"
                className="bg-white  text-black p-2 mb-5 w-100 block"
                type="text"
              />
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, language: e.target.value })
                }
                placeholder="Language"
                className="bg-white  text-black p-2 mb-5 w-100 block"
                type="text"
              />
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, isbn: e.target.value })
                }
                placeholder="ISBN"
                className="bg-white  text-black mb-5 p-2 w-100 block"
                type="text"
              />
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, category: e.target.value })
                }
                placeholder="Category"
                className="bg-white  text-black p-2 w-100 block"
                type="text"
              />

              <label htmlFor="imageInput">
                <input
                  onChange={(e) => handleFileChange(e)}
                  style={{ visibility: "hidden" }}
                  type="file"
                  name=""
                  id="imageInput"
                  accept="image/png,image/jpeg,image/jpg"
                />
                <img
                  style={{ width: "200px" }}
                  src={
                    preview
                      ? preview
                      : "https://static.vecteezy.com/system/resources/thumbnails/008/695/917/small_2x/no-image-available-icon-simple-two-colors-template-for-no-image-or-picture-coming-soon-and-placeholder-illustration-isolated-on-white-background-vector.jpg"
                  }
                  alt=""
                />
              </label>

              <div className="flex mt-4 gap-2">
                {preview
                  ? previewList?.map((eachPreview) => (
                      <img className="w-25" src={eachPreview} alt="Previews" />
                    ))
                  : ""}
                {previewList?.length < 3 && previewList.length > 0 ? (
                  <label htmlFor="imageInput">
                    <input
                      onChange={(e) => handleFileChange(e)}
                      style={{ visibility: "hidden" }}
                      type="file"
                      name=""
                      id="imageInput"
                      accept="image/png,image/jpeg,image/jpg"
                    />
                    <img
                      className="w-25"
                      src="https://cdn-icons-png.flaticon.com/512/4211/4211763.png"
                      alt=""
                    />
                  </label>
                ) : (
                  ""
                )}
              </div>
            </div>
          </div>
          <button
            onClick={handleSubmit}
            className="bg-amber-800 mt-5 p-4 rounded-2xl text-xl"
          >
            Add Book
          </button>
        </div>
      )}
      {BookFlag && (
        <div className="mx-60 mt-10 ">


{
  userBooks?.length>0? <div className="  grid grid-cols-3 gap-3">
 
 {
  userBooks?.map((eachBook)=>(
      <Card
            className="max-w-sm"
            imgAlt="Meaningful alt text for an image that is not purely decorative"
            imgSrc={`${BaseUrl}/uploads/${eachBook.uploadedImages[0]}`}
          >
            <h5 className="text-2xl font-bold  text-gray-900 ">
             {eachBook?.title}
            </h5>
            <h6 className="text-xl font-bold  text-gray-900 ">
             $ {eachBook?.price}
            </h6>
            <p className="font-normal text-gray-700 dark:text-gray-400">
              {eachBook?.abstract}
            </p>
          </Card>
  ))
 }

  </div> : <h1>No Books Added </h1>
}

       

        </div>
      )}
      {purchaseFlag && <div className="">Purchase History Div</div>}
    </>
  );
};

export default Profile;
