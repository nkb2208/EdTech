import { Link } from "react-router-dom";

function LoginPage(){
    return(
        <div className="w-2/3">  
            <p className="text-3xl font-bold">Chào mừng trở lại</p>
            <p className="mb-10">Đăng nhập để tiếp tục vào không gian của bạn.</p>

            <form action="" className="flex flex-col gap-5 mt-10">
                <label className="text-sm" htmlFor="">
                    Email
                    <input type="email" className="w-full border rounded-xl p-2 pr-3 pl-3 mt-2" placeholder="ban@example.com"/>
                </label>

                <label className="text-sm" htmlFor="">
                    Mật khẩu
                    <input type="password" className="w-full border rounded-xl p-2 pr-3 pl-3 mt-2 " placeholder="Tối thiểu 8 ký tự"/>
                    <Link to='/forgot' className="text-red-500 flex items-center justify-end mt-2">Quên mật khẩu?</Link>
                </label>

                <button className="mt-3 bg-blue-600 p-3 rounded-xl text-white cursor-pointer">Đăng nhập</button>
            </form>

            <p className="flex items-center justify-center mt-4 text-sm">Bạn chưa có tài khoản?  <Link to='/register' className="ml-1 text-base hover:text-blue-600"> Đăng ký ngay</Link></p>
        </div>
    );
}


export default LoginPage;