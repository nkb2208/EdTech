function StudentSchedule(){
    return(
        <div>
            <div className="flex items-center justify-between gap-1">
                <div className="flex flex-col gap-1">
                    <p className="text-base font-semibold">Lịch học tuần này</p>

                    <p className="text-sm text-gray-500">24 - 28 tháng 6, 2024</p>
                </div>

                <div className="flex items-center gap-2">
                    <button className="cursor-pointer flex items-center gap-1 justify-center  p-1 pr-2 pl-2 rounded-sm border">
                        Hôm nay
                    </button>

                    <button className="cursor-pointer flex items-center gap-1 justify-center  p-1 pr-2 pl-2 rounded-sm border">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="15 18 9 12 15 6"></polyline>
                        </svg>
                    </button>

                    <button className="cursor-pointer flex items-center gap-1 justify-center p-1 pr-2 pl-2 rounded-sm border">
                        <svg xmlns="http://w3.org" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </button>
                </div>
            </div>

            <div className="rounded-sm border mt-4">
                <table className="table-fixed text-left border-collapse w-full">
                    <thead className="text-sm border-b">
                        <tr className="">
                            <th className="px-4 py-3 w-15"></th>
                            <th className="px-4 py-3">Thứ 2</th>
                            <th className="px-4 py-3">Thứ 3</th>
                            <th className="px-4 py-3">Thứ 4</th>
                            <th className="px-4 py-3">Thứ 5</th>
                            <th className="px-4 py-3">Thứ 6</th>
                            <th className="px-4 py-3">Thứ 7</th>
                            <th className="px-4 py-3">Chủ nhật</th>
                        </tr>
                    </thead>

                    <tbody className="">
                        <tr className="text-sm border-t hover:bg-gray-50 cursor-pointer">
                            <td className="px-4 py-3 border-r">
                                <p className="mt-10">08:00</p>
                            </td>

                            <td className="px-4 py-3 border-r">
                                <div className="flex flex-col gap-1 bg-blue-100 p-3 pr-5 pl-5 rounded-sm w-fit">
                                    <p className="text-blue-700 font-semibold">Toán 12A1</p>
                                    <p className="text-xs">08:00 - 09:30</p>

                                    <button className="flex items-center text-xs text-blue-600 cursor-pointer font-semibold">
                                        Tham gia ngay
                                        <svg xmlns="http://w3.org" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                            <path d="M5 12h14" />
                                            <path d="m12 5 7 7-7 7" />
                                        </svg>
                                    </button>
                                </div>
                            </td>
                            <td className="px-4 py-3 border-r">

                            </td>

                            <td className="px-4 py-3 border-r">

                            </td>

                            <td className="px-4 py-3 border-r">

                            </td>

                            <td className="px-4 py-3 border-r">

                            </td>

                            <td className="px-4 py-3 border-r">

                            </td>

                            <td className="px-4 py-3 border-r">

                            </td>
                        </tr>

                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default StudentSchedule;