import React from "react";

const Background = () => {
  return (
    <div className="fixed z-[2] w-full h-screen">
      <div className="font-founders absolute top-[10%] text-[2vw] flex justify-center text-zinc-200 w-full py-8 font-bold">
        Documents
      </div>
      <h1 className="font-founders absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[10vw] leading-none text-white">
        MyDOCS.
      </h1>
    </div>
  );
};

export default Background;