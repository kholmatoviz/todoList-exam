import React, { useState } from "react";
import { deleteTodo, editTodo } from "../features/Todo/todoSlice";
import { MdDoneOutline, MdDeleteOutline } from "react-icons/md"; 
import { BiArrowBack } from "react-icons/bi"; 
import { AiOutlineEdit } from "react-icons/ai";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";


function TodoList() {
  const todos = useSelector((state) => (state.todo.todoList));
  const dispatch = useDispatch();
  const [modal, setModal] = useState(false);
  const [selectedTodo, setSelectedTodo] = useState(null);
  const [edit, setEdit] = useState("");

  const handleEdit = (todo) => {
    setSelectedTodo(todo);
    setEdit(todo.text);
    setModal(true);
  };

  const handleSave = () => {
    if (edit.trim()) {
      dispatch(editTodo({ id: selectedTodo.id, text: edit.trim() }));
      toast.success("Todo is changed successfully!");
      setModal(false);
    } else {
      toast.error("Todo is not valid");
    }
  };

  const handleDelete = (id) => {
    dispatch(deleteTodo(id));
    toast.success("Todo is deleted");
  };

  return (
    <div className="w-full max-w-[1200px] mx-auto mt-10">
      <div className="mx-2">

        <ul className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="w-full rounded-md p-4 shadow-xl flex justify-between items-center hover:ml-5 duration-150"
            >
              <span className="text-[20px]">{todo.text}</span>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(todo)}
                  type="button"
                  className="btn btn-warning"
                >
                  <AiOutlineEdit />
                </button>
                <button
                  onClick={() => handleDelete(todo.id)}
                  type="button"
                  className="btn btn-error"
                >
                  <MdDeleteOutline />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
      {modal && (
        <div className="fixed inset-0 shadow-2xl bg-black/50 -mt-40 flex justify-center items-center z-20">
          <div className="bg-white p-6 rounded-md shadow-2xl w-full max-w-md flex flex-col gap-5">
            <input
              type="text"
              placeholder="Edit Todo"
              value={edit}
              onChange={(e) => setEdit(e.target.value)}
              className="input input-neutral w-[400px]"
              autoFocus
            />
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setModal(false)}
                className="btn btn-neutral"
              >
                <BiArrowBack />
              </button>
              <button
                onClick={handleSave}
                className="btn btn-accent"
              >
                <MdDoneOutline />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TodoList;
