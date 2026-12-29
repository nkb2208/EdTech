import {useNavigate } from "react-router-dom";
import AddAssignmentModal from "./AddAssignmentModal";
import { useState } from "react";

function Assignment(){
    const navigate = useNavigate();

    const [isOpenAdd, setIsOpenAdd] = useState(false);

    return(
        <div>
            <div className="flex items-center justify-between gap-1">
                <div className="flex flex-col gap-1">
                    <p className="text-base font-semibold">Trung tâm AI Chấm bài</p>

                    <p className="text-sm text-gray-500">Tự động phân tích, chấm điểm và phản hồi bài làm.</p>
                </div>

                <button onClick={()=> setIsOpenAdd(true)} className="cursor-pointer flex items-center gap-1 justify-center bg-blue-600 p-1 pr-2 pl-2 rounded-sm text-white">
                    <svg xmlns="http://w3.org" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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

            <div className="overflow-x-auto rounded-lg border border-zinc-200 bg-white mt-4">
                <table className="text-left border-collapse w-full">
                    <thead className="text-sm border-b">
                        <tr className="">
                            <th className="px-4 py-3">Bài tập</th>
                            <th className="px-4 py-3">Hạn nộp</th>
                            <th className="px-4 py-3">Tiến độ nộp</th>
                            <th className="px-4 py-3">Trạng thái AI</th>
                            <th className="px-4 py-3"></th>
                        </tr>
                    </thead>

                    <tbody className="">
                        <tr onClick={()=> {navigate('list')}} className="text-sm border-t hover:bg-gray-50 cursor-pointer">
                            <td className="px-4 py-3">
                                <p className="text-base font-semibold">Khảo sát hàm số bậc ba</p>
                                <p className="w-fit bg-gray-100 p-1 pr-2 pl-2 rounded-sm text-xs">Toán 12A1</p>
                            </td>

                            <td className="px-4 py-3">
                                Hạn: 23:59 hôm nay
                            </td>

                            <td className="px-4 py-3">
                                28/32 đã nộp
                                <div className="w-32 bg-neutral-500 rounded-full h-1.5 mt-2">
                                    <div className="bg-blue-500 h-1.5 w-30% rounded-full" ></div>
                                </div>
                            </td>

                            <td className="px-4 py-3">
                                <p className="text-xs bg-orange-100 text-orange-600 p-1 pr-2 pl-2 w-fit rounded-sm">8 Chờ duyệt AI</p>
                            </td>

                            <td className="px-4 py-3">
                                <svg xmlns="http://w3.org" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="12 5 19 12 12 19"></polyline>
                                </svg>
                            </td>
                        </tr>


                        <tr className="text-sm border-t hover:bg-gray-50 cursor-pointer">
                            <td className="px-4 py-3">
                                <p className="text-base font-semibold">Khảo sát hàm số bậc ba</p>
                                <p className="w-fit bg-gray-100 p-1 pr-2 pl-2 rounded-sm text-xs">Toán 12A1</p>
                            </td>

                            <td className="px-4 py-3">
                                Hạn: 23:59 hôm nay
                            </td>

                            <td className="px-4 py-3">
                                28/32 đã nộp
                                <div className="w-32 bg-neutral-500 rounded-full h-1.5 mt-2">
                                    <div className="bg-blue-500 h-1.5 w-30% rounded-full" ></div>
                                </div>
                            </td>

                            <td className="px-4 py-3">
                                <p className="text-xs bg-orange-100 text-orange-600 p-1 pr-2 pl-2 w-fit rounded-sm">8 Chờ duyệt AI</p>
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

            {/* Modal */}
            <AddAssignmentModal isOpen={isOpenAdd} onClose={()=> setIsOpenAdd(false)}/>
        </div>
    );
}

export default Assignment;