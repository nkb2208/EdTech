function Profile(){
    return(
        <div>
            <div className="flex flex-col gap-1">
                <p className="text-base font-semibold">Hồ sơ người dùng</p>

                <p className="text-sm text-gray-500">Quản lý thông tin cá nhân.</p>
            </div>

            <div className="mt-4 w-1/2 border rounded-sm p-5">
                <div className="flex items-center gap-3">
                    <div className="bg-black text-white font-semibold p-5 w-fit rounded-sm">
                        MA
                    </div>

                    <p className="text-xl font-semibold">Minh Anh</p>
                </div>
            
                <form className="mt-4" action="">
                    <label className="text-sm" htmlFor="">
                        Họ tên
                        <input type="text" className="w-full border rounded-xl p-2 pr-3 pl-3 mt-2" placeholder="Nguyễn Văn A"/>
                    </label>

                    <label className="text-sm" htmlFor="">
                        Email
                        <input type="email" className="w-full border rounded-xl p-2 pr-3 pl-3 mt-2" placeholder="ban@example.com"/>
                    </label>

                    <div className="mt-4 flex items-center justify-end gap-3">
                        <button className="border p-2 pr-3 pl-3 rounded-sm cursor-pointer">CHỉnh sửa</button>
                        <button className="border p-2 pr-3 pl-3 rounded-sm cursor-pointer">Lưu</button>
                    </div>
                </form>
            </div>

            <div className="mt-4 w-1/2 border rounded-sm p-5">
                <div>
                    <p className="font-semibold">Đổi mật khẩu</p>
                    <button className="border-2 rounded-sm p-2 mt-3 cursor-pointer hover:border-red-500 hover:text-red-500">Đổi mật khẩu</button>
                </div>
            </div>
        </div>
    );
}

export default Profile;