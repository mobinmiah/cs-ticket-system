import "./App.css";
import TicketContent from "./components/TicketContent/TicketContent";
import CounterDisplay from "./components/CounterDisplay/CounterDisplay";
import Navbar from "./components/Navbar/Navbar";
import Task from "./components/Task/Task";
import { Suspense, useState } from "react";
import Footer from "./components/Footer/Footer";

const fetchTickets = async () => {
  const res = await fetch("/tickets.json");
  return res.json();
};
const ticketPromise = fetchTickets();

function App() {
  const [count, setCount] = useState(0);
  const [resCount, setResCount] = useState(0);
  const [task, setTask] = useState(false);
  const [resolved, setResolved] = useState(false);
  const [inProgress, setInProgress] = useState([]);

  const handleInProgress = (t) => {
    const filteredTickets = inProgress.filter((tkt) => tkt.id !== t.id);
    setInProgress(filteredTickets);
    // filteredTickets.map((tikt) => console.log(tikt));
    setResolved(t);
  };

  return (
    <>
      <Navbar></Navbar>
      <CounterDisplay resCount={resCount} count={count}></CounterDisplay>

      <div className="primary-width grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-8">
        <div className="col-span-2  gap-5">
          <Suspense
            fallback={
              <span className="loading loading-spinner loading-xl"></span>
            }
          >
            <TicketContent
              ticketPromise={ticketPromise}
              count={count}
              setCount={setCount}
              inProgress={inProgress}
              setInProgress={setInProgress}
              task={task}
              setTask={setTask}
              handleInProgress={handleInProgress}
              // removeTicket={removeTicket}
              // availableTickets={availableTickets}
            ></TicketContent>
          </Suspense>
        </div>
        <div>
          <Task
            ticketPromise={ticketPromise}
            count={count}
            setCount={setCount}
            resCount={resCount}
            setResCount={setResCount}
            task={task}
            setTask={setTask}
            resolved={resolved}
            setResolved={setResolved}
            inProgress={inProgress}
            setInProgress={setInProgress}
            handleInProgress={handleInProgress}
          ></Task>
        </div>
      </div>

      <Footer></Footer>
      
    </>
  );
}

export default App;
