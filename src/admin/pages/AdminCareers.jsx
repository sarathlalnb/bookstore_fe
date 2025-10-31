import React, { useEffect, useState } from "react";
import AdminHeader from "../components/AdminHeader";
import AdminSideBar from "../components/AdminSideBar";
import {
  addNewJob,
  deleteJob,
  getAllJobs,
  ViewApplicants,
} from "../../services/AllApi";
import { Card, Button } from "flowbite-react";
import { Label, TextInput } from "flowbite-react";
import {
  Table,
  TableBody,
  Textarea,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
} from "flowbite-react";
import { Modal, ModalBody, ModalFooter, ModalHeader } from "flowbite-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDeleteLeft, faTrash } from "@fortawesome/free-solid-svg-icons";
import { BaseUrl } from "../../services/BaseUrl";

const AdminCareers = () => {
  const [showJob, setShowJob] = useState(true);
  const [jobs, setJobs] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [applicants, setApplicants] = useState([]);

  const [jobDetails, setJobDetails] = useState({
    jobTitle: "",
    jobLocation: "",
    jobType: "",
    salary: 0,
    qualification: "",
    experiance: 0,
    jobDescription: "",
  });

  useEffect(() => {
    loadJobs();
    loadApplicants();
  }, []);

  const loadJobs = async () => {
    let token = localStorage.getItem("token");

    let reqHeader = {
      Authorization: `Bearer ${token}`,
    };

    let apiResponse = await getAllJobs(reqHeader);
    setJobs(apiResponse.data);
  };

  const loadApplicants = async () => {
    let token = localStorage.getItem("token");

    let reqHeader = {
      Authorization: `Bearer ${token}`,
    };

    let apiResponse = await ViewApplicants(reqHeader);

    setApplicants(apiResponse.data);
  };

  const onDeleteClick = async (id) => {
    let token = localStorage.getItem("token");

    let reqHeader = {
      Authorization: `Bearer ${token}`,
    };

    let apiResponse = await deleteJob(id, reqHeader);
    if (apiResponse.status == 200) {
      alert("Successfully Deleted");
      loadJobs();
    } else {
      alert("Error Oocured");
    }
  };

  const addJob = async () => {
    if (
      jobDetails.jobTitle == "" ||
      jobDetails.jobLocation == "" ||
      jobDetails.jobType == "" ||
      jobDetails.salary == "" ||
      jobDetails.qualification == "" ||
      jobDetails.experiance == "" ||
      jobDetails.jobDescription == ""
    ) {
      alert("Please Fill the form");
    } else {
      let token = localStorage.getItem("token");

      let reqHeader = {
        Authorization: `Bearer ${token}`,
      };

      let apiResponse = await addNewJob(jobDetails, reqHeader);

      if (apiResponse.status == 201) {
        alert("Successfully Created");
        loadJobs();
      } else {
        alert("Error Occurred");
      }
      setOpenModal(false);
    }
  };

  return (
    <>
      <AdminHeader />
      <div className="grid grid-cols-[1fr_5fr]">
        <div>
          <AdminSideBar />
        </div>
        <div>
          <h1 className="text-center font-bold text-2xl mt-5">Careers</h1>
          <div className="flex justify-center gap-4 my-5">
            <button
              onClick={() => setShowJob(true)}
              className="border p-2 cursor-pointer"
            >
              Job Post
            </button>
            <button
              onClick={() => setShowJob(false)}
              className="border p-2 cursor-pointer"
            >
              View Applicant
            </button>
          </div>
          {showJob ? (
            <div className="mx-10 pt-4">
              <div className="flex justify-between">
                <div>
                  <input
                    placeholder="Search by title"
                    type="text"
                    className="p-2 border"
                  />
                  <button className="p-2 bg-blue-800 text-white">Search</button>
                </div>
                <div className="ms-200">
                  <Button
                    className="bg-black p-3"
                    onClick={() => setOpenModal(true)}
                  >
                    Add
                  </Button>
                </div>
                <Modal show={openModal} onClose={() => setOpenModal(false)}>
                  <ModalHeader className="!bg-amber-50 text-amber-950">
                    Application Form
                  </ModalHeader>
                  <ModalBody className="!bg-amber-50  text-amber-950">
                    <div className="space-y-6">
                      <p className="text-base leading-relaxed text-gray-500 dark:text-gray-400">
                        <TextInput
                          onChange={(e) =>
                            setJobDetails({
                              ...jobDetails,
                              jobTitle: e.target.value,
                            })
                          }
                          value={jobDetails?.jobTitle}
                          type="text"
                          placeholder="Job Title"
                          color="warning"
                          className="w-100  !bg-amber-50 !text-amber-950 font-extrabold  me-3 my-2"
                        />
                        <TextInput
                          onChange={(e) =>
                            setJobDetails({
                              ...jobDetails,
                              jobLocation: e.target.value,
                            })
                          }
                          value={jobDetails?.jobLocation}
                          type="text"
                          placeholder="Location"
                          color="warning"
                          className="w-100  !bg-amber-50 !text-amber-950 font-extrabold  me-3 my-2"
                        />

                        <TextInput
                          onChange={(e) =>
                            setJobDetails({
                              ...jobDetails,
                              jobType: e.target.value,
                            })
                          }
                          value={jobDetails?.jobType}
                          type="text"
                          placeholder="Job type"
                          color="warning"
                          className="w-100  !bg-amber-50 !text-amber-950 font-extrabold  me-3 my-2"
                        />

                        <TextInput
                          onChange={(e) =>
                            setJobDetails({
                              ...jobDetails,
                              salary: e.target.value,
                            })
                          }
                          value={jobDetails?.salary}
                          type="text"
                          placeholder="Salary"
                          color="warning"
                          className="w-100  !text-amber-950 font-extrabold "
                        />
                        <TextInput
                          onChange={(e) =>
                            setJobDetails({
                              ...jobDetails,
                              qualification: e.target.value,
                            })
                          }
                          value={jobDetails?.qualification}
                          type="text"
                          placeholder="Qualification"
                          color="warning"
                          className="w-100   !text-amber-950 font-extrabold me-3 my-2"
                        />
                        <TextInput
                          onChange={(e) =>
                            setJobDetails({
                              ...jobDetails,
                              experiance: e.target.value,
                            })
                          }
                          value={jobDetails?.experiance}
                          type="text"
                          placeholder="Experience "
                          color="warning"
                          className="w-100   !text-amber-950 font-extrabold "
                        />
                      </p>
                      <p className="text-base leading-relaxed ">
                        <div className="max-w ">
                          <Textarea
                            onChange={(e) =>
                              setJobDetails({
                                ...jobDetails,
                                jobDescription: e.target.value,
                              })
                            }
                            value={jobDetails?.jobDescription}
                            id="comment"
                            placeholder="Description"
                            color="warning"
                            required
                            rows={4}
                            className="!bg-amber-50  !text-amber-950 font-extrabold "
                          />
                        </div>{" "}
                      </p>
                    </div>
                  </ModalBody>
                  <ModalFooter>
                    <Button onClick={addJob} className="bg-black">
                      Add
                    </Button>
                    <Button color="alternative">Reset</Button>
                  </ModalFooter>
                </Modal>
              </div>

              {jobs?.length > 0 ? (
                <div className="flex flex-row flex-wrap justify-evenly ">
                  {jobs?.map((job) => (
                    <div>
                      {" "}
                      <Card className="!bg-amber-100 my-4 w-100">
                        <div className="flex justify-between">
                          <h1 className="text-3xl text-black">
                            {job.jobTitle}
                          </h1>
                          <FontAwesomeIcon
                            onClick={() => onDeleteClick(job._id)}
                            className="text-xl text-red-800"
                            icon={faTrash}
                          />
                        </div>
                        <hr />
                        <div>
                          <p> {job.location}</p>
                          <p> Job Type : {job.jobType}</p>
                          <p> Salary : {job.salary}/month</p>
                          <p> Qualification : {job.qualification}</p>
                          <p>Experience : {job.expericence}</p>

                          <p> Description :{job.description}</p>
                        </div>
                      </Card>
                    </div>
                  ))}
                </div>
              ) : (
                <h1 className="text-center text-2xl"> No jobs Added</h1>
              )}
            </div>
          ) : (
            <div className="mx-10">
              <table style={{ width: "75vw" }} className="border w-100">
                <thead className="bg-blue-400">
                  <th>Sl</th>
                  <th>Job Title</th>
                  <th>Qualification</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Cover Letter</th>
                  <th>Resume</th>
                </thead>
                {applicants?.length > 0 ? (
                  <tbody>
                    {applicants.map((eachApplicant, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{eachApplicant.JobTitle}</td>
                        <td>{eachApplicant.Qualification}</td>
                        <td>{eachApplicant.email}</td>
                        <td>{eachApplicant.Phone}</td>
                        <td>{eachApplicant.coverLetter}</td>
                        <td>
                          {" "}
                          <a
                            href={`${BaseUrl}/uploads/${eachApplicant.resume} `}
                          >
                             resume
                          </a>{" "}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                ) : (
                  <h1>No Applicants</h1>
                )}
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default AdminCareers;
