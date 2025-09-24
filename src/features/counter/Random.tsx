import { useDispatch, useSelector } from "react-redux";
import { random } from "./randomSlice";
import type { RootState } from "../../store/store";

export default function Random() {
  const numbers = useSelector((state: RootState) => state.random.value);
  const dispatch = useDispatch();
  return (
    <div>
      <div>
        List number [
        {numbers.map((num, index) => {
          if (index === numbers.length - 1) {
            return `${num}`;
          } else {
            return `${num},`;
          }
        })}
        ]
      </div>
      <button
        onClick={() => {
          dispatch(random());
        }}
      >
        Random number
      </button>
    </div>
  );
}
