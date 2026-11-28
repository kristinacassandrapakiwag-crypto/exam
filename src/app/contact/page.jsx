"use client";

import React from "react";
import { useRouter } from "next/navigation";

export default function Contact() {
  const router = useRouter();

  return (
    <div
      className="flex flex-1 justify-center items-center min-h-screen bg-cover bg-center bg-no-repeat p-6"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1589307004173-3c95204d00ee?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fnpm')`,
      }}
    >
      <div className="flex flex-col items-center text-center bg-white/85 text-pink-600 backdrop-blur-md p-10 rounded-3xl shadow-2xl border-4 border-pink-200 max-w-md w-full">
        

        <h1 className="text-3xl font-extrabold text-pink-600 tracking-tight">
          Contact 
        </h1>

        <p className="text-base font-semibold text-pink-600 mt-5">
           Gmail: example@gmail.com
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