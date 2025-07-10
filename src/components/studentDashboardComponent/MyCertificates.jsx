import { Download, Eye } from "@/assets/icon";
import Title from "@/common/Title";
import { ImageProvider } from "@/lib/ImageProvider";
import { X } from "lucide-react";
import React, { useState } from "react";
const certificateData = [
  {
    id: 1,
    title: "UI/UX Designer Certificate",
    date: "05/05/2025",
    image: ImageProvider.certificate,
  },
  {
    id: 2,
    title: "Frontend Developer Certificate",
    date: "06/06/2025",
    image: ImageProvider.certificate,
  },
  {
    id: 3,
    title: "Fullstack Developer Certificate",
    date: "07/07/2025",
    image: ImageProvider.certificate,
  },
  {
    id: 4,
    title: "React Specialist Certificate",
    date: "08/08/2025",
    image: ImageProvider.certificate,
  },
  {
    id: 5,
    title: "Backend Engineer Certificate",
    date: "09/09/2025",
    image: ImageProvider.certificate,
  },
  {
    id: 6,
    title: "DevOps Fundamentals Certificate",
    date: "10/10/2025",
    image: ImageProvider.certificate,
  },
  {
    id: 7,
    title: "JavaScript Mastery Certificate",
    date: "11/11/2025",
    image: ImageProvider.certificate,
  },
  {
    id: 8,
    title: "Project Management Certificate",
    date: "12/12/2025",
    image: ImageProvider.certificate,
  },
];

const MyCertificates = () => {
  const [selectedId, setSelectedId] = useState(certificateData[0].id);
  const [showModal, setShowModal] = useState(false);
  const [modalImage, setModalImage] = useState(null);
  const handleView = (imageUrl) => {
    setModalImage(imageUrl);
    setIsVisible(true);
    setTimeout(() => {
      setShowModal(true);
    }, 10);
  };

  const handleDownload = (imageUrl) => {
    const link = document.createElement("a");
    link.href = imageUrl;
    link.download = ImageProvider.certificate;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setShowModal(false);
  };

  const [isVisible, setIsVisible] = React.useState(false);

  React.useEffect(() => {
    if (showModal) {
      setIsVisible(true);
    } else {
      const timer = setTimeout(() => setIsVisible(false), 300);
      return () => clearTimeout(timer);
    }
  }, [showModal]);

  return (
    <div className="p-5">
      <Title level="title32" className="text-theme-primary !font-bold">
        My achievement (06)
      </Title>
      <div className="space-y-3 mt-6 max-w-4xl mb-6">
        {certificateData.map((item, index) => (
          <div
            key={item.id}
            onClick={() => setSelectedId(item.id)}
            className={`px-2 lg:px-6 py-4 rounded-xl flex justify-between items-center border transition-all duration-300
           hover:bg-theme-primary hover:text-white
              bg-[#FAFAFA] text-gray
            `}
          >
            <p>{index + 1 < 10 ? `0${index + 1}` : index + 1}</p>
            <p className="px-3 lg:px-0 text-sm md:text-base">{item.title}</p>
            <p className="pr-3 md:pr-0 text-sm md:text-base">{item.date}</p>
            <div className="flex gap-2 lg:gap-4 items-center text-sm md:text-base">
              <Eye
                className="cursor-pointer hover:scale-115 transition-all duration-300 w-4 md:w-6"
                onClick={(e) => {
                  e.stopPropagation();
                  handleView(item.image);
                }}
              />

              <Download
                className="cursor-pointer  hover:scale-115 transition-all duration-300 w-4 md:w-6"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDownload(item.image);
                }}
              />
            </div>
          </div>
        ))}
      </div>
      {/* modal */}
      {modalImage && isVisible && (
        <div
          className={`
          fixed inset-0 bg-black/60 z-[9999] flex items-center justify-center
          transition-all duration-300 ease-in-out
          ${
            showModal
              ? "scale-100 opacity-100"
              : "scale-95 opacity-0 pointer-events-none"
          }
        `}
          style={{ transformOrigin: "center" }}
        >
          <div className="relative bg-white px-7 pt-7 pb-3 lg:pb-7 rounded-md w-[90%] max-w-3xl text-center">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-1 right-2 text-black hover:scale-110 text-xl font-bold cursor-pointer"
            >
              <X size={22} />
            </button>

            {/* Certificate Image */}
            <img
              src={modalImage}
              alt="Certificate"
              className="w-full h-auto object-contain rounded"
            />

            {/* Download Button */}
            <button
              onClick={() => handleDownload(modalImage)}
              className=" mt-3 lg:mt-6 px-5 py-2 bg-theme-secondary text-white rounded-full cursor-pointer hover:scale-105 transition-all duration-300"
            >
              Download
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyCertificates;
