import React, { useRef, useState } from "react";

const CommonImageUploader = ({ name, setValue }) => {
  const fileInputRef = useRef(null);
  const [mediaFiles, setMediaFiles] = useState([]);

  const handleMediaUpload = (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    const newMedia = files.map((file) => ({
      file,
      url: URL.createObjectURL(file),
      type: file.type.startsWith("video") ? "video" : "image",
    }));

    const updatedMedia = [...mediaFiles, ...newMedia];
    setMediaFiles(updatedMedia);

    const allFiles = updatedMedia.map((media) => media.file);
    setValue(name, allFiles);
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {mediaFiles.map((media, index) => (
          <div
            key={index}
            className="w-full min-h-[310px] rounded-xl overflow-hidden border border-gray-300 shadow-sm"
          >
            {media.type === "image" ? (
              <img
                src={media.url}
                alt={`media-${index}`}
                className="w-full h-full object-cover hover:scale-105 transition duration-300 ease-in-out"
              />
            ) : (
              <video
                src={media.url}
                controls
                className="w-full h-full object-cover"
              />
            )}
          </div>
        ))}

        {/* Upload Trigger Card */}
        <div
          onClick={triggerUpload}
          className="cursor-pointer flex flex-col justify-center items-center w-full min-h-[310px] border-2 border-dashed border-gray-400 rounded-xl transition hover:border-blue-500"
        >
          <span className="text-gray-600 text-xl">+ Upload</span>
        </div>
      </div>

      {/* Hidden File Input */}
      <input
        type="file"
        accept="image/*,video/*"
        multiple
        ref={fileInputRef}
        onChange={handleMediaUpload}
        className="hidden"
      />
    </div>
  );
};

export default CommonImageUploader;
