import AuthLayout from "../../components/layouts/AuthLayout"
import { Link, useNavigate } from "react-router-dom";
import Input from "../../components/Inputs/Input";
import { validateEmail } from "../../utils/helper";
import { useContext, useState } from "react";
import ProfilePhotoSelector from "../../components/Inputs/ProfilePhotoSelector";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import { UserContext } from "../../context/UserContext";
import uploadImage from "../../utils/uploadImage";


const SignUp = () => {

  const [profilePic,setProfilePic] = useState(null);
  const [fullName,setFullName] = useState("");
  const [email,setEmail] = useState("");
  const [error,setError] = useState(null);
  const navigate= useNavigate();
  const [password,setPassword] = useState("");
  const {updateUser} = useContext(UserContext);

  const handleSignUp = async(e)=>{
    e.preventDefault();
    let profileImageUrl="";
    if(!fullName){
      setError("Full name is required");
      return;
    }
    if(!validateEmail(email)){
      setError("Please enter a valid email");
      return;
    }
    if(!password){
      setError("Password is required");
      return;
    }
    setError("");

    try{

      if(profilePic){
        const imageUploadRes = await uploadImage(profilePic);
        profileImageUrl = imageUploadRes.imageUrl || "";
      }

      const response= await axiosInstance.post(API_PATHS.AUTH.REGISTER,{
        fullName,
        email,
        password,
        profileImageUrl
      });

      const {token,user} = response.data;
      if(token){
        localStorage.setItem("token",token);
        updateUser(user);
        navigate("/dashboard");
      }

    }
    catch(err){
      if(error.response && error.response.data.message){
        setError(error.response.data.message);
      }else{
        setError("Something went wrong,please try again");
      }
    }
  }

return (
    <AuthLayout>
      <div className="w-3/4 h-auto md:h-full mt-10 md:mt-0 flex flex-col justify-center">
        <h3 className="text-2xl font-semibold text-black">Create an account</h3>
        <p className="text-lg text-slate-700 mt-[5px]">
          Join us today by entering your details below
        </p>
       <ProfilePhotoSelector image={profilePic} setImage={setProfilePic} />
        <form
          onSubmit={handleSignUp}
          className="mt-6 grid grid-cols-2 gap-4"
        >

          <Input
            value={fullName}
            onChange={({ target }) => setFullName(target.value)}
            label="Full Name"
            placeholder="Enter your name"
            type="text"
          />

          <Input
            value={email}
            onChange={({ target }) => setEmail(target.value)}
            label="Email"
            placeholder="Enter your email"
            type="email"
          />

          <div className="col-span-2">
            <Input
              value={password}
              onChange={({ target }) => setPassword(target.value)}
              label="Password"
              placeholder="Enter your password"
              type="password"
            />
          </div>

           {error && <p className="text-red-700 text-sm -mt-2 mb-2">{error}</p>}

          <div className="col-span-2 mt-4">
            <button
              type="submit"
              className="w-full py-3 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition"
            >
              Sign Up
            </button>
          </div>

          <div className="col-span-2 text-center mt-2">
            <p className="text-sm text-slate-600">
              Already have an account?{" "}
              <Link to="/login" className="text-purple-600 hover:underline">
                Log in
              </Link>
            </p>
          </div>

        </form>
      </div>
    </AuthLayout>
  );
};

export default SignUp;