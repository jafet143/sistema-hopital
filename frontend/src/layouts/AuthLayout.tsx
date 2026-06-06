import { Outlet } from "react-router-dom";

const AuthLayout = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[linear-gradient(135deg,#ecfdf5_0%,#f8fafc_45%,#e0f2fe_100%)] px-4 py-8">
      <Outlet />
    </div>
  );
};

export default AuthLayout;
