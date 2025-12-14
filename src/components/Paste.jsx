import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromPaste } from "../redux/pasteSlice";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";


const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const dispatch = useDispatch();

  const [searchTerm, setSearchTerm] = useState("");

  const filteredData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
  function handleDelete(pasteId) {
    dispatch(removeFromPaste(pasteId));
  }

  return (
    <div>
      <input
        className="p-2 rounded-2xl min-w-125 mt-5"
        type="search"
        placeholder="search here"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="flex flex-col gap-5 mt-6">
        {filteredData.length > 0 &&
          filteredData.map((paste) => (
            <div key={paste._id} className="border border-red-500 p-4 rounded-xl">
              <div className="font-bold">{paste.title}</div>
              <div className="mt-2">{paste.content}</div>

              <div className="flex flex-row gap-4 place-content-evenly mt-4">
                
                    <Link to={`/?pasteId=${paste._id}`}>
                        <button>Edit</button>
                    </Link>

                <button>
                <a href={`/pastes/${paste._id}`}>
                    View
                </a>    
                </button>
                <button
                    onClick={() => { 
                    navigator.clipboard.writeText(paste.title)
                    toast.success("Copied to clipboard")
                }}
                >Copy</button>

                <button
                    onClick={() => handleDelete(paste._id)}
                        className="text-red-600"
                >
                Delete
                </button>


                <button>Share</button>
              </div>

              <div className="text-sm text-gray-500 mt-2">
                {new Date(paste.createdAt).toLocaleString()}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Paste;
