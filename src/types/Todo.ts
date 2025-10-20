export interface TodoItem {
  id: number;             // Mã định danh duy nhất cho todo
  title: string;          // Tiêu đề công việc
  description: string;    // Mô tả chi tiết công việc
  assigneeId: number;     // ID của người được giao nhiệm vụ
  deadline: Date;         // Hạn hoàn thành (kiểu Date)
  completed: boolean;     // Trạng thái hoàn thành
}

export interface TodoState {
  todos: TodoItem[];      // Mảng các công việc todo
}