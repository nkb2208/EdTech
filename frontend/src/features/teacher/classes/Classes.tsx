import { useEffect, useRef, useState } from "react"
import ClassesFormModal from "./ClassesFormModal"
import EditClassesFormModal from "./EditClassesModal";
import DeleteClassesModal from "./DeleteClassesModal";

function Classes(){
    const [isOpen, setIsOpenModal] = useState(false);

    const [isOpenDrop, setIsOpenDrop] = useState(false);

    const [isOpenEdit, setIsOpenEdit] = useState(false);

    const [isOpenDelete, setIsOpenDelete] = useState(false);

    const dropRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!isOpenDrop) return;

        const handleClickOutside = (event: MouseEvent) => {
            if (dropRef.current && !dropRef.current.contains(event.target as Node)) {
                setIsOpenDrop(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpenDrop]);

    return(
        <div>
            <div className="flex flex-col gap-1">
                <p className="text-base font-semibold">Các lớp đang giảng dạy</p>

                <p className="text-sm text-gray-500">Quản lý lớp học, thành viên và lịch học của bạn.</p>
            </div>

            <div className="flex w-full gap-3 mt-10">
                <div className="w-1/2 border rounded-sm p-5">
                    {/* Title */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                            <div className="w-2 h-2 rounded-full bg-red-500"></div>
                            <p className="text-xs text-gray-500 font-semibold">TH12A1</p>
                        </div>

                        {!isOpenDrop &&(
                            <button onClick = {() => setIsOpenDrop(true)}className="cursor-pointer">...</button>
                        )}


                        {isOpenDrop &&(
                            <div ref={dropRef} className=" flex border p-1 pr-2 pl-2 rounded-sm gap-3">
                                <button onClick={() => { setIsOpenEdit(true); setIsOpenDrop(false); }} className="text-sm cursor-pointer  hover:text-blue-600">
                                    <svg xmlns="http://w3.org" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-label="Edit">
                                        <path d="M12 20h9" />
                                        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z" />
                                    </svg>
                                </button>
                                <button onClick={() => { setIsOpenDelete(true); setIsOpenDrop(false); }} className="text-sm cursor-pointer  hover:text-red-600">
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
                            </div>
                        )}
                    </div>

                    {/* Name Class and Subject */}
                    <div className="flex flex-col gap-1 border-b pb-5">
                        <p className="font-semibold">Toán học 12A1</p>
                        <p className="text-sm text-gray-500">Giải tích & Đại số</p>
                    </div>

                    {/* Capacity and Time */}
                    <div className="flex flex-col gap-2 mt-5 border-b pb-5">
                        <div className="flex items-center gap-1">
                            <svg xmlns="http://w3.org" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                                <circle cx="9" cy="7" r="4" />
                                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                            </svg>
                            <p className="text-sm">36 học sinh</p>
                        </div>

                        <div className="flex items-center gap-1">
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <circle cx="12" cy="12" r="9" />
                                <path d="M12 7v5l3 2" />
                            </svg>
                            <p className="text-sm">Buổi tiếp theo: <span className="font-semibold">Hôm nay, 14:00</span></p>
                        </div>
                    </div>

                    {/* Button */}
                    <div className="flex items-center justify-between mt-5">
                        <div>

                        </div>

                        <button className="flex items-center justify-center p-2 pr-3 pl-3 bg-blue-600 rounded-sm text-sm text-white font-semibold">
                            Vào lớp
                            <svg xmlns="http://w3.org" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <polyline points="12 5 19 12 12 19"></polyline>
                            </svg>
                        </button>
                    </div>
                </div>

                <button onClick={()=> setIsOpenModal(true)} className="flex flex-col gap-3 items-center justify-center cursor-pointer w-1/2 border border-dashed hover:border-gray-400 rounded-sm p-5">
                    <div className="border hover:border-gray-500 rounded-sm p-3">
                        <svg className="text-gray-300 hover:text-gray-500" xmlns="http://w3.org" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <line x1="12" y1="5" x2="12" y2="19" />
                            <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                    </div>

                    <p>Tạo lớp học mới</p>
                </button>
            </div>

            {/* Modal */}
            <ClassesFormModal isOpen={isOpen} onClose={()=>setIsOpenModal(false)}/>
            <EditClassesFormModal isOpen = {isOpenEdit} onClose={() => setIsOpenEdit(false)}/>
            <DeleteClassesModal isOpen={isOpenDelete} onClose={() => setIsOpenDelete(false)}
      />
        </div>
    )
}

export default Classes