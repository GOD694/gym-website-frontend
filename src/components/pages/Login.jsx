import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../store/Auth";




const Login = () => {


  const [Form, setform] = useState({email:"",password:""});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const {API ,LocalStorageToken} = useAuth();


  const handleChange =async(e)=>{
       const {name,value } = e.target;
       
       setform({
        ...Form,
        [name]: value
      });
  };

  const handleSubmit =async(e)=>{
    try {
      setLoading(true);
      e.preventDefault();
      const response =await fetch(`${API}/auth/login`,{
        method:"POST",
        headers:{
          "Content-Type": "application/json",
        },
        body:JSON.stringify(Form)

      });
      
      const Data = await response.json();
      if (response.ok) {
        alert("login successful");
        LocalStorageToken(Data.token);
        setform({ email: "", password: "" });
        console.log(Data);
        navigate('/');
      } else {
        const err = Data?.error?.message || "invalid crediential"
        console.log("error inside response ", err);
        alert(err);
      }
  
      
      

    } catch (error) {
      console.log(error);
      
    }finally{
      setLoading(false);
    }
  };



  return (
    <section className="min-h-screen bg-linear-to-b from-black via-zinc-900 to-black text-white px-4 py-28 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-white/10 bg-black/40 backdrop-blur-md shadow-2xl shadow-black/40 lg:grid-cols-2">
          <div className="p-6 sm:p-8 lg:p-12">
            <p className="text-sm uppercase tracking-widest text-red-400 font-semibold">
              Welcome back
            </p>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
              Login to your account
            </h1>
            <p className="mt-4 text-sm text-zinc-300 sm:text-base">
              Access your workout plans, BMI history, and progress dashboard in
              one place.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-2xl font-bold">Daily</p>
                <p className="text-sm text-zinc-300">Track your training</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-2xl font-bold">Anytime</p>
                <p className="text-sm text-zinc-300">Continue where you left</p>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 p-6 sm:p-8 lg:border-l lg:border-t-0 lg:p-12">
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="email"
                  className="mb-1 block text-sm font-semibold text-zinc-200"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  value={Form.email}
                  onChange={handleChange}
                  type="text"
                  placeholder="email...."
                  className="w-full rounded-lg border border-white/15 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-zinc-400 outline-none transition focus:border-red-400"
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-1 block text-sm font-semibold text-zinc-200"
                >
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  value={Form.password}
                  onChange={handleChange}
                  type="password"
                  placeholder="Enter password"
                  className="w-full rounded-lg border border-white/15 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-zinc-400 outline-none transition focus:border-red-400"
                />
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-zinc-300">
                  <input type="checkbox" className="accent-red-500" />
                  Remember me
                </label>
                <button type="button" className="text-red-400 hover:text-red-300">
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full rounded-lg bg-red-700 px-4 py-3 text-sm font-bold uppercase tracking-wide transition hover:bg-red-600 ${loading ? "cursor-progress bg-red-200": "cursor-pointer"}`}
              >
               {loading ? "login......": "Login"}
              </button>

              <p className="text-center text-sm text-zinc-300">
                Don&apos;t have an account?{" "}
                <span className="font-semibold text-red-400 cursor-pointer"   onClick={()=>navigate("/register")}>Register</span>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Login;
