import { Outlet } from "react-router-dom";

function AuthLayout(){
    return(
        <div className="flex min-h-screen">
            <div className="hidden lg:flex flex-col lg:w-1/2 border-r p-10 pt-10 bg-gray-50">
                {/* Logo and Name */}
                <div className="flex items-center gap-3 mb-10">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
                        <rect width="32" height="32" rx="8" fill="#18181B" />
                        <svg x="7" y="7" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2">
                            <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
                            <path d="M22 10v6" />
                            <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
                        </svg>
                    </svg>
                    <p className="text-xl font-bold">EdTech</p>
                </div>

                {/* Slogan */}
                <div className="mt-10">
                    <p className="text-blue-600 mt-10">DẠY VÀ HỌC TRONG MỘT KHÔNG GIAN</p>
                    <p className="text-4xl font-bold mt-4 mb-4">Quản lý lớp học.<br/>
                        Phản hồi nhanh hơn.<br/>
                        Học tập hiệu quả hơn.
                    </p>

                    <p className="text-base text-gray-500">Nền tảng học tập tích hợp lớp trực tuyến và chấm bài AI, được <br/>thiết kế cho giáo viên và học sinh Việt Nam.</p>
                </div>


                <p className="mt-auto">© 2024 ClassFlow · Nền tảng EdTech Việt Nam</p>
            </div>


            <div className="flex-1 flex items-center justify-center p-6">
                <Outlet/>
            </div>
        </div>
    );
}


export default AuthLayout;