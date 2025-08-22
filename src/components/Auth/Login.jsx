import React, { useState } from 'react'

const Login = ({handleLogin}) => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const submitHandler=(e)=>{
      e.preventDefault();
      handleLogin(email,password)
      // console.log("hi snehal")
      setEmail("")
      setPassword("")
    }


  return (
    <div className="flex items-center justify-center h-screen w-screen bg-green-300">
      <div className="border-2 border-green-900 p-20 bg-green-500">
        <form 
        onSubmit={(e)=>{
            submitHandler(e);
        }}
         className="flex flex-col items-center justify-center space-y-6">
          <input
          value={email}
          onChange={(e)=>{
              setEmail(e.target.value);
          }}
            
            className="text-white outline-none text-xl bg-transparent border-2 border-blue-700 rounded-full px-5 py-3 placeholder:text-gray-500"
            type="email"
            placeholder="Enter Your Email"
            required
          />
          <input
          value={password}
          onChange={(e)=>{
              setPassword(e.target.value);
          }}
            
            className="text-black outline-none text-xl bg-transparent border-2 border-blue-700 rounded-full px-5 py-3 placeholder:text-gray-500"
            type="password"
            placeholder="Enter Your Password"
            required
          />
          <button
            type="submit"
            className="bg-blue-900 text-white px-8 py-4 rounded-full mt-3"
          >
            Log in
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login