"use client";

import React from "react";
import { useRouter } from "next/navigation";

export default function About() {
  const router = useRouter();

  return (
    <div
      className="flex flex-1 flex-col justify-center items-center min-h-screen bg-cover bg-center bg-no-repeat p-6"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1555231955-348aa2312e19?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D')`,
      }}
    >
      <div className="flex flex-col items-center text-center bg-white/85 text-pink-600 backdrop-blur-md p-10 rounded-3xl shadow-2xl border-4 border-pink-200 max-w-md w-full">
        

        <h1 className="text-3xl font-extrabold text-pink-600 tracking-tight  decoration-pink-300 underline-offset-4">
        🌸 About Me 🌸
        </h1>

        <div className="relative mt-6">
          <img
            className="w-56 h-56 object-cover rounded-full border-4 border-pink-300 shadow-lg"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRV6_2W8D97bz3VrWQCsZLRbRlZhbIrfPKJXqIAnZwm4Q&s=10"
            alt="Profile picture"
          />
  
        </div>

        <p className="text-sm font-semibold text-pink-600 break-all mt-6">
           Gmail: kristinacassandra.pakiwga@hcdc.edu.ph
        </p>

        <button
          onClick={() => router.back()}
          className="mt-7 bg-pink-400 text-white font-semibold px-6 py-2.5 rounded-full shadow-md shadow-pink-200"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}