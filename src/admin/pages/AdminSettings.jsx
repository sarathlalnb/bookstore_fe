import React, { useEffect, useState } from "react";
import AdminHeader from "../components/AdminHeader";
import AdminSideBar from "../components/AdminSideBar";
import { updateProfile } from "../../services/AllApi";

const AdminSettings = () => {
  let user = localStorage.getItem("user");

  const [preview, setPreview] = useState("");

  let userDetails = JSON.parse(user);

  const [id, setId] = useState("");

  useEffect(() => {
    setId(userDetails._id);
  }, []);

  const [profileData, setProfileData] = useState({
    userName: userDetails.userName,
    email: userDetails.email,
    password: userDetails.password,
    profile: userDetails.profile,
    cnfPswd: userDetails.password,
    bio: userDetails.bio,
  });

  const onResetClick = () => {
    setProfileData({
      userName: "",
      email: userDetails.email,
      password: "",
      profile: "",
      cnfPswd: "",
      bio: userDetails.bio,
    });
  };

  console.log(profileData);

  const handleFileChange = (file) => {
    console.log(file);

    setPreview(URL.createObjectURL(file));

    setProfileData({...profileData,profile:file})
  };

  const onUpdateClick = async () => {
    let reqBody = new FormData();

    reqBody.append("userName", profileData.userName);
    reqBody.append("email", profileData.email);
    reqBody.append("password", profileData.password);
    reqBody.append("profile", profileData.profile);
    reqBody.append("bio", profileData.bio);

    if (
      profileData.userName == "" ||
      profileData.password == "" ||
      profileData.cnfPswd == ""
    ) {
      alert("Please Fill The Form");
    } else {
      if (profileData.password == profileData.cnfPswd) {
        // proceed to apicall
        let token = localStorage.getItem("token");
        let reqHeader = {
          authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        };

        console.log(profileData);

        let apiResponse = await updateProfile(reqBody, reqHeader, id);

        if (apiResponse.status == 200) {
          localStorage.setItem("user", JSON.stringify(apiResponse.data));

          alert("successfully Updated");
        } else {
          alert(apiResponse.data.message);
        }
      } else {
        alert("Password Mismatch");
      }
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
          <h1 className="text-2xl text-center p-5">Settings</h1>

          <div className="grid grid-cols-[1fr_1fr] gap-5 items-center">
            <div className="p-5">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Praesentium nihil sit, natus animi, obcaecati ea non maxime
              distinctio doloribus, sequi minus quasi porro libero impedit a
              voluptatum optio vero tempore. Voluptatibus reiciendis temporibus
              eveniet id accusantium aliquid error mollitia, maxime culpa, minus
              similique pariatur, praesentium impedit corrupti dolorum quas. Cum
              optio veritatis nihil maiores laboriosam recusandae, minima modi
              ipsa neque.
            </div>

            <div>
              <div className="bg-blue-500 text-center p-10">
                <div className="text-center m-10">
                  <label htmlFor="inp">
                    <input
                      style={{ display: "none" }}
                      type="file"
                      name=""
                      id="inp"
                      accept="image/png,image/jpeg,image/jpg"
                      onChange={(e) => handleFileChange(e.target.files[0])}
                    />
                    {preview ? (
                      <img
                        className="w-50 rounded-2xl inline-block "
                        src={preview}
                        alt=""
                      />
                    ) : (
                      <img
                        className="w-50 rounded-2xl inline-block "
                        src="https://developers.elementor.com/docs/assets/img/elementor-placeholder-image.png"
                        alt=""
                      />
                    )}
                  </label>
                </div>

                <input
                  className="bg-white p-2 w-100"
                  type="text"
                  placeholder="Full name "
                  onChange={(e) =>
                    setProfileData({ ...profileData, userName: e.target.value })
                  }
                  value={profileData.userName}
                />
                <input
                  className="bg-white p-2 w-100 m-5"
                  type="password"
                  placeholder="Password"
                  onChange={(e) =>
                    setProfileData({ ...profileData, password: e.target.value })
                  }
                  value={profileData.password}
                />
                <input
                  className="bg-white p-2 w-100"
                  type="password"
                  placeholder="Re Enter Password"
                  onChange={(e) =>
                    setProfileData({ ...profileData, cnfPswd: e.target.value })
                  }
                  value={profileData.cnfPswd}
                />

                <div className="flex justify-evenly m-10">
                  <button
                    className="bg-orange-700 p-5 rounded-4xl text-white font-bold hover:bg-white hover:text-black border-2 border-amber-800"
                    onClick={onResetClick}
                  >
                    Reset
                  </button>

                  <button
                    className="bg-green-700 p-5 rounded-4xl text-white font-bold hover:bg-white hover:text-black border-2 border-green-800"
                    onClick={onUpdateClick}
                  >
                    Update
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminSettings;
