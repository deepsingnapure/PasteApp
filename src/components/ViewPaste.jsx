import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

const ViewPaste = () => {
  const { id } = useParams();
  const allPastes = useSelector((state) => state.paste.pastes);

  const paste = allPastes.find((p) => p._id === id);

  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");

  useEffect(() => {
    if (paste) {
      setTitle(paste.title || "");
      setValue(paste.content || "");
    }
  }, [paste]);

  if (!paste) {
    return <div className="mt-10 text-red-500">Paste not found</div>;
  }

  return (
    <div>
      <input
        className="p-2 rounded-xl w-full"
        value={title}
        disabled
      />

      <textarea
        className="p-4 mt-4 w-full rounded-xl"
        value={value}
        rows={20}
        disabled
      />
    </div>
  );
};

export default ViewPaste;
