import React, { useState } from 'react'

const Login = ({ handleLogin }) => {



  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')


  const submitHandler = (e) => {
    e.preventDefault()
    handleLogin(email, password)
    setEmail("")
    setPassword("")
  }


  return (
    <div className='min-h-screen w-screen flex items-center justify-center bg-linear-to-r from-slate-950 via-slate-900 to-emerald-950 px-4'>

      <div className='w-full max-w-md'>

        {/* Card */}
        <div className='backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl rounded-2xl p-10'>

          {/* Header */}
          <div className='text-center mb-8'>
            <h1 className='text-3xl font-bold text-white tracking-tight'>
              Employee Portal
            </h1>
            <p className='text-sm text-gray-400 mt-2'>
              Sign in to continue to your dashboard
            </p>
          </div>

          <form
            onSubmit={(e) => submitHandler(e)}
            className='flex flex-col gap-4'
          >

            {/* Email */}
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="off"
              name="email"
              type="email"
              placeholder='Email address'
              className='w-full bg-white/5 border border-white/10 text-white placeholder-gray-500 
            px-4 py-3 rounded-xl outline-none
            focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/30
            transition-all duration-200'
            />

            {/* Password */}
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="new-password"
              name="password"
              type="password"
              placeholder='Password'
              className='w-full bg-white/5 border border-white/10 text-white placeholder-gray-500 
            px-4 py-3 rounded-xl outline-none
            focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/30
            transition-all duration-200'
            />

            {/* Button */}
            <button
              className='mt-2 w-full py-3 rounded-xl font-semibold text-white
            bg-linear-to-r from-emerald-500 to-emerald-600
            hover:from-emerald-400 hover:to-emerald-500
            shadow-lg shadow-emerald-500/20
            transition-all duration-200 active:scale-[0.98]'
            >
              Log in
            </button>

          </form>
        </div>
      </div>
    </div>
  )
}

export default Login