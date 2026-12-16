import { Link } from "react-router-dom";
function DashBoard(){
    return(
        <div className="">
            <div className="flex flex-col gap-1">
                <p className="text-sm text-gray-500">Thứ Hai, 15 tháng 12</p>

                <p className="text-base font-semibold">Chào buổi sáng, cô Minh Anh!</p>

                <p className="text-sm text-gray-500">Hôm nay cô có 2 buổi dạy và 28 bài cần duyệt.</p>
            </div>

            <div className="flex mt-4 border rounded-sm">
                <div className="flex w-1/2 border-r p-5">
                    <div className="w-1/2">
                        <p className="text-sm text-gray-500">Lớp đang dạy</p>
                        <p className="text-xl font-semibold">6</p>
                    </div>

                    <div className="w-1/2">
                        <p className="text-sm text-gray-500">Bài chờ duyệt điểm</p>
                        <p className="text-xl font-semibold">28</p>
                    </div>
                </div>

                <div className="flex w-1/2 border-l p-5">
                    <div className="w-1/2">
                        <p className="text-sm text-gray-500">Tỷ lệ nộp bài</p>
                        <p className="text-xl font-semibold">89%</p>
                    </div>

                    <div className="w-1/2">
                        <p className="text-sm text-gray-500">Buổi dạy tuần này</p>
                        <p className="text-xl font-semibold">12</p>
                    </div>
                </div>
            </div>


            <div className="mt-4 border rounded-sm p-3 pl-5 pr-5">
                <div className="flex items-center justify-between">
                    <p className="font-semibold">Lịch dạy hôm nay</p>

                    <Link to='' className="text-blue-600 text-sm font-semibold">Xem lịch dạy</Link>
                </div>

                <div className="flex flex-col gap-3 mt-10">
                    {/* Classes */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <p className="font-semibold">08:00</p>

                            <div className="border-l-5 border-green-500 pl-5">
                                <p className="font-semibold">Toán học 12A1</p>
                                <p className="flex items-center gap-1 text-sm">
                                    <svg xmlns="http://w3.org" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                                        <circle cx="9" cy="7" r="4" />
                                        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                    </svg>
                                    34/36 học sinh
                                </p>
                            </div>
                        </div>

                        <div className="bg-green-200 rounded-sm p-1 pr-2 pl-2 text-sm text-greeen-500">
                            Đã hoàn thành
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-4 border rounded-sm p-3 pl-5 pr-5">
                <p className="font-semibold">Cần xử lý gấp</p>

                <div className="mt-4">
                    {/* Tasks */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <circle cx="12" cy="12" r="9" />
                                <path d="M12 7v5l3 2" />
                            </svg>

                            <div>
                                <p className="font-semibold text-sm">12 bài đã được AI chấm</p>
                                <p className="text-xs text-gray-500">Chờ duyệt</p>
                            </div>
                        </div>

                        <div>
                            <svg xmlns="http://w3.org" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <polyline points="12 5 19 12 12 19"></polyline>
                            </svg>
                        </div>
                    </div>
                </div>

            </div>
        </div>        
    );
}

export default DashBoard;