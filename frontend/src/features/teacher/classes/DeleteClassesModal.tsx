import { ConfirmModal } from '../../../components/modal/ConfirmModal';

interface DeleteClassesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function DeleteClassesModal({ isOpen, onClose }: DeleteClassesModalProps) {
  const handleDelete = () => {
    onClose();
  };

  return (
    <ConfirmModal
      isOpen={isOpen}
      onClose={onClose}
      onConfirm={handleDelete}
      title="Xóa lớp học"
      confirmText="Xóa lớp"
    >
      <p>
        Bạn có chắc chắn muốn xóa lớp học này không?
      </p>
    </ConfirmModal>
  );
}

export default DeleteClassesModal;