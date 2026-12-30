import { useState } from 'react';
import { classesApi } from '@/api/classes.api';
import { getApiErrorMessage } from '@/api/axios';
import { ConfirmModal } from '@/components/modal/ConfirmModal';
import type { ClassItem } from '@/types/classes.types';

interface DeleteClassesModalProps {
  isOpen: boolean;
  classItem: ClassItem | null;
  onClose: () => void;
  onDeleted: (deletedId: string) => void;
}

function DeleteClassesModal({
  isOpen,
  classItem,
  onClose,
  onDeleted,
}: DeleteClassesModalProps) {
  const [error, setError] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const handleClose = () => {
    setError('');
    onClose();
  };

  const handleDelete = async () => {
    if (!classItem || isDeleting) return;

    setError('');
    setIsDeleting(true);
    try {
      await classesApi.remove(classItem.name);
      onDeleted(classItem._id);
      handleClose();
    } catch (err) {
      setError(
        getApiErrorMessage(err, 'Không thể xóa lớp học. Vui lòng thử lại.'),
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
      title="Xóa lớp học"
      confirmText={isDeleting ? 'Đang xóa...' : 'Xóa lớp'}
    >
      <p>
        Bạn có chắc chắn muốn xóa lớp học{' '}
        <span className="font-semibold text-zinc-900">{classItem?.name}</span>{' '}
        không?
      </p>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </ConfirmModal>
  );
}

export default DeleteClassesModal;
