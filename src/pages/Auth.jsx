import { width } from "@fortawesome/free-brands-svg-icons/fa11ty";
import { faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUser, googleLogin, loginUser } from "../services/AllApi";
import { ToastContainer, toast } from "react-toastify";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import { AuthContext } from "../context/authContext";

const Auth = ({ insideRegister }) => {
  const navigate = useNavigate();

  const { saveToken } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    userName: "",
    password: "",
    email: "",
  });

  const registerUser = async () => {
    try {
      let apiResponse = await createUser(formData);
      if (apiResponse.status == 201) {
        toast("Successfully Registered");
      } else {
        toast(apiResponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
    }
    setFormData({
      userName: "",
      password: "",
      email: "",
    });
  };

  const loginBtnClick = async () => {
    console.log("first");
    try {
      let apiResponse = await loginUser(formData);
      if (apiResponse.status == 200) {
        toast("Successfully Logined");
        console.log(apiResponse);

        // localStorage.setItem("token", apiResponse.data.token);
        saveToken(apiResponse.data.token)
        localStorage.setItem("user", JSON.stringify(apiResponse.data.user));

        if (apiResponse.data.user.email == "admin@gmail.com") {
          navigate("/admin-home");
          // navigate to admin home
        } else {
          navigate("/");
          // navigate to user home
        }
      } else {
        toast(apiResponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleGAuthDecode = async (googleToken) => {
    const decoded = jwtDecode(googleToken);
    // console.log(decoded);

    let reqBody = {
      userName: decoded.name,
      email: decoded.email,
      profile: decoded.picture,
    };

    let apiResponse = await googleLogin(reqBody);
    if (apiResponse.status == 200 || apiResponse.status == 201) {
      localStorage.setItem("token", apiResponse.data.token);
      localStorage.setItem("user", JSON.stringify(apiResponse.data.user));
      navigate("/");
    } else {
      toast(apiResponse.response.data.message);
    }
  };

  return (
    <>
      <div id="AuthBg">
        <h1 className="text-gray-800 font-bold text-center text-6xl pt-20">
          BOOK STORE
        </h1>
        <div className="grid grid-cols-3 mt-17 ">
          <div></div>
          <div
            className="bg-gray-800"
            style={{ height: "500px", width: "500px" }}
          >
            <div className="text-center text-white text-4xl mt-10">
              <FontAwesomeIcon icon={faUser} />{" "}
              <h1 className="mt-5">{insideRegister ? "Register" : "Login"}</h1>
            </div>

            <div className="text-center mt-10">
              {insideRegister ? (
                <input
                  value={formData.userName}
                  onChange={(e) =>
                    setFormData({ ...formData, userName: e.target.value })
                  }
                  type="text"
                  placeholder="USERNAME"
                  className="bg-white w-sm p-2"
                />
              ) : (
                ""
              )}
              <input
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                type="text"
                placeholder="EMAIL"
                className="bg-white w-sm p-2 mt-4"
              />
              <input
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                type="password"
                placeholder="Password"
                className="bg-white w-sm p-2 mt-4"
              />
            </div>
            <div className="text-center mt-8">
              {insideRegister ? (
                <button
                  onClick={registerUser}
                  className="bg-green-800 text-white p-2 rounded-2xl w-sm"
                >
                  Register
                </button>
              ) : (
                <button
                  onClick={loginBtnClick}
                  className="bg-green-800 text-white p-2 rounded-2xl w-sm"
                >
                  Login
                </button>
              )}
              <h2 className="text-white text-2xl">
                ----------------- or -----------------
              </h2>

              {/* google auth */}
              <div className="mx-30">
                <GoogleLogin
                  onSuccess={(credentialResponse) => {
                    // console.log(credentialResponse);
                    handleGAuthDecode(credentialResponse.credential);
                  }}
                  onError={() => {
                    console.log("Login Failed");
                  }}
                />
              </div>
              {insideRegister ? (
                <h2 className="text-white">
                  Already a USER?{" "}
                  <Link className="text-blue-700" to={"/login"}>
                    Click here to Login
                  </Link>{" "}
                </h2>
              ) : (
                <h2 className="text-white">
                  Are you a New User?{" "}
                  <Link className="text-blue-700" to={"/register"}>
                    Click here to Register
                  </Link>{" "}
                </h2>
              )}
            </div>
          </div>
          <div></div>
        </div>
      </div>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </>
  );
};

export default Auth;
