import React from "react";

function Pagination({ nextPageFn, previosuPageFn, pageNumber }) {
  return (
    <div className="mt-10 flex justify-center">
      <div className="flex items-center gap-6 bg-[#020617] border border-gray-700 px-6 py-3 rounded-full shadow-md">
        

        <button
          onClick={previosuPageFn}
          className="text-gray-300 hover:text-blue-400 transition-colors text-lg"
        >
          <i className="fa-solid fa-arrow-left"></i>
        </button>

        <span className="text-white font-semibold text-lg">
          {pageNumber}
        </span>


        <button
          onClick={nextPageFn}
          className="text-gray-300 hover:text-blue-400 transition-colors text-lg"
        >
          <i className="fa-solid fa-arrow-right"></i>
        </button>
      </div>
    </div>
  );
}

export default Pagination;
