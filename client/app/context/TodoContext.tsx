import {
  useContext,
  useState,
  createContext,
  ReactNode,
  useEffect,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

//create type for todo

export type Todo = {
  id: string;
  title: string;
  description?: string;
  isCompleted: boolean;
  createdAt: Date;
};

//create type for context
//We are mentioning the type here so that TS knows the blueprint or the contract in which the Contex's internals should accept the values
type TodoContextType = {
  todos: Todo[];
  addTodo: (title: string, description?: string) => void;
  toggleTodo: (id: string) => void;
};

const TodoContext = createContext<TodoContextType | null>(null);

export function useTodos() {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error("usetodos should be inside a  provider");
  }
  return context;
}

export function TodoProvider({ children }: { children: ReactNode }) {
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    AsyncStorage.getItem("todos").then((data) => {
      if (data) {
        const parsed: Todo[] = JSON.parse(data);
        setTodos(parsed);
      }
    });
  }, []);

  useEffect(() => {
    AsyncStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);
  const addTodo = (title: string, description?: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      title: title.trim(),
      description: description?.trim(),
      isCompleted: false,
      createdAt: new Date(),
    };
    setTodos((prev) => [...prev, newTodo]);
  };
  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
      )
    );
  };
  return (
    <TodoContext.Provider value={{ todos, addTodo, toggleTodo }}>
      {children}
    </TodoContext.Provider>
  );
}
