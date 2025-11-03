/* eslint-disable react-hooks/exhaustive-deps */
import { AuthContext } from "@/context";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const axiosPublic = useAxiosPublic();
  const axiosSecure = useAxiosPublic();
  const queryClient = useQueryClient();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  // check if user is logged in
  useEffect(() => {
    const saveToken = localStorage.getItem("token");
    const saveUser = localStorage.getItem("user");

    if (saveToken && saveUser) {
      setToken(saveToken);
      setUser(JSON.parse(saveUser));
    }
  }, []);

  // Fetch profile data using TanStack Query (only if token exists)
  const { data: profileData, isLoading: isProfileLoading } = useQuery({
    queryKey: ["userProfile"],
    queryFn: async () => {
      if (!token) return null;
      const res = await axiosPublic.get("/get-profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return res.data?.userdata;
    },
    enabled: !!token,
    staleTime: 5 * 60 * 1000,
  });

  // Update user state when profile data is fetched
  useEffect(() => {
    if (profileData) {
      setUser(profileData);
      localStorage.setItem("user", JSON.stringify(profileData));
      const email = profileData.email;
      if (email) localStorage.setItem("email", email);
    }
  }, [profileData]);

  // handle auth
  const handleAuthSuccess = useCallback(
    (data) => {
      const newToken = data?.token;
      const newUser = data?.user || data?.data;

      setToken(newToken);
      setUser(newUser);

      localStorage.setItem("token", newToken);
      localStorage.setItem("user", JSON.stringify(newUser));
      const email = newUser?.email || data?.email;
      if (email) localStorage.setItem("email", email);

      queryClient.invalidateQueries({ queryKey: ["userProfile"] });
    },
    [queryClient]
  );
  useEffect(() => {
    const fetchCategories = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const res = await axiosSecure.get("/course-category");
        if (res.data.success) {
          setCategories(res.data.data);
        }
      } catch (error) {
        toast.error(
          error?.response?.data?.error || "Failed to load categories"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, [token]);

  // handle logout
  const handleLogout = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("email");
    queryClient.removeQueries({ queryKey: ["userProfile"] });
  }, [queryClient]);

  const contextValue = {
    user,
    setUser,
    token,
    handleAuthSuccess,
    categories,
    loading,
    handleLogout,
    isProfileLoading,
  };
  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
