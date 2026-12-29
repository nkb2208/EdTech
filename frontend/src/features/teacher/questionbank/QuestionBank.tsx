import { useState } from "react";
import AddQuestionModal from "./AddQuestionModal";
import EditQuestionModal from "./EditQuestionModal";
import DeleteQuestionModal from "./DeleteQuestionModal";

function QuestionBank(){
    const [isOpenAdd, setIsOpenAdd] = useState(false);
    const [isOpenEdit, setIsOpenEdit] = useState(false);
    const [isOpenDelete, setIsOpenDelete] = useState(false);

    return(
        <div>
            <div className="flex items-center justify-between gap-1">
                <div className="flex flex-col gap-1">
                    <p className="text-base font-semibold">Ngân hàng đề</p>

                    <p className="text-sm text-gray-500">Lưu trữ và tái sử dụng câu hỏi, đề kiểm tra.</p>
                </div>

                <button onClick = {()=> setIsOpenAdd(true)} className="cursor-pointer flex items-center gap-1 justify-center bg-blue-600 p-1 pr-2 pl-2 rounded-sm text-white">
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
                            <td className="flex gap-1 items-center">
                                <button onClick={() => { setIsOpenEdit(true) }} className="text-sm cursor-pointer  hover:text-blue-600">
                                    <svg xmlns="http://w3.org" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-label="Edit">
                                        <path d="M12 20h9" />
                                        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z" />
                                    </svg>
                                </button>
                                <button onClick={() => { setIsOpenDelete(true) }} className="text-sm cursor-pointer  hover:text-red-600">
                                    <svg xmlns="http://w3.org" width="20" height="20" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                                    aria-label="Delete" role="img">
                                        <path d="M3 6h18" />
                                        <path d="M8 6V4h8v2" />
                                        <path d="M19 6l-1 14H6L5 6" />
                                        <path d="M10 11v6" />
                                        <path d="M14 11v6" />
                                    </svg>
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            {/* Modal */}
            <AddQuestionModal isOpen = {isOpenAdd} onClose={()=> setIsOpenAdd(false)}/>
            <EditQuestionModal isOpen = {isOpenEdit} onClose={()=> setIsOpenEdit(false)}/>
            <DeleteQuestionModal isOpen={isOpenDelete} onClose={() => setIsOpenDelete(false)}/>
        </div>
    );
}

export default QuestionBank;