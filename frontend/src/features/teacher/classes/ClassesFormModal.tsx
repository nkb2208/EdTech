import { useState, type FormEvent } from 'react';
import { classesApi } from '@/api/classes.api';
import { getApiErrorMessage } from '@/api/axios';
import Modal from '@/components/modal/Modal';
import { useAuthStore } from '@/stores/auth.store';
import type { ClassItem } from '@/types/classes.types';

interface ClassesFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated: (newClass: ClassItem) => void;
}

function ClassesFormModal({
  isOpen,
  onClose,
  onCreated,
}: ClassesFormModalProps) {
  const user = useAuthStore((state) => state.user);

  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [code, setCode] = useState('');
  const [capacity, setCapacity] = useState(40);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const resetForm = () => {
    setName('');
    setSubject('');
    setCode('');
    setCapacity(40);
    setError('');
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!user?.userId) {
      setError('Bạn cần đăng nhập để tạo lớp học.');
      return;
    }

    setIsSubmitting(true);
    try {
      const created = await classesApi.create({
        name: name.trim(),
        subject: subject.trim(),
        code: code.trim().toUpperCase(),
        capacity: Number(capacity),
        teacherId: user.userId,
      });
      onCreated(created);
      handleClose();
    } catch (err) {
      setError(
        getApiErrorMessage(err, 'Không thể tạo lớp học. Vui lòng thử lại.'),
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Tạo lớp học mới">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
            {error}
          </div>
        )}

        <div>
          <label className="mb-1 block text-sm font-medium text-zinc-700">
            Tên lớp
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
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
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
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
              required
              value={code}
              onChange={(e) => setCode(e.target.value)}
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
              required
              min={1}
              value={capacity}
              onChange={(e) => setCapacity(Number(e.target.value))}
              className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-900"
            />
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={handleClose}
            className="cursor-pointer rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
          >
            Hủy
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? 'Đang tạo...' : 'Tạo lớp'}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default ClassesFormModal;
