import { useNavigate } from "react-router-dom";

function ListSubmit(){
    const navigate = useNavigate();

    return(
        <div>
            <div className="flex items-center gap-3">
                <p onClick={()=>{navigate('/assignment')}} className="cursor-pointer text-blue-600 text-decoration-line: hover:underline">Bài tập</p>
                <p>{'>'}</p>
                <p onClick={()=>{navigate('/assignment')}} className="cursor-pointer text-gray-500 text-decoration-line: hover:underline">Toán 12A1</p>
                <p>{'>'}</p>
                <p className="text-gray-500">Khảo sát hàm số bậc 3</p>
            </div>

            <div className="mt-4 flex items-center justify-between gap-1">
                <div className="flex flex-col gap-1">
                    <p className="text-base font-semibold">Ứng dụng đạo hàm</p>

                    <p className="bg-blue-100 p-1 pr-2 pl-2 rounded-sm flex items-center gap-1 text-xs text-blue-600 font-semibold">
                        Hạn: 23:59 · 20/12/2026
                    </p>
                </div>

                <button className="cursor-pointer flex items-center gap-1 justify-center border p-1 pr-2 pl-2 rounded-sm">
                    Chỉnh sửa
                </button>
            </div>

            <div className="mt-4 flex items-center gap-3">
                <button className="border-b-2 border-blue-600 font-semibold text-blue-600 pb-1 ">Danh sách bài nộp (32/32)</button>
                <button>Đề bài & Lời giải chuẩn</button>
            </div>

            <div className="overflow-x-auto rounded-lg border border-zinc-200 bg-white mt-4">
                <table className="text-left border-collapse w-full">
                    <thead className="text-sm border-b">
                        <tr className="">
                            <th className="px-4 py-3">Học sinh</th>
                            <th className="px-4 py-3">Thời gian nộp</th>
                            <th className="px-4 py-3">Tệp đính kèm</th>
                            <th className="px-4 py-3">Đề xuất AI/ Điểm</th>
                            <th className="px-4 py-3">Trạng thái</th>
                            <th></th>
                        </tr>
                    </thead>

                    <tbody className="">
                        <tr onClick= {()=>{navigate('submition')}} className="text-sm border-t hover:bg-gray-50 cursor-pointer">
                            <td className="px-4 py-3">
                                <p className="text-base font-semibold">Nguyễn Minh An</p>
                            </td>

                            <td className="px-4 py-3">
                                Hôm nay, 10:42
                            </td>

                            <td className="px-4 py-3">
                                Bài làm.pdf
                            </td>

                            <td className="px-4 py-3">
                                AI đề xuất: 8.5
                            </td>

                            <td>
                                <p className="text-xs bg-orange-100 text-orange-600 p-1 pr-2 pl-2 w-fit rounded-sm">Chờ duyệt AI</p>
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

export default ListSubmit;