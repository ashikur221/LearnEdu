import { useForm, useFieldArray } from "react-hook-form";
import { useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import { Plus, Trash2, Upload, FileText, Video } from "lucide-react";

const AddCourseModule = () => {
    const { id: courseId } = useParams();
    const axiosSecure = useAxiosSecure();

    const { register, handleSubmit, control } = useForm({
        defaultValues: {
            chapter_title: "",
            modules: [
                {
                    name: "",
                    description: "",
                    video: null,
                    pdf: null,
                },
            ],
        },
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: "modules",
    });

    const onSubmit = async (data) => {
        const formData = new FormData();

        formData.append("course_id", courseId);
        formData.append("chapter_title", data.chapter_title);

        data.modules.forEach((module, index) => {
            formData.append(`modules[${index}][name]`, module.name);
            formData.append(`modules[${index}][description]`, module.description);

            if (module.video?.[0]) {
                formData.append(`modules[${index}][video]`, module.video[0]);
            }

            if (module.pdf?.[0]) {
                formData.append(`modules[${index}][pdf]`, module.pdf[0]);
            }
        });

        try {
            const res = await axiosSecure.post(
                `/instructor-course-modules-add`,
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            console.log("Success:", res.data);
            alert("Modules uploaded successfully!");
        } catch (err) {
            console.error("Error uploading modules", err);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
            <div className=" mx-auto">
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                    {/* Header */}
                    <div className="bg-theme-secondary px-8 py-6">
                        <h1 className="text-3xl font-bold text-white">Add Course Modules</h1>
                        <p className="text-indigo-100 mt-2">Create and organize your course content</p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-8">
                        {/* Chapter Title Section */}
                        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-indigo-100">
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Chapter Title
                            </label>
                            <input
                                type="text"
                                {...register("chapter_title", { required: true })}
                                className="w-full border-2 border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 rounded-lg px-4 py-3 transition-all outline-none text-gray-700 placeholder-gray-400"
                                placeholder="e.g., Introduction to React Hooks"
                            />
                        </div>

                        {/* Dynamic Modules */}
                        <div className="space-y-6">
                            <div className="flex items-center justify-between">
                                <h2 className="text-xl font-bold text-gray-800">Course Modules</h2>
                                <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                                    {fields.length} {fields.length === 1 ? 'Module' : 'Modules'}
                                </span>
                            </div>

                            {fields.map((field, index) => (
                                <div
                                    key={field.id}
                                    className="bg-white rounded-xl border-2 border-gray-200 hover:border-indigo-300 transition-all shadow-sm hover:shadow-md overflow-hidden"
                                >
                                    {/* Module Header */}
                                    <div className="bg-gradient-to-r from-gray-50 to-slate-50 px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                                        <h3 className="font-bold text-gray-800 text-lg flex items-center gap-2">
                                            <span className="bg-indigo-600 text-white w-8 h-8 rounded-lg flex items-center justify-center text-sm">
                                                {index + 1}
                                            </span>
                                            Module {index + 1}
                                        </h3>

                                        {fields.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => remove(index)}
                                                className="flex items-center gap-2 text-red-600 hover:text-red-700 hover:bg-red-50 px-4 py-2 rounded-lg transition-all font-medium"
                                            >
                                                <Trash2 size={16} />
                                                Delete
                                            </button>
                                        )}
                                    </div>

                                    <div className="p-6 space-y-5">
                                        {/* Module Name */}
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Module Name <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                {...register(`modules.${index}.name`, { required: true })}
                                                className="w-full border-2 border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 rounded-lg px-4 py-3 transition-all outline-none"
                                                placeholder="Enter module name"
                                            />
                                        </div>

                                        {/* Description */}
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Description <span className="text-red-500">*</span>
                                            </label>
                                            <textarea
                                                {...register(`modules.${index}.description`, { required: true })}
                                                rows="4"
                                                className="w-full border-2 border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 rounded-lg px-4 py-3 transition-all outline-none resize-none"
                                                placeholder="Describe what students will learn in this module"
                                            />
                                        </div>

                                        {/* File Uploads Grid */}
                                        <div className="grid md:grid-cols-2 gap-5">
                                            {/* Video Upload */}
                                            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-4 border-2 border-dashed border-purple-200 hover:border-purple-400 transition-all">
                                                <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                                                    <Video size={18} className="text-purple-600" />
                                                    Video File
                                                </label>
                                                <input
                                                    type="file"
                                                    accept="video/mp4,video/*"
                                                    {...register(`modules.${index}.video`)}
                                                    className="w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-purple-600 file:text-white file:font-medium hover:file:bg-purple-700 file:cursor-pointer cursor-pointer"
                                                />
                                            </div>

                                            {/* PDF Upload */}
                                            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg p-4 border-2 border-dashed border-emerald-200 hover:border-emerald-400 transition-all">
                                                <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                                                    <FileText size={18} className="text-emerald-600" />
                                                    PDF File
                                                </label>
                                                <input
                                                    type="file"
                                                    accept="application/pdf"
                                                    {...register(`modules.${index}.pdf`)}
                                                    className="w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-emerald-600 file:text-white file:font-medium hover:file:bg-emerald-700 file:cursor-pointer cursor-pointer"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            {/* Add New Module Button */}
                            <button
                                type="button"
                                onClick={() =>
                                    append({ name: "", description: "", video: null, pdf: null })
                                }
                                className="w-full border-2 border-dashed border-indigo-300 hover:border-indigo-500 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-semibold px-6 py-4 rounded-xl transition-all flex items-center justify-center gap-2 group"
                            >
                                <Plus size={20} className="group-hover:scale-110 transition-transform" />
                                Add Another Module
                            </button>
                        </div>

                        {/* Submit Button */}
                        <div className="pt-6 border-t border-gray-200">
                            <button
                                type="submit"
                                className="w-full bg-theme-secondary text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
                            >
                                <Upload size={20} />
                                Save All Modules
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddCourseModule;