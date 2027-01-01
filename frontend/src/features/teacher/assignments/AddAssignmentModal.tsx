import { useState, type ChangeEvent, type FormEvent } from 'react';
import { assignmentApi } from '@/api/assignment.api';
import { getApiErrorMessage } from '@/api/axios';
import { uploadApi } from '@/api/upload.api';
import Modal from '@/components/modal/Modal';
import { useAuthStore } from '@/stores/auth.store';
import type {
  Assignment,
  AssignmentStatus,
} from '@/types/assignment.types';
import type { ClassItem } from '@/types/classes.types';
import type { QuestionSetItem } from '@/types/question-set.types';

type SourceMode = 'QUESTION_SET' | 'UPLOAD';

interface AddAssignmentModalProps {
  isOpen: boolean;
  classes: ClassItem[];
  questionSets: QuestionSetItem[];
  onClose: () => void;
  onCreated: (newAssignment: Assignment) => void;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function AddAssignmentModal({
  isOpen,
  classes,
  questionSets,
  onClose,
  onCreated,
}: AddAssignmentModalProps) {
  const user = useAuthStore((state) => state.user);

  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [classId, setClassId] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [score, setScore] = useState(10);
  const [status, setStatus] = useState<AssignmentStatus>('PUBLISHED');

  const [sourceMode, setSourceMode] = useState<SourceMode>('QUESTION_SET');
  const [questionSetId, setQuestionSetId] = useState('');
  const [questionFiles, setQuestionFiles] = useState<File[]>([]);
  const [answerKeyText, setAnswerKeyText] = useState('');
  const [answerKeyFiles, setAnswerKeyFiles] = useState<File[]>([]);

  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const resetForm = () => {
    setTitle('');
    setDesc('');
    setClassId('');
    setDueDate('');
    setScore(10);
    setStatus('PUBLISHED');
    setSourceMode('QUESTION_SET');
    setQuestionSetId('');
    setQuestionFiles([]);
    setAnswerKeyText('');
    setAnswerKeyFiles([]);
    setError('');
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleAddFiles = (
    e: ChangeEvent<HTMLInputElement>,
    setter: React.Dispatch<React.SetStateAction<File[]>>,
  ) => {
    const selected = Array.from(e.target.files ?? []);
    if (selected.length > 0) {
      setter((prev) => [...prev, ...selected]);
    }
    e.target.value = '';
  };

  const handleRemoveFile = (
    index: number,
    setter: React.Dispatch<React.SetStateAction<File[]>>,
  ) => {
    setter((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!user?.userId) {
      setError('Bạn cần đăng nhập để giao bài tập.');
      return;
    }

    if (!classId) {
      setError('Vui lòng chọn lớp học.');
      return;
    }

    const parsedDueDate = new Date(dueDate);
    if (!dueDate || Number.isNaN(parsedDueDate.getTime())) {
      setError('Vui lòng chọn hạn nộp hợp lệ.');
      return;
    }

    if (parsedDueDate.getTime() <= Date.now()) {
      setError('Hạn nộp phải lớn hơn thời điểm hiện tại.');
      return;
    }

    if (sourceMode === 'QUESTION_SET' && !questionSetId) {
      setError('Vui lòng chọn một bộ đề từ ngân hàng đề.');
      return;
    }

    if (sourceMode === 'UPLOAD' && questionFiles.length === 0) {
      setError('Vui lòng tải lên ít nhất 1 file đề bài.');
      return;
    }

    setIsSubmitting(true);
    try {
      let uploadedQuestionFiles;
      let uploadedAnswerFiles;

      if (sourceMode === 'UPLOAD') {
        uploadedQuestionFiles = await uploadApi.uploadFiles(questionFiles);

        if (answerKeyFiles.length > 0) {
          uploadedAnswerFiles = await uploadApi.uploadFiles(answerKeyFiles);
        }
      }

      const trimmedAnswerText = answerKeyText.trim();
      const hasAnswerKey =
        sourceMode === 'UPLOAD' &&
        (trimmedAnswerText.length > 0 ||
          (uploadedAnswerFiles && uploadedAnswerFiles.length > 0));

      const created = await assignmentApi.create({
        title: title.trim(),
        description: desc.trim() || undefined,
        classId,
        teacherId: user.userId,
        dueDate: parsedDueDate.toISOString(),
        score: Number(score),
        status,
        questionSetId:
          sourceMode === 'QUESTION_SET' ? questionSetId : undefined,
        questionFiles:
          sourceMode === 'UPLOAD' ? uploadedQuestionFiles : undefined,
        answerKey: hasAnswerKey
          ? {
              text: trimmedAnswerText || undefined,
              files: uploadedAnswerFiles,
            }
          : undefined,
      });
      onCreated(created);
      handleClose();
    } catch (err) {
      setError(
        getApiErrorMessage(err, 'Không thể tạo bài tập. Vui lòng thử lại.'),
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Giao bài tập mới">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
            {error}
          </div>
        )}

        <div>
          <label className="mb-1 block text-sm font-medium text-zinc-700">
            Tên bài tập
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="VD: Khảo sát hàm số bậc 3"
            className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-900"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-zinc-700">
            Hướng dẫn / Mô tả
          </label>
          <textarea
            rows={2}
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="Yêu cầu làm bài, lưu ý cho học sinh..."
            className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-900"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-zinc-700">
            Lớp học
          </label>
          <select
            required
            value={classId}
            onChange={(e) => setClassId(e.target.value)}
            className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:border-zinc-900"
          >
            <option value="">-- Chọn lớp học --</option>
            {classes.map((cls) => (
              <option key={cls._id} value={cls._id}>
                {cls.name} ({cls.code})
              </option>
            ))}
          </select>
        </div>

        {/* Source mode switch */}
        <div>
          <label className="mb-2 block text-sm font-medium text-zinc-700">
            Nguồn đề bài
          </label>
          <div className="grid grid-cols-2 gap-2 rounded-lg bg-zinc-100 p-1">
            <button
              type="button"
              onClick={() => setSourceMode('QUESTION_SET')}
              className={`cursor-pointer rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                sourceMode === 'QUESTION_SET'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              Từ ngân hàng đề
            </button>
            <button
              type="button"
              onClick={() => setSourceMode('UPLOAD')}
              className={`cursor-pointer rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                sourceMode === 'UPLOAD'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              Tải đề lên
            </button>
          </div>
        </div>

        {sourceMode === 'QUESTION_SET' ? (
          <div className="space-y-2 rounded-lg border border-zinc-200 bg-zinc-50 p-3">
            <label className="block text-sm font-medium text-zinc-700">
              Chọn bộ đề
            </label>
            <select
              value={questionSetId}
              onChange={(e) => setQuestionSetId(e.target.value)}
              className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:border-zinc-900"
            >
              <option value="">-- Chọn bộ đề --</option>
              {questionSets.map((set) => (
                <option key={set._id} value={set._id}>
                  {set.title} — {set.subject} ({set.questions.length} câu)
                </option>
              ))}
            </select>
            <p className="text-xs text-zinc-500">
              {questionSets.length === 0
                ? 'Chưa có bộ đề nào trong ngân hàng đề. Hãy tạo bộ đề trước hoặc chuyển sang tab "Tải đề lên".'
                : 'Đáp án và lời giải mẫu sẽ lấy tự động từ từng câu hỏi trong bộ đề.'}
            </p>
          </div>
        ) : (
          <div className="space-y-3 rounded-lg border border-zinc-200 bg-zinc-50 p-3">
            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700">
                File đề bài <span className="text-red-500">*</span>
              </label>
              <input
                type="file"
                multiple
                accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.webp,.txt"
                onChange={(e) => handleAddFiles(e, setQuestionFiles)}
                className="block w-full text-sm text-zinc-600 file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-blue-600 file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-white hover:file:bg-blue-700"
              />
              {questionFiles.length > 0 && (
                <ul className="mt-2 space-y-1">
                  {questionFiles.map((file, idx) => (
                    <li
                      key={`${file.name}-${idx}`}
                      className="flex items-center justify-between rounded-md bg-white px-2.5 py-1.5 text-xs border border-zinc-200"
                    >
                      <span className="truncate pr-2">
                        {file.name} ({formatFileSize(file.size)})
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveFile(idx, setQuestionFiles)}
                        className="cursor-pointer text-red-500 hover:text-red-700"
                      >
                        Xóa
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700">
                Đáp án / Lời giải mẫu{' '}
                <span className="text-xs font-normal text-zinc-500">
                  (ẩn với học sinh, dùng để chấm bài)
                </span>
              </label>
              <textarea
                rows={3}
                value={answerKeyText}
                onChange={(e) => setAnswerKeyText(e.target.value)}
                placeholder="Nhập đáp án, barem chấm điểm hoặc lời giải chi tiết..."
                className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:border-zinc-900"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700">
                File đáp án / lời giải{' '}
                <span className="text-xs font-normal text-zinc-500">
                  (tùy chọn)
                </span>
              </label>
              <input
                type="file"
                multiple
                accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.webp,.txt"
                onChange={(e) => handleAddFiles(e, setAnswerKeyFiles)}
                className="block w-full text-sm text-zinc-600 file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-zinc-700 file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-white hover:file:bg-zinc-800"
              />
              {answerKeyFiles.length > 0 && (
                <ul className="mt-2 space-y-1">
                  {answerKeyFiles.map((file, idx) => (
                    <li
                      key={`${file.name}-${idx}`}
                      className="flex items-center justify-between rounded-md bg-white px-2.5 py-1.5 text-xs border border-zinc-200"
                    >
                      <span className="truncate pr-2">
                        {file.name} ({formatFileSize(file.size)})
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveFile(idx, setAnswerKeyFiles)}
                        className="cursor-pointer text-red-500 hover:text-red-700"
                      >
                        Xóa
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700">
              Hạn nộp
            </label>
            <input
              type="datetime-local"
              required
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-900"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700">
              Thang điểm
            </label>
            <input
              type="number"
              required
              min={1}
              max={10}
              value={score}
              onChange={(e) => setScore(Number(e.target.value))}
              className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-900"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-zinc-700">
            Trạng thái
          </label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as AssignmentStatus)}
            className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:border-zinc-900"
          >
            <option value="PUBLISHED">Giao ngay cho học sinh</option>
            <option value="DRAFT">Lưu nháp</option>
          </select>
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
            {isSubmitting
              ? 'Đang xử lý...'
              : status === 'PUBLISHED'
                ? 'Giao bài'
                : 'Lưu nháp'}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default AddAssignmentModal;
