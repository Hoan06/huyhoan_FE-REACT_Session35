import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import { decreament, increament, reset } from "./counterSlice";

export default function Counter() {
  const counter = useSelector((state: RootState) => state.counter.value);
  console.log(counter);
  const dispatch = useDispatch();
  return (
    <div>
      <div style={{ paddingLeft: "20px" }}>{counter}</div>
      <button
        onClick={() => {
          dispatch(decreament());
        }}
      >
        -
      </button>
      <button
        onClick={() => {
          dispatch(increament());
        }}
      >
        +
      </button>
      <button
        onClick={() => {
          dispatch(reset());
        }}
      >
        Reset
      </button>
    </div>
  );
}
