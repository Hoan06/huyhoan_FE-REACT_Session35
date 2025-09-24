import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import { change } from "./lightDarkSlice";

export default function LightDark() {
  const style = useSelector((state: RootState) => state.lightDark.value);
  const dispatch = useDispatch();
  return (
    <div>
      <div
        style={{ backgroundColor: `${style}`, width: "100vh", height: "64px" }}
      >
        <button
          onClick={() => {
            dispatch(change());
          }}
        >
          Change Style Color
        </button>
      </div>
    </div>
  );
}
