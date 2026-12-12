import { Title } from "./App.styled.jsx";
import { EventList } from "./component/EventList/EventList.jsx";
import data from "./db.json";
function App() {
  return (
    <>
      <Title>24th Core Worlds Coalition Conference</Title>
      <EventList data={data} />
    </>
  );
}

export default App;
