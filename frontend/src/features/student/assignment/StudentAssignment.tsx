function StudentAssignment(){
    return(
        <div>
            <div className="flex items-center justify-between gap-1">
                <div className="flex flex-col gap-1">
                    <p className="text-base font-semibold">Trung tâm AI Chấm bài</p>

                    <p className="text-sm text-gray-500">Tự động phân tích, chấm điểm và phản hồi bài làm.</p>
                </div>
            </div>

            <div className="mt-4">
                <div className="rounded-sm border bg-white p-5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 24 24">
                            <path fill="currentColor" d="m10.95 16.866l4.958-4.958l-.72-.72l-4.244 4.245l-2.138-2.139l-.714.714zM6.616 21q-.691 0-1.153-.462T5 19.385V4.615q0-.69.463-1.152T6.616 3H14.5L19 7.5v11.885q0 .69-.462 1.153T17.384 21zM14 8h4l-4-4z"/>
                        </svg>

                        <div>
                            <p className="text-sm font-semibold">Khảo sát hàm số bậc ba</p>
                            <p className="text-xs text-gray-500">Toán học 12A1</p>
                        </div>
                    </div>  

                    <div className="flex items-center gap-3">
                        <div className="flex flex-col gap-1">
                            <p className="text-sm text-red-600">Còn 08 giờ 24 phút</p>
                            <div className="flex items-center justify-end">
                                <p className=" bg-red-100 p-1 pr-2 pl-2 text-xs rounded-sm text-red-600 w-fit ">Chưa nộp</p>
                            </div>
                        </div>

                        <svg xmlns="http://w3.org" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default StudentAssignment;