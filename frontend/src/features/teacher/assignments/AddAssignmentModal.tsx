import Modal from "@/components/modal/Modal";

interface AddAssignmentModalProps{
    isOpen: boolean;
    onClose: ()=> void;
}


function AddAssignmentModal({isOpen, onClose}: AddAssignmentModalProps){
    return(
        <Modal isOpen= {isOpen} onClose={onClose} title= "Thêm bài tập mới">
            <form className="space-y-4">
                <div>
                <label className="mb-1 block text-sm font-medium text-zinc-700">
                    Tên bài
                </label>
                <input
                    type="text"
                    placeholder="VD: Khảo sát hàm số bậc 3"
                    className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-900"
                />
                </div>

                <div>
                <label className="mb-1 block text-sm font-medium text-zinc-700">
                    Môn học
                </label>
                <input
                    type="text"
                    placeholder="VD: Giải tích & Đại số"
                    className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-900"
                />
                </div>

                <div className="grid grid-cols-2 gap-3">
                <div>
                    <label className="mb-1 block text-sm font-medium text-zinc-700">
                    Mã lớp
                    </label>
                    <input
                    type="text"
                    placeholder="VD: TH12A1"
                    className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm uppercase outline-none focus:border-zinc-900"
                    />
                </div>

                <div>
                    <label>Chọn bộ đề:</label>
                    <select className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm uppercase outline-none focus:border-zinc-900" id="city" name="city">
                    <option value="">-- Chọn --</option>
                    <option value="hcm" selected>Khảo sát hàm số bậc 3</option>
                    <option value="hn">Hà Nội</option>
                    <option value="dn" disabled>Đà Nẵng (tạm hết)</option>
                    </select>
                </div>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                <button
                    type="button"
                    onClick={onClose}
                    className="cursor-pointer rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
                >
                    Hủy
                </button>
                <button
                    type="submit"
                    className="cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                >
                    Tạo lớp
                </button>
                </div>
            </form>
        </Modal>
    );
}

export default AddAssignmentModal;