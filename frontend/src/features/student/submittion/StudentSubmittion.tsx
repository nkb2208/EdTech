function StudentSubmittion(){
    return(
        <div>
            <div className="flex items-center justify-between gap-1">
                <div>
                    <p className="text-base font-semibold">Kết quả & Lỗi sai AI</p>

                    <p className="text-sm text-gray-500">Xem lại lỗi sai và gợi ý cải thiện từ từng bài làm.</p>
                </div>
            </div>

            <div className="flex w-full gap-3 mt-10">
                <div className="w-1/2 border rounded-sm p-5">
                    <div className="flex items-center justify-between border-b pb-5">
                        <div>
                            <p className="font-semibold">Đề luyện tập số 04</p>
                            <p className="text-sm text-gray-500">Toán học 12A1</p>
                        </div>

                        <p className=""><span className="text-xl font-semibold">8.5</span>/10</p>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                        <p className="text-sm text-red-500">2 lỗi cần xem lại</p>
                        <button className="cursor-pointer font-semibold p-1 pr-2 pl-2 border text-sm rounded-sm">Xem phản hồi</button>
                    </div>
                </div>
                
            </div>
        </div>
    );
}

export default StudentSubmittion;