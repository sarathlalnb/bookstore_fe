import { useEffect, useState } from "react";
import {
  Button,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
} from "flowbite-react";
import { updateProfile } from "../services/AllApi";

const EditProfile = () => {
  const [openModal, setOpenModal] = useState(false);

  const [userDetails, setUserDetails] = useState({});

  const [pswd,setPswd] = useState('')
  const [repPswd,setRepPswd] = useState('')
  const [preview,SetPreview] = useState('')
  const [token,setToken] = useState('')
  const [id,setId] = useState('')

  useEffect(() => {
    let user = JSON.parse(localStorage.getItem("user"));
    setId(user._id)
    console.log(user._id)
    if (user) {
      setUserDetails(user);
    }
    let token1 = localStorage.getItem('token')
    setToken(token1)
  },[]);

  const handleFileChange = (file)=>{
    console.log(file)
    setUserDetails({...userDetails,profile:file})
    let url = URL.createObjectURL(file)
      SetPreview(url)
  }

  const handleSave = async()=>{
    if(pswd == repPswd){

      setUserDetails({...userDetails,password:pswd})
      // proceed to apicall

      let reqHeader = {
         authorization: `Bearer ${token}`,
      }

       

      if(preview){
        // proceed as formdata

        let reqBody = new FormData()

        for(let key in userDetails){
          reqBody.append(key,userDetails[key])
        }

        let apiResponse = await updateProfile(reqBody,reqHeader,id)
        console.log(apiResponse)
      }else{

        // proceed as normal json data
        let {bio,email,password,profile,userName} = userDetails

        let apiResponse = await updateProfile({bio,email,password,profile,userName},reqHeader,id)
        console.log(apiResponse)
      }


    }else{
      alert("Password Missmatch")
    }
  }

  return (
    <>
      <Button className="bg-black p-3" onClick={() => setOpenModal(true)}>
        Edit Profile
      </Button>
      <Modal
        className="mx-100"
        show={openModal}
        onClose={() => setOpenModal(false)}
      >
        <ModalHeader>
          <h1 className="text-2xl">Edit Profile</h1>
        </ModalHeader>
        <ModalBody>
          <div className="mx-40">
            <label htmlFor="img">
              <input
              onChange={(e)=>handleFileChange(e.target.files[0])}
                accept="image/png,image/jpeg,image/jpg"
                style={{ display: "none" }}
                type="file"
                name=""
                id="img"
              />
             {
              preview? <img src={preview} alt="" /> : <img
                className="w-50"
                src="https://static.vecteezy.com/system/resources/thumbnails/008/695/917/small_2x/no-image-available-icon-simple-two-colors-template-for-no-image-or-picture-coming-soon-and-placeholder-illustration-isolated-on-white-background-vector.jpg"
                alt=""
              />
             }
            </label>

            <div>
              <input
              onChange={(e)=>setUserDetails({...userDetails,userName:e.target.value})}
                type="text"
                placeholder="Name"
                className="bg-black text-white p-2 w-100 mt-3"
                value={userDetails?.userName}
              />
            </div>
            <div>
              <input
               onChange={(e)=>setUserDetails({...userDetails,email:e.target.value})}
                type="email"
                placeholder="Email"
                className="bg-black text-white p-2 w-100 mt-3"
                 value={userDetails?.email}
              />
            </div>

            <div>
              <input
              onChange={(e)=>setPswd(e.target.value)}
              value={userDetails?.password}
                type="password"
                placeholder="New Password"
                className="bg-black text-white p-2 w-100 mt-3"
              />
            </div>

            <div>
              <input
              onChange={(e)=>setRepPswd(e.target.value)}
                 value={userDetails?.password}
                type="password"
                placeholder="Repeat New Password"
                className="bg-black text-white p-2 w-100 mt-3"
              />
            </div>

            <div>
              <textarea
               onChange={(e)=>setUserDetails({...userDetails,bio:e.target.value})}
               value={userDetails?.bio}
                placeholder="Profile Bio"
                className="bg-black text-white p-2 w-100 mt-3"
              />
            </div>
          </div>
        </ModalBody>
        <ModalFooter>
          <Button
            className="bg-black me-3 p-2"
            onClick={handleSave}
          >
            Save Changes
          </Button>
          <Button
            className="p-2"
            color="alternative"
            onClick={() => setOpenModal(false)}
          >
            Decline
          </Button>
        </ModalFooter>
      </Modal>
    </>
  );
};

export default EditProfile;
