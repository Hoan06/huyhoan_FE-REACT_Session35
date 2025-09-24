import "./App.css";
import Counter from "./features/counter/Counter";
import Random from "./features/counter/Random";
import LightDark from "./features/lightDark/LightDark";
import BlockWarp from "./features/block/BlockWarp";
import MenuSidebar from "./features/menu/MenuSidebar";
import LanguageSwitcher from "./features/language/LanguageSwitcher";
import UserList from "./features/postList/UserList";

function App() {
  return (
    <>
      <Counter></Counter>
      <Random></Random>
      <LightDark></LightDark>
      <BlockWarp></BlockWarp>
      <MenuSidebar></MenuSidebar>
      <LanguageSwitcher></LanguageSwitcher>
      <UserList></UserList>
    </>
  );
}

export default App;
