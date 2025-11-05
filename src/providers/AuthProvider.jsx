//* eslint-disable react-hooks/exhaustive-deps */
import { AuthContext } from "@/context";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useState } from "react";

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const axiosPublic = useAxiosPublic();
  const queryClient = useQueryClient();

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
    handleLogout,
    isProfileLoading,
  };
  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
