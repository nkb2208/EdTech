import { Link } from "react-router-dom";

function DashboardStudent(){
    return(
        <div className="">
            <div className="flex flex-col gap-1">
                <p className="text-sm text-gray-500">Thứ Hai, 15 tháng 12</p>

                <p className="text-base font-semibold">Chào buổi sáng, Hoàng Nam!</p>

                <p className="text-sm text-gray-500">Bạn có 3 bài tập cần hoàn thành sớm.</p>
            </div>

            <div className="flex mt-4 border rounded-sm">
                <div className="flex w-1/2 border-r p-5">
                    <div className="w-1/2">
                        <p className="text-sm text-gray-500">Bài tập đến hạn</p>
                        <p className="text-xl font-semibold">6</p>
                    </div>

                    <div className="w-1/2">
                        <p className="text-sm text-gray-500">Điểm trung bình</p>
                        <p className="text-xl font-semibold">28</p>
                    </div>
                </div>

                <div className="flex w-1/2 border-l p-5">
                    <div className="w-1/2">
                        <p className="text-sm text-gray-500">Chuyên cần</p>
                        <p className="text-xl font-semibold">89%</p>
                    </div>

                    <div className="w-1/2">
                        <p className="text-sm text-gray-500">Chuỗi học tập</p>
                        <p className="text-xl font-semibold">12</p>
                    </div>
                </div>
            </div>

            <div className="mt-4 border rounded-sm p-3 pl-5 pr-5">
                <p className="font-semibold">Lớp học sắp diễn ra</p>

                <div className="mt-4">
                    {/* Tasks */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="m22 8-6 4 6 4V8Z"/>
                                <rect width="14" height="12" x="2" y="6" rx="2" ry="2"/>
                            </svg>

                            <div>
                                <p className="font-semibold text-sm">Toán học 12A1</p>
                                <p className="text-xs text-red-600">14:00</p>
                            </div>
                        </div>

                        <button className="bg-blue-600 text-white font-semibold rounded-sm p-2 pr-3 pl-3 text-sm">Tham gia</button>
                    </div>
                </div>

            </div>


            <div className="mt-4 border rounded-sm p-3 pl-5 pr-5">
                <div className="flex items-center justify-between">
                    <p className="font-semibold">Bài tập cần nộp sớm</p>

                    <Link to='' className="text-blue-600 text-sm font-semibold">Xem tất cả</Link>
                </div>

                <div className="flex items-center justify-between mt-10">
                    <div className="flex items-center gap-3">
                        <div className="border rounded-sm p-3">

                        </div>

                        <div>
                            <p className="font-semibold">Khảo sát hàm số bậc ba</p>
                            <p className="text-xs text-gray-500">Toán 12A1</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="text-xs rounded-sm text-red-600 bg-red-100 p-1 pr-2 pl-2">Còn 3 giờ</div>
                        <button className="bg-blue-600 text-white font-semibold rounded-sm p-2 pr-3 pl-3 text-sm">Làm bài ngay</button>
                    </div>
                </div>
            </div>

            <div className="mt-4 border rounded-sm p-3 pl-5 pr-5">
                <p className="font-semibold">Nhận xét sớm</p>

                <div className="mt-4">
                    {/* Tasks */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="text-xs border rounded-sm p-3">
                                8.5
                            </div>

                            <div>
                                <p className="font-semibold text-sm">Đề luyện tập số 4</p>
                                <p className="text-xs text-red-600">Sai chiều biến thiên</p>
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

export default DashboardStudent;