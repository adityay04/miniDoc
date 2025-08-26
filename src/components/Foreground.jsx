// import React, { useState } from "react";
import { useRef } from "react";
import Card from "./Card";

const Foreground = () => {
  const ref = useRef(null);
  const data = [
    {
      description: "Lorem ipsum dolor sit, amet consectetur adipisicing.",
      filesize: "0.9mb",
      ifClose: false,
      tagDetails: { isOpen: true, tagTitle: "Download Now", tagColor: "white" },
    },
    {
      description: "Lorem ipsum dolor sit, amet consectetur adipisicing.",
      filesize: "0.9mb",
      ifClose: false,
      tagDetails: { isOpen: true, tagTitle: "Upload Now", tagColor: "blue" },
    },
    {
      description: "Lorem ipsum dolor sit, amet consectetur adipisicing.",
      filesize: "0.9mb",
      ifClose: false,
      tagDetails: { isOpen: true, tagTitle: "Download Now", tagColor: "white" },
    },
  ];
  return (
    <div ref={ref} className="fixed top-0 left-0 w-full h-full z-[3] flex gap-5 flex-wrap p-5">
      {data.map((item, index) => (
        <Card data={item} key={index} reference={ref} />
      ))}
    </div>
  );
};

export default Foreground;
