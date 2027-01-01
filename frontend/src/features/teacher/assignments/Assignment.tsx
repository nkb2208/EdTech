import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { assignmentApi } from '@/api/assignment.api';
import { classesApi } from '@/api/classes.api';
import { questionSetsApi } from '@/api/question-set.api';
import type {
  Assignment,
  Assignment as AssignmentItem,
  AssignmentStatus,
} from '@/types/assignment.types';
import type { ClassItem } from '@/types/classes.types';
import type { QuestionSetItem } from '@/types/question-set.types';
import AddAssignmentModal from './AddAssignmentModal';
import DeleteAssignmentModal from './DeleteAssignmentModal';

const STATUS_LABEL: Record<AssignmentStatus, { text: string; style: string }> = {
  DRAFT: { text: 'Bản nháp', style: 'bg-gray-100 text-gray-600' },
  PUBLISHED: { text: 'Đã giao', style: 'bg-blue-100 text-blue-600' },
  CLOSED: { text: 'Đã đóng', style: 'bg-red-100 text-red-600' },
};

function Assignment() {
  const navigate = useNavigate();
  const [isOpenDelete, setIsOpenDelete] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null> (null);

  const [isOpenAdd, setIsOpenAdd] = useState(false);
  const [assignments, setAssignments] = useState<AssignmentItem[]>([]);
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [questionSets, setQuestionSets] = useState<QuestionSetItem[]>([]);
  const [selectedClassId, setSelectedClassId] = useState<string>('ALL');

  useEffect(() => {
    const loadData = async () => {
      try {
        const [assignmentData, classData, questionSetData] = await Promise.all([
          assignmentApi.getAll(),
          classesApi.getAll(),
          questionSetsApi.getAll(),
        ]);
        setAssignments(assignmentData);
        setClasses(classData);
        setQuestionSets(questionSetData);
      } catch (error) {
        console.error('Lỗi lấy danh sách bài tập:', error);
      }
    };

    void loadData();
  }, []);

  const handleCreated = (newAssignment: AssignmentItem) => {
    setAssignments((prev) => [newAssignment, ...prev]);
  };

  const getClassName = (classId: string) => {
    return classes.find((cls) => cls._id === classId)?.name ?? 'Chưa rõ lớp';
  };

  const getQuestionSetTitle = (questionSetId?: string) => {
    if (!questionSetId) return null;
    return questionSets.find((set) => set._id === questionSetId)?.title ?? null;
  };

  const filteredAssignments =
    selectedClassId === 'ALL'
      ? assignments
      : assignments.filter((item) => item.classId === selectedClassId);

  const handleDelete = (deletedId:string)=>{
    
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-1">
        <div className="flex flex-col gap-1">
          <p className="text-base font-semibold">Trung tâm AI Chấm bài</p>
          <p className="text-sm text-gray-500">
            Tự động phân tích, chấm điểm và phản hồi bài làm.
          </p>
        </div>

        <button
          onClick={() => setIsOpenAdd(true)}
          className="cursor-pointer flex items-center gap-1 justify-center bg-blue-600 p-2 pr-3 pl-3 rounded-sm text-white text-sm"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Giao bài tập
        </button>
      </div>

      <div className="flex items-center gap-4 mt-4 flex-wrap">
        <button
          onClick={() => setSelectedClassId('ALL')}
          className={`cursor-pointer font-semibold pb-1 ${
            selectedClassId === 'ALL'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Tất cả lớp
        </button>
        {classes.map((cls) => (
          <button
            key={cls._id}
            onClick={() => setSelectedClassId(cls._id)}
            className={`cursor-pointer font-semibold pb-1 ${
              selectedClassId === cls._id
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {cls.name}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto rounded-lg border border-zinc-200 bg-white mt-4">
        <table className="text-left border-collapse w-full">
          <thead className="text-sm border-b">
            <tr>
              <th className="px-4 py-3">Bài tập</th>
              <th className="px-4 py-3">Hạn nộp</th>
              <th className="px-4 py-3">Thang điểm</th>
              <th className="px-4 py-3">Trạng thái</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>

          <tbody>
            {filteredAssignments.map((item) => {
              const badge = STATUS_LABEL[item.status] ?? STATUS_LABEL.PUBLISHED;
              const questionSetTitle = getQuestionSetTitle(item.questionSetId);

              return (
                <tr
                  key={item._id}
                  onClick={() => {
                    navigate('list');
                  }}
                  className="text-sm border-t hover:bg-gray-50 cursor-pointer"
                >
                  <td className="px-4 py-3">
                    <p className="text-base font-semibold">{item.title}</p>
                    <div className="flex flex-wrap items-center gap-1.5 mt-1">
                      <p className="w-fit bg-gray-100 p-1 pr-2 pl-2 rounded-sm text-xs">
                        {getClassName(item.classId)}
                      </p>
                      {questionSetTitle && (
                        <p className="w-fit bg-purple-100 text-purple-700 p-1 pr-2 pl-2 rounded-sm text-xs">
                          Bộ đề: {questionSetTitle}
                        </p>
                      )}
                      {item.questionFiles?.length > 0 && (
                        <a
                          href={item.questionFiles[0].url}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="w-fit bg-emerald-100 text-emerald-700 p-1 pr-2 pl-2 rounded-sm text-xs hover:underline"
                        >
                          {item.questionFiles.length} file đề
                        </a>
                      )}
                    </div>
                  </td>

                  <td className="px-4 py-3">
                    {new Date(item.dueDate).toLocaleString('vi-VN', {
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </td>

                  <td className="px-4 py-3">{item.score} điểm</td>

                  <td className="px-4 py-3">
                    <p
                      className={`text-xs p-1 pr-2 pl-2 w-fit rounded-sm ${badge.style}`}
                    >
                      {badge.text}
                    </p>
                  </td>

                  <td className="px-4 py-3">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </td>
                </tr>
              );
            })}

            {filteredAssignments.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-8 text-center text-sm text-gray-500"
                >
                  Chưa có bài tập nào.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      <AddAssignmentModal
        isOpen={isOpenAdd}
        classes={classes}
        questionSets={questionSets}
        onClose={() => setIsOpenAdd(false)}
        onCreated={handleCreated}
      />

      <DeleteAssignmentModal isOpen= {isOpenDelete} assignment={selectedAssignment} onClose={()=> setIsOpenDelete(false)} onDeleted={handleDelete}/>
    </div>
  );
}

export default Assignment;
