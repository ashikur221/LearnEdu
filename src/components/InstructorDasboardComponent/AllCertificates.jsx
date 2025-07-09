import Title from "@/common/Title";
import React, { useRef, useState } from "react";

const AllCertificates = () => {
  const fileInputRef = useRef(null);
  const [images, setImages] = useState([]);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setImages((prev) => [...prev, url]);
      console.log("Uploaded image file:", file);
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="p-5">
      <Title
        level="title48"
        className="!font-bold text-theme-primary border-b pb-2"
      >
        All Earning
      </Title>

      {/* Grid containing all cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 place-items-center">
        {/* Uploaded Images First */}
        {images.map((img, index) => (
          <div
            key={index}
            className="w-[600px] h-[400px] rounded-xl overflow-hidden border border-[#7F7F7F66] shadow-md"
          >
            <img
              src={img}
              alt={`certificate-${index}`}
              className="w-full h-full object-cover hover:scale-105 transition duration-500 ease-in-out"
            />
          </div>
        ))}

        {/* Add Card Last */}
        <div
          onClick={triggerUpload}
          className="cursor-pointer flex flex-col justify-center items-center border border-[#7F7F7F66] rounded-xl w-[600px] h-[400px] transition"
        >
          <p className="text-theme-primary text-2xl lg:text-4xl font-medium w-[120px] h-[120px] flex items-center justify-center border rounded-full shadow-lg">
            Add
          </p>
        </div>
      </div>

      {/* Hidden File Input */}
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={handleImageUpload}
        className="hidden"
      />
    </div>
  );
};

export default AllCertificates;
