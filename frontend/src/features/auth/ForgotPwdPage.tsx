

function ForgotPwdPage(){
    return(
        <div className="w-2/3">  
            <p className="text-3xl font-bold">Bạn quên mật khẩu?</p>
            <p className="mb-10">Hãy điền email của bạn</p>

            <form action="" className="flex flex-col gap-5 mt-10">
                <label className="text-sm" htmlFor="">
                    Email
                    <input type="email" className="w-full border rounded-xl p-2 pr-3 pl-3 mt-2" placeholder="ban@example.com"/>
                </label>

                <button className="mt-3 bg-blue-600 p-3 rounded-xl text-white cursor-pointer">Gửi</button>
            </form>
        </div>
    );
}

export default ForgotPwdPage;