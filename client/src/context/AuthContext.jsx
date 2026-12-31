// import { createContext, useContext, useEffect, useState } from "react";
// import api from "../services/api";

// // This context makes authentication data accessible throughout the application without passing user information through every component.
// const AuthContext = createContext(null);

// export const AuthProvider = ({ children }) => {
//     const [user, setUser] = useState(null);
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         const checkAuth = async () => {
//             try {
//                 const response = await api.get('/auth/me')
//                 setUser(response.data.user)
//             } catch {
//                 setUser(null)
//             }
//             finally {
//                 setLoading(false)
//             }
//         }
//         checkAuth();

//     }, [])

//     const register = async (userData) => {
//         const response = await api.post('/auth/register', userData)
//         setUser(response.data.user);
//         return response.data
//     }

//     const login = async (credentials) => {
//         const response = await api.post("/auth/login", credentials);

//         setUser(response.data.user);

//         return response.data;
//     };

//     const logout = async () => {
//         try {
//             await api.post("/auth/logout");
//         } finally {
//             setUser(null);
//         }
//     };

//     const changePassword = async (passwordData) => {
//         try{
//         const response = await api.put("/auth/change-password", passwordData);
//         return response.data;
//         }finally{
//             setLoading(false);
//             setUser(null);
//         }
//     }

//     return (
//         <AuthContext.Provider value={{ user, loading, register, login, logout, changePassword }}>
//             {children}
//         </AuthContext.Provider>
//     )
// }

// export const useAuth = () => {
//     //console.log("AuthContext:",AuthContext);
//     const context = useContext(AuthContext);
//     //console.log("Context:",context);
//     if (!context) {
//         throw new Error(
//             "useAuth must be used inside AuthProvider"
//         );
//     }

//     return context;
// };

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let cancelled = false;

        const checkAuth = async () => {
            try {
                const response = await api.get("/auth/me");
                if (!cancelled) {
                    setUser(response.data?.user ?? null);
                }
            } catch {
                if (!cancelled) {
                    setUser(null);
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        checkAuth();
        return () => {
            cancelled = true;
        };
    }, []);

    const register = useCallback(async (userData) => {
        const response = await api.post("/auth/register", userData);
        setUser(response.data?.user ?? null);
        return response.data;
    }, []);

    const login = useCallback(async (credentials) => {
        const response = await api.post("/auth/login", credentials);
        setUser(response.data?.user ?? null);
        return response.data;
    }, []);

    const logout = useCallback(async () => {
        try {
            await api.post("/auth/logout");
        } finally {
            setUser(null);
        }
    }, []);

    const changePassword = useCallback(async (passwordData) => {
        const response = await api.put("/auth/change-password", passwordData);
        // Only clear user if your backend revokes all sessions on password change
        if (response.data?.requiresReauth) {
            setUser(null);
        }
        return response.data;
    }, []);

    const value = useMemo(
        () => ({ user, loading, register, login, logout, changePassword }),
        [user, loading, register, login, logout, changePassword]
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }
    return context;
};