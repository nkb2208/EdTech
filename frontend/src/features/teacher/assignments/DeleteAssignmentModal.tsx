import { useState } from 'react';
import { classesApi } from '@/api/classes.api';
import { getApiErrorMessage } from '@/api/axios';
import { ConfirmModal } from '@/components/modal/ConfirmModal';
import type { Assignment } from '@/types/assignment.types';

interface DeleteAssignmentModalProps {
  isOpen: boolean;
  assignment: Assignment | null;
  onClose: () => void;
  onDeleted: (deletedId: string) => void;
}

function DeleteAssignmentModal({
  isOpen,
  assignment,
  onClose,
  onDeleted,
}: DeleteAssignmentModalProps) {
  const [error, setError] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const handleClose = () => {
    setError('');
    onClose();
  };

  const handleDelete = async () => {
    if (!assignment || isDeleting) return;

    setError('');
    setIsDeleting(true);
    try {
      await classesApi.remove(assignment.title);
      onDeleted(assignment._id);
      handleClose();
    } catch (err) {
      setError(
        getApiErrorMessage(err, 'Không thể xóa bài tập. Vui lòng thử lại.'),
      );
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <ConfirmModal
      isOpen={isOpen}
      onClose={handleClose}
      onConfirm={handleDelete}
      title="Xóa bài tập"
      confirmText={isDeleting ? 'Đang xóa...' : 'Xóa bài tập'}
    >
      <p>
        Bạn có chắc chắn muốn xóa bài tập{' '}
        <span className="font-semibold text-zinc-900">{assignment?.title}</span>{' '}
        không?
      </p>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </ConfirmModal>
  );
}

export default DeleteAssignmentModal;
