function Assignment(){
    return(
        <div>
            <div className="flex items-center justify-between gap-1">
                <div className="flex flex-col gap-1">
                    <p className="text-base font-semibold">Trung tâm AI Chấm bài</p>

                    <p className="text-sm text-gray-500">Tự động phân tích, chấm điểm và phản hồi bài làm.</p>
                </div>

                <button className="cursor-pointer flex items-center gap-1 justify-center bg-blue-600 p-1 pr-2 pl-2 rounded-sm text-white">
                    <svg xmlns="http://w3.org" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                    Giao bài tập
                </button>
            </div>

            <div className="flex items-center gap-3 mt-4">
                <button className="cursor-pointer font-semibold text-blue-600 border-b-2 border-blue-600">Tất cả lớp</button>
                <button className="cursor-pointer font-semibold">Toán 12A1</button>
                <button className="cursor-pointer font-semibold">Vật lý 11B2</button>
            </div>

            <table className="w-full mt-4">
                <thead className="text-sm">
                    <tr>
                        <th>Bài tập</th>
                        <th>Hạn nộp</th>
                        <th>Tiến độ nộp</th>
                        <th>Trạng thái AI</th>
                        <th></th>
                    </tr>
                </thead>

                {/* <tbody>
                    <tr>
                        <td>
                            <p>Khảo sát hàm số bậc ba</p>
                            <p>Toán 12A1</p>
                        </td>

                        <td>
                            Hạn: 23:59 hôm nay
                        </td>

                        <td>
                            28/32 đã nộp
                            <p></p>
                        </td>

                        <td>
                            <p>8 Chờ duyệt AI</p>
                        </td>

                        <td>

                        </td>
                    </tr>
                </tbody> */}
            </table>
        </div>
    );
}

export default Assignment;