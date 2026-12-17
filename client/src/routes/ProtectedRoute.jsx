import { Outlet,Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"

const ProtectedRoute = () =>{
    const {loading,user} = useAuth();

    if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-slate-500">Checking authentication...</p>
      </div>
    );
  }

  return user ? <Outlet/> : <Navigate to='/login' replace/>
}

export default ProtectedRoute; 