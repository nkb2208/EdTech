import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";

function MainLayout(){
    const navigate = useNavigate();

    const [state, setState] = useState('dashboard');

    return(
        <div className="flex min-h-screen">
            <div className="w-1/6 border-r hidden lg:flex flex-col p-5 bg-gray-50">
                {/* Logo and Name */}
                <div className="flex items-center gap-3 mb-5">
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

                {/* Tabs */}
                <div className="mt-5">
                    <p className="text-gray-500 text-sm">GIẢNG DẠY</p>

                    <div className="flex flex-col gap-3 mt-4">
                        <button onClick = {()=>{setState('dashboard'); navigate('dashboard');}} className={state === 'dashboard'?'flex items-center gap-2 cursor-pointer bg-gray-200 p-2 pr-4 pl-4 rounded-xl':"flex items-center gap-2 cursor-pointer hover:bg-gray-200 p-2 pr-4 pl-4 rounded-xl"}>
                            <svg xmlns="http://w3.org" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <rect x="3" y="3" width="7" height="9" rx="1" />
                                <rect x="14" y="3" width="7" height="5" rx="1" />
                                <rect x="14" y="12" width="7" height="9" rx="1" />
                                <rect x="3" y="16" width="7" height="5" rx="1" />
                            </svg>
                            <p className="font-semibold text-sm">Tổng quan</p>
                        </button>

                        <button onClick = {()=>{setState('classes'); navigate('classes');}} className={state === 'classes'?'flex items-center gap-2 cursor-pointer bg-gray-200 p-2 pr-4 pl-4 rounded-xl':"flex items-center gap-2 cursor-pointer hover:bg-gray-200 p-2 pr-4 pl-4 rounded-xl"}>
                            <svg xmlns="http://w3.org" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                                <circle cx="9" cy="7" r="4" />
                                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                            </svg>
                            <p className="font-semibold text-sm">Quản lý lớp & Nhóm</p>
                        </button>


                        <button onClick = {()=>{setState('assignment'); navigate('assignment');}} className={state === 'assignment'?'flex items-center gap-2 cursor-pointer bg-gray-200 p-2 pr-4 pl-4 rounded-xl':"flex items-center gap-2 cursor-pointer hover:bg-gray-200 p-2 pr-4 pl-4 rounded-xl"}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M9 11l3 3L22 4" />
                                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                            </svg>
                            <p className="font-semibold text-sm">Bài tập & Duyệt Bài</p>
                        </button>

                        <button onClick = {()=>{setState('review'); navigate('review');}} className={state === 'review'?'flex items-center gap-2 cursor-pointer bg-gray-200 p-2 pr-4 pl-4 rounded-xl':"flex items-center gap-2 cursor-pointer hover:bg-gray-200 p-2 pr-4 pl-4 rounded-xl"}>
                            <svg xmlns="http://w3.org" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                            </svg>
                            <p className="font-semibold text-sm">Ngân hàng đề</p>
                        </button>

                        <button onClick = {()=>{setState('schedule'); navigate('schedule');}} className={state === 'schedule'?'flex items-center gap-2 cursor-pointer bg-gray-200 p-2 pr-4 pl-4 rounded-xl':"flex items-center gap-2 cursor-pointer hover:bg-gray-200 p-2 pr-4 pl-4 rounded-xl"}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                <line x1="16" y1="2" x2="16" y2="6"></line>
                                <line x1="8" y1="2" x2="8" y2="6"></line>
                                <line x1="3" y1="10" x2="21" y2="10"></line>
                                <circle cx="12" cy="15" r="2"></circle>
                            </svg>
                            <p className="font-semibold text-sm">Lịch dạy</p>
                        </button>

                        <button onClick = {()=>{setState('liveroom'); navigate('liveroom');}} className={state === 'liveroom'?'flex items-center gap-2 cursor-pointer bg-gray-200 p-2 pr-4 pl-4 rounded-xl':"flex items-center gap-2 cursor-pointer hover:bg-gray-200 p-2 pr-4 pl-4 rounded-xl"}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="m22 8-6 4 6 4V8Z"/>
                                <rect width="14" height="12" x="2" y="6" rx="2" ry="2"/>
                            </svg>
                            <p className="font-semibold text-sm">Phòng học trực tuyến</p>
                        </button>
                    </div>

                </div>
            </div>


            <div className="w-5/6">
                <div className="flex w-full border-b">
                    <div className="w-2/6 p-5 pt-2 pb-2">
                        <p className="text-xs text-gray-500">KHÔNG GIAN GIẢNG DẠY</p>
                        <p className="text-base font-semibold">
                            {state === 'dashboard'?'TỔNG QUAN':''}
                            {state === 'classes'?'QUẢN LÝ LỚP & NHÓM':''}
                            {state === 'assignment'?'BÀI TẬP & DUYỆT BÀI':''}
                            {state === 'review'?'NGÂN HÀNG ĐỀ':''}
                            {state === 'schedule'?'LỊCH DẠY':''}
                            {state === 'liveroom'?'PHÒNG HỌC TRỰC TUYẾN':''}
                        </p>
                    </div>

                    <div className="flex items-center gap-3 w-3/6 p-5 pt-2 pb-2">   
                        <div className="w-2/4">
                            <input className="w-full border rounded-xl p-1 pr-2 pl-2" type="text" placeholder="Tìm kiếm lớp học, bài tập..." />
                        </div>

                        <button className="flex items-center gap-1 justify-center w-1/4 bg-blue-600 p-1 pr-2 pl-2 rounded-sm text-white">
                            <svg xmlns="http://w3.org" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <line x1="12" y1="5" x2="12" y2="19" />
                                <line x1="5" y1="12" x2="19" y2="12" />
                            </svg>
                            Giao bài tập
                        </button>

                        <button className="flex items-center gap-1 justify-center w-1/4 p-1 pr-2 pl-2 border border-black rounded-sm font-semibold">
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="m22 8-6 4 6 4V8Z"/>
                                <rect width="14" height="12" x="2" y="6" rx="2" ry="2"/>
                            </svg>
                            Mở phòng dạy
                        </button>
                    </div>

                    <div className="flex item-center justify-around gap-3 w-1/6 p-5 pt-2 pb-2 border-l">
                        <button className="cursor-pointer">
                            <svg
                                xmlns="http://w3.org"
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                            >
                                <path d="M10.268 21a2 2 0 0 0 3.464 0" />
                                <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
                            </svg>
                        </button>

                        <button className="cursor-pointer text-xs bg-black text-white font-semibold pr-3 pl-3 rounded-xl">
                            MA
                        </button>

                        <button className="cursor-pointer">
                            <svg className="hover:text-red-500" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-label="Log out">
                                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                <polyline points="16 17 21 12 16 7" />
                                <line x1="21" y1="12" x2="9" y2="12" />
                            </svg>
                        </button>
                    </div>
                </div>

                <div className="p-5">
                    <Outlet/>
                </div>
            </div>

        </div>
    );
}

export default MainLayout;