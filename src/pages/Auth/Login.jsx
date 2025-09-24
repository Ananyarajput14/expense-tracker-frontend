import { useContext, useState } from "react"
import AuthLayout from "../../components/layouts/AuthLayout"
import { Link, useNavigate } from "react-router-dom";
import Input from "../../components/Inputs/Input";
import { validateEmail } from "../../utils/helper";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import { UserContext } from "../../context/UserContext";

const Login = () => {

  const [email,setEmail] = useState("tae@gmail.com");
  const [password,setPassword] = useState("hello1234");
  const [error,setError] = useState(null);
  const {updateUser} = useContext(UserContext);
  const navigate= useNavigate();

  const handleLogin = async(e) => {
    e.preventDefault();

    if(!email || !password){
      setError("All fields are required");
      return;
    }
    if(!validateEmail(email)){
      setError("Please enter a valid email");
      return;
    }
    setError("");

    try{
      const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN,{
        email,
        password
      });
      const{token,user} = response.data;
      if(token){
        localStorage.setItem("Token",token);
        updateUser(user);
        navigate("/dashboard");
      }
    }
    catch(err){
      if(error.response && error.response.data.message){
        setError(error.response.data.message);
      }else{
        setError("Something went wrong. Please try again later.");
      }
  }
}

  return (
    <AuthLayout>
      <div className="w-1/2 h-3/4 md:h-full flex flex-col justify-center">
        <h3 className="text-3xl font-semibold text-black">Welcome back!</h3>
        <p className="text-lg text-slate-700 mt-[5px]">Please enter your details to login</p>

       <form onSubmit={handleLogin}>
       <Input 
       value={email}
       onChange={({target})=>setEmail(target.value)}
       label="Email"
       placeholder="Enter your email"
       type="email"
       />
       <Input 
       value={password}
       onChange={({target})=>setPassword(target.value)}
       label="Password"
       placeholder="Enter your password"
       type="password"
       />

        {error && <p className="text-red-700 text-sm -mt-2 mb-2">{error}</p>}

        <button type="submit" className="cursor-pointer btn-primary">Login</button>
        <p className="text-[13px] text-slate-700 mt-4">
          Don't have an account?{""}
          <Link to="/signup" className="font-medium text-shadow-purple-400 underline">
          Sign Up
          </Link>
        </p>
       </form>

      </div>
    </AuthLayout>
  )
}

export default Login