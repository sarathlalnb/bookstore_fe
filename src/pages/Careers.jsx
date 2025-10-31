import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLocationDot,
  faSquareArrowUpRight,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { addNewJob, applyJob, getAllJobs } from "../services/AllApi";

const Careers = () => {
  const [showModal, setShowModal] = useState(false);
  const [jobs, setJobs] = useState([]);

  const [applicantData, setApplicantData] = useState({
    fullName: "",
    JobTitle: "",
    Qualification: "",
    email: "",
    Phone: "",
    coverLetter: "",
    resume: "",
  });

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    let token = localStorage.getItem("token");

    let reqHeader = {
      Authorization: `Bearer ${token}`,
    };

    let apiResponse = await getAllJobs(reqHeader);
    setJobs(apiResponse.data);
  };

  const showModalFn = (jobTitle) => {
    setApplicantData({ ...applicantData, JobTitle: jobTitle });
    setShowModal(true);
  };

  const onApplyClick = async () => {
    if (
      applicantData.JobTitle == "" ||
      applicantData.Phone == "" ||
      applicantData.Qualification == "" ||
      applicantData.coverLetter == "" ||
      applicantData.email == "" ||
      applicantData.fullName == "" ||
      applicantData.resume == ""
    ) {
      alert("Please Fill the form");
    } else {
      let reqHeader = {
        "Content-Type": "multipart/form-data",
      };

      let reqBody = new FormData();

      for (let key in applicantData) {
        reqBody.append(key, applicantData[key]);
      }

      let apiResponse = await applyJob(reqBody, reqHeader);

      if(apiResponse.status ==201){
        alert("successfully Applied")
      }else{
        alert("Something went wrong")
      }
      setShowModal(false)
    }
  };

  return (
    <>
      <Header />

      <div className="md:grid grid-cols-[1fr_4fr_1fr] my-10">
        <div></div>
        <div className="p-5">
          <h1 className=" text-center text-3xl">Careers</h1>
          <p className="text-justify mt-5 md:text-center ">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quos,
            excepturi? Dicta recusandae laboriosam, similique pariatur nemo
            veniam voluptatem autem excepturi. Quam quidem rem non voluptatem
            sunt tenetur cupiditate itaque reprehenderit. Lorem ipsum dolor sit
            amet consectetur, adipisicing elit. Doloribus, atque accusantium
            reprehenderit hic omnis sint quidem, nihil voluptatum magnam
            laboriosam corporis aliquam
          </p>
        </div>
        <div></div>
      </div>

      <h1 className="md:ms-20 ms-5 text-2xl my-10">Current Opening</h1>

      <div className="md:grid grid-cols-3 my-10">
        <div></div>
        <div className="flex px-5">
          <input
            type="text"
            placeholder="Search By Title"
            className="bg-white p-2 border border-gray-200 w-full"
          />
          <button className="bg-green-900 px-4 py-3 text-white hover:bg-green-950">
            Search
          </button>
        </div>
        <div></div>
      </div>

      {/* card */}
      {jobs?.length > 0 ? (
        <div className="mx-40">
          {jobs?.map((eachJob) => (
            <div className="p-5 shadow rounded">
              <div className="grid grid-cols-[8fr_1fr]">
                <div>
                  <h1 className="text-xl">{eachJob.jobTitle}</h1>
                  <hr className="border-gray-300 mt-3" />
                </div>
                <div>
                  <button
                    onClick={() => showModalFn(eachJob.jobTitle)}
                    type="button"
                    className="bg-blue-800 px-4 py-3 rounded text-white ms-4"
                  >
                    Apply{" "}
                    <FontAwesomeIcon
                      icon={faSquareArrowUpRight}
                      className=" ms-1"
                    />{" "}
                  </button>
                </div>
              </div>
              <div className="my-4">
                <h1 className="text-blue-700">
                  {" "}
                  <FontAwesomeIcon icon={faLocationDot} /> {eachJob.location}
                </h1>
                <h1 className="mt-3">Job Type : {eachJob.jobType} </h1>
                <h1 className="mt-3">Salary : {eachJob.salary} </h1>
                <h1 className="mt-3">
                  Qualification : {eachJob.qualification}{" "}
                </h1>
                <h1 className="mt-3">Experience : {eachJob.experiance} </h1>
                <h1 className="text-justify mt-3">
                  Description : {eachJob.jobDescription}{" "}
                </h1>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <h1> No Jobs Found</h1>
      )}

      {showModal ? (
        <div
          open={showModal}
          onClose={() => setShowModal(false)}
          className="relative z-10"
        >
          <div
            transition
            className="fixed inset-0 bg-gray-900/50 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"
          />

          <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
            <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
              <div>
                <div className="flex justify-between w-2xl bg-gray-800 text-white p-4">
                  <h2>Application form</h2>
                  <button
                    className="cursor-pointer"
                    onClick={() => setShowModal(false)}
                  >
                    Close
                  </button>
                </div>
                <div className="bg-white p-2">
                  <div className="flex justify-evenly">
                    <input
                      onChange={(e) =>
                        setApplicantData({
                          ...applicantData,
                          fullName: e.target.value,
                        })
                      }
                      className="border rounded p-2"
                      placeholder="Full Name"
                      type="text"
                      value={applicantData.fullName}
                    />
                    <input
                      onChange={(e) =>
                        setApplicantData({
                          ...applicantData,
                          Qualification: e.target.value,
                        })
                      }
                      className="border rounded p-2"
                      placeholder="Qualification"
                      type="text"
                      value={applicantData.Qualification}
                    />
                  </div>
                  <div className="flex justify-evenly mt-2">
                    <input
                      onChange={(e) =>
                        setApplicantData({
                          ...applicantData,
                          email: e.target.value,
                        })
                      }
                      className="border rounded p-2"
                      placeholder="Email Id"
                      type="text"
                      value={applicantData.email}
                    />
                    <input
                      onChange={(e) =>
                        setApplicantData({
                          ...applicantData,
                          Phone: e.target.value,
                        })
                      }
                      value={applicantData.Phone}
                      className="border rounded p-2"
                      placeholder="Phone Number"
                      type="text"
                    />
                  </div>
                  <textarea
                    onChange={(e) =>
                      setApplicantData({
                        ...applicantData,
                        coverLetter: e.target.value,
                      })
                    }
                    value={applicantData.coverLetter}
                    placeholder="Cover Letter"
                    name=""
                    id=""
                    className="w-120 mt-2 border"
                  ></textarea>
                  <div>
                    <label htmlFor="">Resume :- </label>
                    <input
                      onChange={(e) =>
                        setApplicantData({
                          ...applicantData,
                          resume: e.target.files[0],
                        })
                      }
                      type="file"
                      name=""
                      id=""
                    />
                  </div>
                </div>
                <div className="bg-gray-400 flex justify-end gap-5">
                  <button
                    onClick={onApplyClick}
                    className="bg-amber-600 p-2 rounded-xl border-1 "
                  >
                    Submit
                  </button>
                  <button className="bg-blue-600 p-2 rounded-xl border-1 ">
                    Reset
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
    </>
  );
};

export default Careers;
