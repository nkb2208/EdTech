import Modal from "@/components/modal/Modal";

interface EditClassesFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function EditClassesFormModal({ isOpen, onClose }: EditClassesFormModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Chỉnh sửa lớp học">
      <form className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-zinc-700">
            Tên lớp
          </label>
          <input
            type="text"
            placeholder="VD: Toán học 12A1"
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
            <label className="mb-1 block text-sm font-medium text-zinc-700">
              Sĩ số tối đa
            </label>
            <input
              type="number"
              min={1}
              defaultValue={40}
              className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-900"
            />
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

export default EditClassesFormModal;