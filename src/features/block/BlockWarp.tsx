import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import { row } from "./blockSlice";

export default function BlockWarp() {
  const style = useSelector((state: RootState) => state.row.value);
  const dispatch = useDispatch();
  return (
    <div>
      <div
        style={{
          display: `${style}`,
        }}
      >
        <div
          style={{
            backgroundColor: "red",
            width: "100px",
            height: "30px",
            marginBottom: "10px",
            marginRight: "10px",
          }}
        >
          1
        </div>
        <div
          style={{
            backgroundColor: "red",
            width: "100px",
            height: "30px",
            marginBottom: "10px",
            marginRight: "10px",
          }}
        >
          2
        </div>
        <div
          style={{
            backgroundColor: "red",
            width: "100px",
            height: "30px",
            marginBottom: "10px",
            marginRight: "10px",
          }}
        >
          3
        </div>
        <div
          style={{
            backgroundColor: "red",
            width: "100px",
            height: "30px",
            marginBottom: "10px",
            marginRight: "10px",
          }}
        >
          4
        </div>
      </div>
      <button
        onClick={() => {
          dispatch(row());
        }}
      >
        {style === "column" ? "Grid Mode" : "List Mode"}
      </button>
    </div>
  );
}
