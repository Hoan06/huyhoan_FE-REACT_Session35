import { useSelector, useDispatch } from "react-redux";
import { setEnglish, setVietnamese } from "./languageSlice";
import { Select } from "antd";
import type { RootState } from "../../store/store";

function LanguageSwitcher() {
  const lang = useSelector((state: RootState) => state.language.lang);
  const dispatch = useDispatch();

  return (
    <div style={{ marginBottom: "20px" }}>
      <Select
        value={lang === "en" ? "English" : "Vietnamese"}
        style={{ width: 150 }}
        onChange={(value) => {
          if (value === "English") dispatch(setEnglish());
          else dispatch(setVietnamese());
        }}
        options={[
          { value: "Vietnamese", label: "Vietnamese" },
          { value: "English", label: "English" },
        ]}
      />
      {lang === "en" ? "Rikkei Academy" : "Học viện Rikkei"}
    </div>
  );
}

export default LanguageSwitcher;
