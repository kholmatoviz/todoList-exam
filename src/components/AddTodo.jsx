import React, { useRef } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/Todo/todoSlice"
import toast from "react-hot-toast";

function AddTodo() {
  const inputRef = useRef();
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    const inputValue = inputRef.current.value.trim();

    if (inputValue) {
      dispatch(addTodo(inputValue));
      toast.success("Todo is created");
      inputRef.current.value = "";
    } else {
      toast.error("Todo is not valid");
    }
  };

  return (
    <div className="flex justify-center mt-10 mx-2">
      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-[400px] gap-5 sm:flex-nowrap flex-wrap"
      >
        <input
          ref={inputRef}
          type="text"
          placeholder="Add Todo"
          autoComplete="off"
          required
          className="input input-neutral w-[400px]"
        />
        <button
          type="submit"
          className="btn btn-info sm:w-auto w-full text-white"
        >
          Add Todo
        </button>
      </form>
    </div>
  );
}

export default AddTodo;
