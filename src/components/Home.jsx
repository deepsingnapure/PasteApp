import { useState, useEffect } from "react";

import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToPastes, updateToPaste } from "../redux/pasteSlice";


const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");

  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");

  const dispatch = useDispatch();
  const allPastes = useSelector((state) => state.paste.pastes);

  useEffect(() => {
    console.log("Inside useEffect");
    if (pasteId) {
      const paste = allPastes.find((p) => p._id === pasteId);
        setTitle(paste.title);
        setValue(paste.content);
        }
    }, [pasteId])
  

  function createPaste() {
  const paste = {
     _id: pasteId || Date.now().toString(36),
    title,
    content: value,
    createdAt: new Date().toISOString(),
  };

  if (pasteId) {
    dispatch(updateToPaste(paste));   // UPDATE
  } else {
    dispatch(addToPastes(paste));     // CREATE
  }

  setTitle("");
  setValue("");
  setSearchParams({});
}


  return (
    <div>
      <div className="flex flex-row gap-8">

        <input
          className="p-2 rounded-2xl mt-5 w-70 pl-4 h-15"
          type="text"
          placeholder="enter title here"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button
          onClick={createPaste}
          className="p-2 rounded-2xl mt-8 text-white w-50 gap-4"
        >
          {pasteId ? "Update My Paste" : "Create My Paste"}
        </button>
      </div>

      <div className="mt-5">
        <textarea
          className="rounded-2xl mt-4 min-w-125 p-4"
          value={value}
          placeholder="enter your content here"
          onChange={(e) => setValue(e.target.value)}
          rows={20}
        />
      </div>
    </div>
  );
};

export default Home;
