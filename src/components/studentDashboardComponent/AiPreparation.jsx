import { Loader } from "lucide-react";
import React, { useEffect, useState } from "react";
import AiMessages from "./AiMessages";

const AiPreparation = () => {
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  // Mock API function
  const fetchConversations = () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: 1,
            name: "Professional UI/UX Developer",
            lastMessage: "Hey there!",
          },
          {
            id: 2,
            name: "Professional Web Developer",
            lastMessage: "I was wondering about the project timeline",
          },
          {
            id: 3,
            name: "Professional SEO Expert",
            lastMessage: "Can you provide me with some SEO tips?",
          },
          {
            id: 4,
            name: "Professional Graphic Designer",
            lastMessage: "I need help with designing a logo",
          },
          {
            id: 5,
            name: "Professional Content Writer",
            lastMessage: "Can you help me write a blog post?",
          },
        ]);
      }, 800);
    });
  };

  useEffect(() => {
    const loadConversations = async () => {
      setIsLoading(true);
      try {
        const data = await fetchConversations();
        setConversations(data);
      } catch (error) {
        console.error("Error loading conversations:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadConversations();
  }, []);

  const filteredConversations = conversations.filter((conv) =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col md:flex-row gap-4 w-full p-5 h-[calc(100vh-160px)]">
      {/* Sidebar */}
      <div
        className={`${
          selectedConversation ? "hidden md:block" : ""
        } w-full md:w-80 p-4 border rounded-lg bg-white`}
      >
        <div className="relative mb-4">
          <input
            type="text"
            placeholder="Search contacts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-10 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-theme-primary dark:bg-slate-800 dark:border-slate-700 dark:text-white"
          />
          <span className="absolute left-3 top-2.5 text-gray-400 dark:text-slate-400">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 103 10.5a7.5 7.5 0 0013.15 6.15z"
              />
            </svg>
          </span>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <Loader className="animate-spin" size={24} />
          </div>
        ) : (
          <div className="space-y-4 overflow-y-auto max-h-[calc(100vh-200px)]">
            {filteredConversations.map((conversation) => (
              <div
                key={conversation.id}
                onClick={() => setSelectedConversation(conversation)}
                onKeyDown={(e) =>
                  e.key === "Enter" && setSelectedConversation(conversation)
                }
                className={`flex items-center gap-3 p-4 rounded-lg hover:bg-theme-primary hover:text-white cursor-pointer ${
                  selectedConversation?.id === conversation.id
                    ? "bg-theme-primary text-white"
                    : ""
                }`}
              >
                <h3 className="text-sm font-medium truncate">
                  {conversation.name}
                </h3>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 h-full">
        {selectedConversation ? (
          <AiMessages
            selectedConversation={selectedConversation}
            onBack={() => setSelectedConversation(null)}
          />
        ) : (
          <div className="border rounded-lg p-5 bg-white h-full flex items-center justify-center">
            <div className="text-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-12 w-12 mx-auto text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
              <h3 className="mt-2 text-lg font-medium text-gray-900 dark:text-white">
                Select a conversation
              </h3>
              <p className="mt-1 text-sm text-gray-500 dark:text-slate-400">
                Choose a chat from the sidebar to start messaging
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AiPreparation;
