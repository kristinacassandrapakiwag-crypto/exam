import Link from "next/link";

export default function Home() {
  return (
    <div
      className="flex flex-col justify-center items-center bg-cover bg-center bg-no-repeat text-pink-600 p-6 min-h-screen"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1589307004173-3c95204d00ee?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D')`,
      }}
    >
      <div className="flex flex-col items-center text-center bg-white/85 backdrop-blur-md p-10 rounded-3xl shadow-2xl border-4 border-pink-200 max-w-md w-full">
        <h1 className="text-3xl font-extrabold text-pink-600 tracking-tight">
          Hello! My Name is{" "}
          <span className="text-pink-500 decoration-pink-300 underline-offset-4">
            KC Pakiwag
          </span>{" "}
          
        </h1>

        <MyMotto />

        <p className="mt-4 text-sm text-pink-500 font-medium">
           This is My First NextJS Project 
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-7 w-full">
          <Link
            href="/contact"
            className="bg-pink-400 text-white font-semibold px-6 py-2.5 rounded-full shadow-md shadow-pink-200"
          >
             Contact
          </Link>

          <Link
            href="/about"
            className="bg-pink-100 text-pink-600 border-2 border-pink-300 font-semibold px-6 py-2.5 rounded-full shadow-sm"
          >
             About Me
          </Link>
        </div>
      </div>
    </div>
  );
}

function MyMotto() {
  return (
    <h2 className="mt-4 text-lg font-semibold italic text-pink-600">
      “Dream Big and Work Hard!” 
    </h2>
  );
}