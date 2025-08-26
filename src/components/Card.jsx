import React from "react";
import { IoDocumentTextOutline, IoCloseOutline } from "react-icons/io5";
import { MdOutlineFileDownload } from "react-icons/md";
import { motion } from "motion/react";

const Card = ({ data, reference }) => {
  const colorMap = {
    white: "bg-white text-black hover:bg-black hover:text-white",
    black: "bg-black text-white hover:bg-white hover:text-black",
    blue: "bg-blue-500 text-white hover:bg-blue-700",
  };

  return (
    <motion.div
      drag
      whileDrag={{ scale: 1.1 }}
      dragConstraints={reference}
      className="flex-shrink-0 relative w-80 h-96 bg-zinc-800 rounded-3xl text-white overflow-hidden shadow-lg"
    >
      {/* Top content */}
      <div className="p-5">
        <IoDocumentTextOutline className="text-4xl mb-4" />
        <p className="font-semibold text-xl leading-tight">
          {data.description}
        </p>
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 bg-zinc-900 w-full px-6 py-4 rounded-b-3xl space-y-3">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-medium text-white">{data.filesize}</h1>
          <span>
            {data.ifClose ? (
              <IoCloseOutline className="text-2xl h-7 w-7 text-black bg-white rounded-sm hover:bg-black hover:text-white transition-all duration-300 cursor-pointer" />
            ) : (
              <MdOutlineFileDownload className="text-2xl h-7 w-7 text-black bg-white rounded-sm hover:bg-black hover:text-white transition-all duration-300 cursor-pointer" />
            )}
          </span>
        </div>

        {/* Dynamic button */}
        {data.tagDetails.isOpen && (
          <button
            className={`w-full font-semibold py-2 rounded-xl transition-all duration-300 cursor-pointer ${
              colorMap[data.tagDetails.tagColor] || "bg-gray-500 text-white"
            }`}
          >
            {data.tagDetails.tagTitle}
          </button>
        )}
      </div>
    </motion.div>
  );
};

export default Card;
