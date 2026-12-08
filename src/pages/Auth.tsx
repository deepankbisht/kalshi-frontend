import { useAuthStore } from "@/store/useAuthStore";
import { useState } from "react"
import { Link, replace, useNavigate } from "react-router-dom";

type AuthProps = {
    mode:"signin"|"signup";
}

export function Auth({mode}:AuthProps){
    const isSignup = mode === "signup";
    const navigate = useNavigate();

    const login = useAuthStore((state)=>state.login);

    const [email,setEmail] = useState("");
    const [username,setUsername] = useState("");
    const [password,setPassword]=useState("");
    const [error,setError] = useState("");
    const [loading,setLoading] = useState(false);

    function handleSubmit(e:React.FormEvent<HTMLFormElement >){
        e.preventDefault();
        if(loading) return;
        setError("");
        setLoading(true);
        try {
          login({id:1,username});
          navigate("/",{replace:true})
        } catch (err) {
          setError(err instanceof Error ? err.message:"Something went wrong");
        } finally{
          setLoading(false);
        }
    }
    
    return <div className="min-h-screen flex items-center justify-center p-4">
    <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">{isSignup? "Create an account":"Sign in" }</h2>
      
      <form className="space-y-4" onSubmit={handleSubmit} >
        {isSignup && (
                <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input 
                      type="email" 
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e)=> setEmail(e.target.value)}
                    />
                </div>
        )}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
          <input 
            type="text" 
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
            placeholder="username"
            value={username}
            onChange={(e)=> setUsername(e.target.value)}
          />
        </div>
  
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
          <input 
            type="password" 
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
            placeholder="••••••••"
            value={password}
            onChange={(e)=> setPassword(e.target.value)}
          />
        </div>
  
        <div className="flex items-center justify-between">
          <label className="flex items-center">
            <input type="checkbox" className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"/>
            <span className="ml-2 text-sm text-gray-600">Remember me</span>
          </label>
          <Link to="#" className="text-sm text-indigo-600 hover:text-indigo-500">Forgot password?</Link>
        </div>
  
        <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-lg transition-colors">
          {(isSignup) ? "Sign Up" : "Sign In"}
        </button>
      </form>
  
      {(isSignup)? <div className="mt-6 text-center text-sm text-gray-600">
        Already have a account?
        <Link to="/signin" className="text-indigo-600 hover:text-indigo-500 font-medium">Sign In</Link>
      </div> : 
      <div className="mt-6 text-center text-sm text-gray-600">
        Don't have an account? 
        <Link to="/signup" className="text-indigo-600 hover:text-indigo-500 font-medium">Sign up</Link>
      </div>  }
    </div>
  </div>
}