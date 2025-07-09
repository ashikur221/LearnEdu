import { ImageProvider } from "@/lib/ImageProvider";
import { CiLocationArrow1 } from "react-icons/ci";
import { HiOutlineDotsVertical } from "react-icons/hi";
import { Robot } from "@/assets/icon";

const Messages = () => {
  return (
    <div className="m-5 border rounded-lg p-5">
      {/* Header */}
      <div className="flex justify-between items-center border-b pb-3 mb-4">
        <div className="flex items-center gap-2">
          <img
            src="https://i.pravatar.cc/40?img=3"
            alt="user"
            className="w-10 h-10 rounded-full object-cover"
          />
          <h2 className="font-semibold text-[16px]">Kabir Nishat</h2>
        </div>
        <img src={ImageProvider.robo} alt="bot" className="w-12 h-12" />
      </div>

      {/* Messages */}
      <div className="space-y-6 min-h-[400px]">
        {/* User Message */}
        <div>
          <div className="flex items-center gap-2">
            <img
              src="https://i.pravatar.cc/40?img=3"
              alt="user"
              className="w-6 h-6 rounded-full object-cover"
            />
            <p className="text-theme-primary font-medium">
              Kabir Nishat{" "}
              <span className="text-gray text-xs ml-2">8:15 pm</span>
            </p>
          </div>
          <div className="flex items-center mt-2 ml-7 gap-2">
            <div className="bg-theme-primary text-white text-sm rounded-lg px-4 py-2 w-[30%]">
              Hey man how are you?
            </div>
            <div className="bg-[#F2F2F2] p-2 rounded-full cursor-pointer">
              <HiOutlineDotsVertical size={20} className="text-gray-400" />
            </div>
          </div>
        </div>

        {/* Bot Response */}
        <div className="text-right">
          <p className="text-xs text-gray mb-1 flex justify-end items-center gap-2">
            8:15 pm ·{" "}
            <span className="font-semibold text-base text-theme-primary">
              AI Chatbot
            </span>
            <div className="border p-2 rounded-full">
              <Robot />
            </div>
          </p>
          <div className="bg-theme-secondary text-white text-sm rounded-md px-4 py-2 inline-block mt-2 mr-6">
            i am fine and you
          </div>
        </div>

        {/* User Message 2 */}
        <div>
          <div className="flex items-center gap-2">
            <img
              src="https://i.pravatar.cc/40?img=3"
              alt="user"
              className="w-6 h-6 rounded-full object-cover"
            />
            <p className="text-theme-primary font-medium">
              Kabir Nishat{" "}
              <span className="text-gray text-xs ml-2">8:15 pm</span>
            </p>
          </div>
          <div className="mt-2 bg-theme-primary text-white text-sm rounded-lg px-4 py-2 w-fit ml-7">
            fine ?
          </div>
        </div>

        {/* Bot Response 2 */}
        <div className="text-right">
          <p className="text-xs text-gray mb-1 flex justify-end items-center gap-2">
            8:15 pm ·{" "}
            <span className="font-semibold text-base text-theme-primary">
              AI Chatbot
            </span>
            <div className="border p-2 rounded-full">
              <Robot />
            </div>
          </p>
          <div className="bg-theme-secondary text-white text-sm rounded-md px-4 py-2 inline-block mt-2 mr-6">
            How is your day going?
          </div>
        </div>
      </div>

      {/* Chat Input */}
      <div className="flex items-center gap-2 mt-6 border rounded-full px-4 py-2">
        <HiOutlineDotsVertical className="text-xl text-gray-400" />
        <input
          type="text"
          placeholder="type your message here"
          className="flex-1 outline-none text-sm placeholder:text-gray-400"
        />
        <button className="bg-[#1C1C6B] p-2 rounded-full text-white">
          <CiLocationArrow1 size={20} className="text-lg" />
        </button>
      </div>
    </div>
  );
};

export default Messages;
