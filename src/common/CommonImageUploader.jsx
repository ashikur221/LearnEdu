import React, { useRef, useState } from "react";

const CommonImageUploader = ({ name, setValue }) => {
  const fileInputRef = useRef(null);
  const [images, setImages] = useState([]);

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    const newImages = files.map((file) => ({
      file,
      url: URL.createObjectURL(file),
    }));

    const updatedImages = [...images, ...newImages];
    setImages(updatedImages);

    const allFiles = updatedImages.map((img) => img.file);
    setValue(name, allFiles);
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full">
      {/* Image grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2  lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {images.map((img, index) => (
          <div
            key={index}
            className="w-full min-h-[310px] rounded-xl overflow-hidden border border-gray-300 shadow-sm"
          >
            <img
              src={img.url}
              alt={`upload-${index}`}
              className="w-full h-full object-cover hover:scale-105 transition duration-300 ease-in-out"
            />
          </div>
        ))}

        {/* Upload trigger card */}
        <div
          onClick={triggerUpload}
          className="cursor-pointer flex flex-col justify-center items-center w-full min-h-[310px] border-2 border-dashed border-gray-400 rounded-xl transition hover:border-blue-500"
        >
          <span className="text-gray-600 text-xl">+ Upload</span>
        </div>
      </div>

      {/* Hidden file input (multiple allowed) */}
      <input
        type="file"
        accept="image/*"
        multiple
        ref={fileInputRef}
        onChange={handleImageUpload}
        className="hidden"
      />
    </div>
  );
};

export default CommonImageUploader;
