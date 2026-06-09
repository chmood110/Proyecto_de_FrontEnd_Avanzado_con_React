import ChatForm from "./components/ChatForm";
import History from "./components/History";
import MessageList from "./components/MessageList";

function App() {
  return (
    <main className="min-h-screen bg-[#f4f1ea] text-slate-950">
      <section className="grid min-h-screen grid-cols-1 lg:grid-cols-[320px_1fr]">
        <History />

        <div className="flex min-h-screen flex-col bg-[radial-gradient(circle_at_top_left,_#fff7ed,_#f4f1ea_35%,_#ebe5da_100%)]">


          <section className="flex-1 overflow-y-auto px-5 pb-6 lg:px-8">
            <MessageList />
          </section>

          <footer className="px-5 pb-6 lg:px-8">
            <ChatForm />
          </footer>
        </div>
      </section>
    </main>
  );
}

export default App;