import { ConfirmModal } from '../../../components/modal/ConfirmModal';

interface DeleteQuestionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function DeleteQuestionModal({ isOpen, onClose }: DeleteQuestionModalProps) {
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

export default DeleteQuestionModal;