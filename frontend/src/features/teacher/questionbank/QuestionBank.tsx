function QuestionBank(){
    return(
        <div>
            <div className="flex items-center justify-between gap-1">
                <div className="flex flex-col gap-1">
                    <p className="text-base font-semibold">Ngân hàng đề</p>

                    <p className="text-sm text-gray-500">Lưu trữ và tái sử dụng câu hỏi, đề kiểm tra.</p>
                </div>

                <button className="cursor-pointer flex items-center gap-1 justify-center bg-blue-600 p-1 pr-2 pl-2 rounded-sm text-white">
                    <svg xmlns="http://w3.org" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                    Tạo bộ đề
                </button>
            </div>

            <div className="overflow-x-auto rounded-lg border border-zinc-200 bg-white mt-4">
                <table className="text-left border-collapse w-full">
                    <thead className="text-sm border-b">
                        <tr className="">
                            <th className="px-4 py-3">Tên bộ đề</th>
                            <th className="px-4 py-3">Môn học</th>
                            <th className="px-4 py-3">Số câu</th>
                            <th className="px-4 py-3"></th>
                        </tr>
                    </thead>

                    <tbody className="">
                        <tr className="text-sm border-t hover:bg-gray-50 cursor-pointer">
                            <td className="px-4 py-3">
                                <p className="text-base font-semibold">Khảo sát hàm số bậc ba</p>
                            </td>

                            <td className="px-4 py-3">
                                Toán 12
                            </td>

                            <td className="px-4 py-3">
                                24
                            </td>

                            <td className="px-4 py-3">
                                <svg xmlns="http://w3.org" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="12 5 19 12 12 19"></polyline>
                                </svg>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default QuestionBank;