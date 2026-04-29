export interface Todo {
  id: string; // Guid from backend will be serialized as string
  title: string;
  completed: boolean;
}
