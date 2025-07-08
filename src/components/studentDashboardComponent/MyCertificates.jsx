import { Download, Eye } from "@/assets/icon";
import Title from "@/common/Title";
import React, { useState } from "react";
const certificateData = [
  {
    id: 1,
    title: "UI/UX Designer Certificate",
    date: "05/05/2025",
  },
  {
    id: 2,
    title: "Frontend Developer Certificate",
    date: "06/06/2025",
  },
  {
    id: 3,
    title: "Fullstack Developer Certificate",
    date: "07/07/2025",
  },
  {
    id: 4,
    title: "React Specialist Certificate",
    date: "08/08/2025",
  },
  {
    id: 5,
    title: "Backend Engineer Certificate",
    date: "09/09/2025",
  },
  {
    id: 6,
    title: "DevOps Fundamentals Certificate",
    date: "10/10/2025",
  },
  {
    id: 7,
    title: "JavaScript Mastery Certificate",
    date: "11/11/2025",
  },
  {
    id: 8,
    title: "Project Management Certificate",
    date: "12/12/2025",
  },
];

const MyCertificates = () => {
  const [selectedId, setSelectedId] = useState(1);
  return (
    <div className="p-5">
      <Title level="title32" className="text-theme-primary !font-bold">
        My achievement (06)
      </Title>
      <div className="space-y-3 mt-6">
        {certificateData.map((item, index) => (
          <div
            key={item.id}
            onClick={() => setSelectedId(item.id)}
            className={`cursor-pointer px-6 py-4 rounded-xl flex justify-between items-center border transition-all duration-300
            ${
              selectedId === item.id
                ? "bg-theme-primary text-white"
                : "bg-[#FAFAFA] text-gray"
            }`}
          >
            <p>{index + 1 < 10 ? `0${index + 1}` : index + 1}</p>
            <p>{item.title}</p>
            <p>{item.date}</p>
            <div className="flex gap-4 items-center">
              <Eye stroke={selectedId === item.id ? "#fff" : "#7F7F7F"} />
              <Download stroke={selectedId === item.id ? "#fff" : "#7F7F7F"} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyCertificates;
