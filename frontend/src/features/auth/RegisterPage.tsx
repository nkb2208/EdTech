import { Link } from "react-router-dom";

function RegisterPage(){
    return(
        <div className="w-2/3">  
            <p className="text-3xl font-bold">Tạo tài khoản EdTech</p>
            <p className="mb-10">Bắt đầu không gian dạy và học của bạn.</p>

            <form action="" className="flex flex-col gap-5 mt-10">
                <label className="text-sm" htmlFor="">
                    Họ tên
                    <input type="text" className="w-full border rounded-xl p-2 pr-3 pl-3 mt-2" placeholder="Nguyễn Văn A"/>
                </label>

                <label className="text-sm" htmlFor="">
                    Email
                    <input type="email" className="w-full border rounded-xl p-2 pr-3 pl-3 mt-2" placeholder="ban@example.com"/>
                </label>

                <label className="text-sm" htmlFor="">
                    Mật khẩu
                    <input type="password" className="w-full border rounded-xl p-2 pr-3 pl-3 mt-2 " placeholder="Tối thiểu 8 ký tự"/>
                </label>

                <label className="text-sm" htmlFor="">
                    Xác nhận mật khẩu
                    <input type="password" className="w-full border rounded-xl p-2 pr-3 pl-3 mt-2 " placeholder="Tối thiểu 8 ký tự"/>
                </label>

                <label className="text-sm" htmlFor="">
                    Bạn là?
                    <div className="flex w-full items-center gap-3 mt-2">
                        <button onClick={(e)=>{e.preventDefault()}} className="cursor-pointer bg-blue-600 p-3 text-white rounded-xl">Tôi là Giảng viên</button>
                        <button onClick={(e)=>{e.preventDefault()}} className="cursor-pointer bg-gray-100 p-3 rounded-xl">Tôi là Học sinh</button>
                    </div>
                </label>

                <button className="mt-3 bg-blue-600 p-3 rounded-xl text-white cursor-pointer">Tạo tài khoản</button>
            </form>

            <p className="flex items-center justify-center mt-4 text-sm">Bạn đã có tài khoản?  <Link to='/login' className="ml-1 text-base hover:text-blue-600"> Đăng nhập</Link></p>
        </div>
    );
}


export default RegisterPage;