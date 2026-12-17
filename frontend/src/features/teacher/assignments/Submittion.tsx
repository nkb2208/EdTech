import { useNavigate } from "react-router-dom";

function Submittion(){
    const navigate = useNavigate();

    return(
        <div className="border rounded-sm">
            <div className="flex items-center justify-between p-5 border-b">
                <div>
                    <button onClick={()=>{navigate('/assignment/list')}} className="cursor-pointer text-decoration-line: hover:underline flex items-center gap-1 text-sm text-blue-600 font-semibold">
                        Danh sách bài nộp
                    </button>
                    <p className="font-semibold">Bài làm của Nguyễn Minh An</p>
                    <p className="text-sm text-gray-500">Khảo sát hàm số bậc ba - Hôm nay, 10:42</p>
                </div>

                <div className="bg-blue-100 rounded-sm p-1 text-blue-600 text-xs">
                    AI đã phân tích
                </div>
            </div>

            <div className="flex">
                <div className="w-2/3 border-r p-5 bg-gray-50">
                
                </div>

                <div className="w-1/3 border-l p-5">
                    <div className="p-5 bg-blue-100 rounded-sm text-blue-600 font-semibold">
                        <p>Đánh giá bởi EdTech AI</p>
                        <p>8.5/10</p>
                    </div>

                    <div className="mt-4">
                        <p className="font-semibold">Phân tích chi tiết</p>
                        <ul className="flex flex-col gap-2">
                            <li>Xác định sai khoảng đồng biến và nghịch biến.</li>
                            <li>Thiếu trường hợp x = 3 cũng đạt giá trị lớn nhất.</li>
                            <li>Phương trình tiếp tuyến được viết chính xác.</li>
                        </ul>
                    </div>

                    <form className="w-full mt-4">
                        <label className="font-semibold" htmlFor="">Nhận xét cho học sinh</label>
                        <textarea className="w-full h-30 border rounded-sm p-2" name="" id=""/>

                        <div className="flex items-center justify-start gap-3">
                            <button className="cursor-pointer border p-2 pr-3 pl-3 rounded-sm font-semibold">Chỉnh sửa</button>
                            <button className="cursor-pointer p-2 pr-3 pl-3 bg-blue-600 text-white font-semibold rounded-sm">Duyệt điểm</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Submittion;