import React, { useState } from "react";
import { AiOutlinePlus } from "react-icons/ai";
import { MdDelete } from "react-icons/md";
import { CirclePlus, Pencil, Plus } from "lucide-react";
import CommonButton from "@/common/CommonButton";
import Title from "@/common/Title";
import { Quiz } from "@/assets/icon";
import { Link } from "react-router-dom";

const InstitutionAddCourse1 = () => {
  const [video, setVideo] = useState("");
  const [chapters, setChapters] = useState([]);
  const [currentModules, setCurrentModules] = useState([]);
  const [currentQuizzes, setCurrentQuizzes] = useState([]);
  const [chapterTitle, setChapterTitle] = useState("");
  const [moduleName, setModuleName] = useState("");
  const [moduleDescription, setModuleDescription] = useState("");
  const [quizData, setQuizData] = useState({
    question: "",
    option1: "",
    option2: "",
    option3: "",
    option4: "",
  });
  const [pdfFile, setPdfFile] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (file && file.type === "application/pdf") {
      setPdfFile(file);
    } else {
      alert("Please upload a valid PDF file!");
    }
  };

  const handleVideoUpload = () => {
    document.getElementById("video_input").click();
  };

  const handleVideoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const videoURL = URL.createObjectURL(file);
      setVideo(videoURL);
    }
  };

  const handleAddQuiz = () => {
    if (!quizData.question) return;

    const quiz = {
      id: Date.now(),
      question: quizData.question,
      option1: quizData.option1,
      option2: quizData.option2,
      option3: quizData.option3,
      option4: quizData.option4,
    };

    setCurrentQuizzes([...currentQuizzes, quiz]);

    // Reset quiz form
    setQuizData({
      question: "",
      option1: "",
      option2: "",
      option3: "",
      option4: "",
    });
  };

  const handleAddModule = () => {
    if (!moduleName || !video) return;

    const module = {
      id: Date.now(),
      name: moduleName,
      video: video,
      quizzes: [...currentQuizzes],
    };

    setCurrentModules([...currentModules, module]);

    // Reset module form and quizzes
    setVideo("");
    setModuleName("");
    setCurrentQuizzes([]);
    setQuizData({
      question: "",
      option1: "",
      option2: "",
      option3: "",
      option4: "",
    });
  };

  const handleAddChapter = () => {
    if (!chapterTitle || currentModules.length === 0) return;

    const chapter = {
      id: Date.now(),
      title: chapterTitle,
      modules: [...currentModules],
    };

    setChapters([...chapters, chapter]);

    // Reset everything
    setChapterTitle("");
    setVideo("");
    setModuleName("");
    setCurrentModules([]);
    setCurrentQuizzes([]);
    setQuizData({
      question: "",
      option1: "",
      option2: "",
      option3: "",
      option4: "",
    });
  };

  const removeQuiz = (quizId) => {
    setCurrentQuizzes(currentQuizzes.filter((quiz) => quiz.id !== quizId));
  };

  const removeModule = (moduleId) => {
    setCurrentModules(
      currentModules.filter((module) => module.id !== moduleId)
    );
  };

  const removeChapter = (chapterId) => {
    setChapters(chapters.filter((chapter) => chapter.id !== chapterId));
  };

  return (
    <div className="p-5">
      <Title
        level="title32"
        className="!font-bold text-theme-primary border-b pb-2"
      >
        Add Chapter
      </Title>

      {/* Chapter Title Input */}
      <div>
        <label className="block text-theme-primary font-semibold mt-4 mb-2">
          Chapter Title
        </label>
        <input
          type="text"
          value={chapterTitle}
          onChange={(e) => setChapterTitle(e.target.value)}
          placeholder="Enter your chapter name..."
          className="w-full border rounded-xl py-3 px-4"
        />
      </div>

      {/* Display Current Modules */}
      {currentModules.map((module) => (
        <div
          key={module.id}
          className="my-4 px-4 py-2 border rounded-lg bg-blue-50"
        >
          <div className="flex justify-between items-center mb-2">
            <div className="flex items-center gap-2 lg:gap-4">
              <video
                src={module.video}
                controls
                className="w-32 lg:w-40 h-24 object-cover rounded mb-2"
              />
              <div>
                <h4 className="font-semibold text-theme-primary text-sm md:text-base">
                  {module.name}
                </h4>
                <p className="font-semibold text-theme-primary flex items-center gap-2 mt-2 text-sm md:text-base">
                  <Quiz /> 2 Quizs
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Pencil size={20} />
              <MdDelete
                size={20}
                className="hover:text-red-600 cursor-pointer"
                onClick={() => removeModule(module.id)}
              />
            </div>
          </div>
        </div>
      ))}

      <div className="space-y-4">
        <h2 className="font-bold text-theme-primary border-b py-4 text-xl">
          Add Module
        </h2>

        {/* Module Name */}
        <div>
          <label className="block text-theme-primary font-semibold mb-2">
            Module Name
          </label>
          <input
            type="text"
            value={moduleName}
            onChange={(e) => setModuleName(e.target.value)}
            placeholder="Enter your module name..."
            className="w-full border rounded-xl py-3 px-4"
          />
        </div>
        {/* Module Description */}
        <div>
          <label className="block text-theme-primary font-semibold mb-2">
            Module Description
          </label>
          <textarea
            type="text"
            rows="3"
            value={moduleDescription}
            onChange={(e) => setModuleDescription(e.target.value)}
            placeholder="Enter your module description..."
            className="w-full border rounded-xl px-4 py-2"
          />
        </div>
        {/* Upload PDF */}
        <div className="mt-4">
          <label className="block text-theme-primary font-semibold mb-2">
            Upload PDF
          </label>
          <input
            type="file"
            accept="application/pdf"
            onChange={handleFileChange}
            className="hidden"
            id="pdf-upload"
          />

          {/* Button */}
          <label
            htmlFor="pdf-upload"
            className="flex items-center gap-2 text-theme-primary px-4 py-2 rounded-xl cursor-pointer hover:bg-theme-dark transition border border-gray-300"
          >
            <Plus size={18} />
            {pdfFile ? pdfFile.name : "Upload PDF"}
          </label>
        </div>

        {/* Upload Video */}
        <div>
          <label className="block text-theme-primary font-semibold my-4">
            Upload Video
          </label>
          <input
            type="file"
            accept="video/*"
            id="video_input"
            className="hidden"
            onChange={handleVideoChange}
          />

          {video === "" ? (
            <div
              onClick={handleVideoUpload}
              className="w-full flex flex-col items-center justify-center bg-white border-2 border-dashed border-theme-secondary rounded-xl py-10 cursor-pointer hover:bg-green-50 transition"
            >
              <AiOutlinePlus className="text-[2rem] text-theme-primary" />
              <p className="mt-2 text-theme-primary font-medium">
                Upload your video
              </p>
            </div>
          ) : (
            <div className="relative w-full h-[250px]">
              <video
                src={video}
                controls
                className="w-full h-full object-cover rounded"
              />
              <MdDelete
                className="text-[2rem] text-white bg-[#bf0b0bad] p-1 absolute top-0 right-0 cursor-pointer rounded-lg"
                onClick={() => setVideo("")}
              />
            </div>
          )}
        </div>
      </div>

      {/* Display Current Quizzes */}
      {currentQuizzes.map((quiz) => (
        <div key={quiz.id} className="my-3 p-3 border rounded-lg bg-yellow-50">
          <div className="flex justify-between items-center">
            <div>
              <p className="font-semibold text-theme-primary">
                Q: {quiz.question}
              </p>
            </div>
            <div className="flex gap-2">
              <Pencil size={20} />
              <MdDelete
                size={20}
                className="hover:text-red-600 cursor-pointer"
                onClick={() => removeQuiz(quiz.id)}
              />
            </div>
          </div>
        </div>
      ))}

      <div className="space-y-4">
        <h2 className="font-bold text-theme-primary border-b py-3 text-lg">
          Add Quiz
        </h2>
        {/* Question Name */}
        <div>
          <label className="block text-theme-primary font-medium mb-2">
            Question Name
          </label>
          <input
            type="text"
            value={quizData.question}
            onChange={(e) =>
              setQuizData({ ...quizData, question: e.target.value })
            }
            placeholder="Enter your question name..."
            className="w-full border rounded-xl py-3 px-4"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-theme-primary font-medium mb-2">
              Option1
            </label>
            <input
              type="text"
              value={quizData.option1}
              onChange={(e) =>
                setQuizData({ ...quizData, option1: e.target.value })
              }
              placeholder="Enter your option1"
              className="w-full border border-gray-300 rounded-xl py-3 px-4 text-gray-700"
            />
          </div>
          <div>
            <label className="block text-theme-primary font-medium mb-2">
              Option2
            </label>
            <input
              type="text"
              value={quizData.option2}
              onChange={(e) =>
                setQuizData({ ...quizData, option2: e.target.value })
              }
              placeholder="Enter your option2"
              className="w-full border border-gray-300 rounded-xl py-3 px-4 text-gray-700"
            />
          </div>
          <div>
            <label className="block text-theme-primary font-medium mb-2">
              Option3
            </label>
            <input
              type="text"
              value={quizData.option3}
              onChange={(e) =>
                setQuizData({ ...quizData, option3: e.target.value })
              }
              placeholder="Enter your option3"
              className="w-full border border-gray-300 rounded-xl py-3 px-4 text-gray-700"
            />
          </div>
          <div>
            <label className="block text-theme-primary font-medium mb-2">
              Option4
            </label>
            <input
              type="text"
              value={quizData.option4}
              onChange={(e) =>
                setQuizData({ ...quizData, option4: e.target.value })
              }
              placeholder="Enter your option4"
              className="w-full border border-gray-300 rounded-xl py-3 px-4 text-gray-700"
            />
          </div>
        </div>
        <div className="flex justify-end my-4">
          <CommonButton
            onClick={handleAddQuiz}
            className="flex items-center gap-2"
          >
            <CirclePlus />
            Add Quiz
          </CommonButton>
        </div>
      </div>

      <div className="border-b-2 pb-4">
        <CommonButton
          onClick={handleAddModule}
          className="flex items-center gap-2"
        >
          <CirclePlus />
          Add Module
        </CommonButton>
      </div>

      <CommonButton
        onClick={handleAddChapter}
        className="w-full my-6 flex items-center justify-center gap-2 !text-center"
      >
        <CirclePlus />
        Add Chapter
      </CommonButton>
      <h2 className="font-bold text-theme-primary border-b py-3 text-lg">
        All Chapters
      </h2>
      {/* Display Added Chapters */}
      {chapters.map((chapter) => (
        <div
          key={chapter.id}
          className="my-4 lg:my-6 p-4 border rounded-lg bg-gray-50"
        >
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-bold text-">{chapter.title}</h3>
            <MdDelete
              size={22}
              className="hover:text-red-600 cursor-pointer"
              onClick={() => removeChapter(chapter.id)}
            />
          </div>
          {chapter.modules.map((module) => (
            <div key={module.id} className="mb-3 p-3 border rounded bg-white">
              <div className="flex flex-col lg:flex-row justify-between md:items-center">
                <div className="flex gap-2 items-center">
                  <video
                    src={module.video}
                    controls
                    className="w-32 h-20 object-cover rounded mb-2"
                  />
                  <h4 className="font-semibold text-theme-primary mb-2">
                    {module.name}
                  </h4>
                </div>
                <Link to="/institution-dashboard/add-course/module-details">
                  <button className="px-4 py-2 text-sm mb-2 rounded-full bg-theme-primary hover:bg-theme-secondary transform transition-all duration-300 ease-in-out text-white cursor-pointer">
                    View Details
                  </button>
                </Link>
              </div>

              {module.quizzes.map((quiz) => (
                <div
                  key={quiz.id}
                  className=" p-2 bg-gray-100 rounded text-sm mb-1"
                >
                  <strong>Q:</strong> {quiz.question}
                </div>
              ))}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default InstitutionAddCourse1;
