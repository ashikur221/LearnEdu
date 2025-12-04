import { Star, StarHalf, StarOff } from "lucide-react";
import { FaStar } from "react-icons/fa";
import { MdOutlineStarPurple500 } from "react-icons/md";
import icon1 from "@/assets/images/icon1.png";
import dayjs from "dayjs";
import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiLoader, FiTrash2 } from "react-icons/fi";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import { useAuth } from "@/hooks/useAuth";
import toast from "react-hot-toast";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const ReviewSection = ({ rattings, allData, refetch }) => {
  //   const reviewId = allData?.reviews;
  const BASE_URL = import.meta.env.VITE_IMG_URL;
  const axiosSecure = useAxiosSecure();
  const { token } = useAuth();

  // State for delete modal
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    reviewId: null,
    reviewAuthor: "",
    isLoading: false,
  });

  // Create refs for different sections
  const sectionRef = useRef(null);
  const starSummaryRef = useRef(null);
  const reviewItemsRef = useRef(null);

  useGSAP(() => {
    gsap.fromTo(
      starSummaryRef.current?.children,
      {
        opacity: 0,
        y: 30,
        scale: 0.9,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
      }
    );

    // Step 2: Animate the progress bar fills
    if (starSummaryRef.current) {
      const progressBars = starSummaryRef.current.querySelectorAll(".bg-black");
      gsap.fromTo(
        progressBars,
        {
          width: "0%",
        },
        {
          width: (i, target) => {
            // Get the width from the style attribute
            const parent = target.parentElement;
            const percentageSpan = parent.nextElementSibling;
            return percentageSpan?.textContent || "0%";
          },
          duration: 1.2,
          stagger: 0.15,
          ease: "power2.out",
          delay: 0.3,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }

    // Step 3: Animate review items with stagger
    gsap.fromTo(
      reviewItemsRef.current?.children,
      {
        opacity: 0,
        y: 50,
        scale: 0.95,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
        delay: 0.6,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <MdOutlineStarPurple500
        key={i}
        className={`text-2xl ${
          i < rating ? "text-yellow-400 fill-yellow-400 " : "text-gray-300"
        }`}
      />
    ));
  };

  // Open delete confirmation modal
  const handleOpenDeleteModal = (reviewId, authorName) => {
    setDeleteModal({
      isOpen: true,
      reviewId,
      reviewAuthor: authorName,
      isLoading: false,
    });
  };

  // Close delete modal
  const handleCloseDeleteModal = () => {
    setDeleteModal({
      isOpen: false,
      reviewId: null,
      reviewAuthor: "",
      isLoading: false,
    });
  };

  // Handle delete review
  const handleDeleteReview = async () => {
    if (!deleteModal.reviewId) return;

    setDeleteModal((prev) => ({ ...prev, isLoading: true }));

    try {
      await axiosSecure.delete(`/delete-review/${deleteModal.reviewId}`, {
        headers: {
          authorization: `Bearer ${token}`,
        },
      });

      toast.success("Review deleted successfully!");

      // Refetch data to update the UI
      if (refetch) {
        refetch();
      }

      handleCloseDeleteModal();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to delete review!");
      console.error("Delete review error:", error);
    } finally {
      setDeleteModal((prev) => ({ ...prev, isLoading: false }));
    }
  };

  return (
    <>
      <div ref={sectionRef} className="px-4 py-6">
        {/* Star Summary */}
        <div ref={starSummaryRef} className="space-y-2 lg:w-3/4">
          {rattings ? (
            Object.entries(rattings).map(([starKey, item]) => (
              <div key={starKey} className="flex items-center gap-2">
                <div className="flex">{renderStars(parseInt(starKey))}</div>
                <div className="w-full bg-gray-200 h-2 rounded overflow-hidden">
                  <div
                    className="bg-black h-full"
                    style={{ width: item.percentage }}
                  ></div>
                </div>
                <span className="text-sm text-gray-500">{item.percentage}</span>
              </div>
            ))
          ) : (
            <p className="text-sm text-gray-400">No ratings available</p>
          )}
        </div>

        {/* Total Review Section */}
        <div className="lg:w-3/4 mt-10">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-2xl text-theme-primary font-semibold font-merriweather mt-6">
              Total Review ({allData?.reviews?.length || 0})
            </h3>
          </div>
          <div ref={reviewItemsRef} className="space-y-4">
            {allData?.reviews && allData.reviews.length > 0 ? (
              allData.reviews.map((review, idx) => (
                <div
                  key={idx}
                  className="border rounded-md p-4 flex flex-col xmd:flex-row gap-3 items-start w-full relative"
                >
                  {/* Delete button for each review */}

                  <Dialog>
                    <DialogTrigger>
                      <button
                        onClick={() =>
                          handleOpenDeleteModal(review.id, review.user?.name)
                        }
                        className="absolute top-4 right-4 p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors duration-300"
                        title="Delete this review"
                      >
                        <FiTrash2 className="text-lg" />
                      </button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <div className="">
                          <div className="w-full flex justify-between">
                            <div>
                              <h2 className="text-[1.7rem] dark:text-[#abc2d3] font-[500] text-[#202020]">
                                Are you sure you want to delete the review
                              </h2>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 md:gap-3 w-full justify-end mt-6">
                            <button
                              className="px-4 py-2 cursor-pointer dark:hover:bg-slate-900/50 hover:bg-gray-100 border dark:border-slate-700 dark:text-[#abc2d3] border-[#a8a8a8] rounded-lg text-[#585858] disabled:opacity-50"
                              onClick={handleCloseDeleteModal}
                              disabled={deleteModal.isLoading}
                            >
                              Cancel
                            </button>
                            <button
                              className="px-4 py-2 bg-red-500 rounded-lg text-white flex items-center gap-2 disabled:opacity-50"
                              onClick={handleDeleteReview}
                              disabled={deleteModal.isLoading}
                            >
                              {deleteModal.isLoading ? (
                                <>
                                  <FiLoader className="animate-spin" />
                                  Deleting...
                                </>
                              ) : (
                                "Delete"
                              )}
                            </button>
                          </div>
                        </div>
                      </DialogHeader>
                    </DialogContent>
                  </Dialog>

                  <img
                    src={
                      review?.user?.avatar
                        ? BASE_URL + review?.user?.avatar
                        : icon1
                    }
                    alt="avatar"
                    className="rounded-full object-cover w-12 h-12"
                  />
                  <div className="w-full">
                    <h4 className="font-semibold">
                      {review?.user?.name || "Anonymous User"}
                    </h4>
                    <div className="flex items-center gap-4">
                      <div className="flex">
                        {renderStars(review?.rating || 0)}
                      </div>
                      <p className="text-sm text-gray-500">
                        {review?.created_at
                          ? dayjs(review.created_at).format("DD MMM YYYY")
                          : "Unknown date"}
                      </p>
                    </div>
                    <p className="mt-2 text-sm sm:text-base text-gray-500">
                      {review?.comment || "No review comment provided."}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="border rounded-md p-4 flex flex-col xmd:flex-row gap-3 items-start w-full">
                <img
                  src={icon1}
                  alt="avatar"
                  className="rounded-full object-cover w-12 h-12"
                />
                <div className="w-full">
                  <h4 className="font-semibold">No Reviews Yet</h4>
                  <div className="flex items-center gap-4">
                    <div className="flex">{renderStars(0)}</div>
                    <p className="text-sm text-gray-500">No date</p>
                  </div>
                  <p className="mt-2 text-sm sm:text-base text-gray-500">
                    Be the first to review this course!
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {/* {deleteModal.isOpen && (
        <div className="fixed inset-0 z-[200000000] dark:bg-black/40 bg-[#0000002a] flex items-center justify-center p-4">
          <div className="w-[90%] md:w-[30%] dark:bg-slate-800 bg-secondary rounded-lg p-4">
            <div className="w-full flex justify-between">
              <div>
                <h2 className="text-[1.7rem] dark:text-[#abc2d3] font-[500] text-[#202020]">
                  Delete Review
                </h2>
                <p className="text-[1rem] dark:text-[#abc2d3]/80 text-[#525252]">
                  Are you sure you want to delete the review by{" "}
                  <span className="font-semibold">
                    {deleteModal.reviewAuthor}
                  </span>
                  ? This action cannot be undone.
                </p>
              </div>

              <RxCross1
                className="p-2 text-[2.5rem] dark:text-[#abc2d3]/80 dark:hover:bg-slate-900/70 hover:bg-[#e7e7e7] rounded-full transition-all duration-300 cursor-pointer"
                onClick={handleCloseDeleteModal}
                disabled={deleteModal.isLoading}
              />
            </div>

            <div className="flex items-center gap-2 md:gap-3 w-full justify-end mt-6">
              <button
                className="px-4 py-2 dark:hover:bg-slate-900/50 hover:bg-gray-100 border dark:border-slate-700 dark:text-[#abc2d3] border-[#a8a8a8] rounded-lg text-[#585858] disabled:opacity-50"
                onClick={handleCloseDeleteModal}
                disabled={deleteModal.isLoading}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-red-500 rounded-lg text-white flex items-center gap-2 disabled:opacity-50"
                onClick={handleDeleteReview}
                disabled={deleteModal.isLoading}
              >
                {deleteModal.isLoading ? (
                  <>
                    <FiLoader className="animate-spin" />
                    Deleting...
                  </>
                ) : (
                  "Delete"
                )}
              </button>
            </div>
          </div>
        </div>
      )} */}
    </>
  );
};

export default ReviewSection;
