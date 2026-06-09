import { useChatContext } from "../context/ChatContext";

function MessageList() {
  const { state } = useChatContext();

  if (state.messages.length === 0) {
    return (
      <div className="mx-auto flex min-h-[45vh] max-w-4xl items-center">
        <div className="max-w-2xl">
          <span className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-full bg-slate-950 text-2xl text-white shadow-xl shadow-slate-300">
            ✦
          </span>

          <h2 className="text-5xl font-black leading-tight tracking-tight text-slate-950">
            Pregunta algo.
            <br />
            Tu modelo local responde.
          </h2>

          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
            Escribe una consulta y conversa con DeepSeek R1 ejecutándose en tu
            computadora mediante Ollama.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full bg-white/70 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm shadow-slate-300/40">
              React
            </span>

            <span className="rounded-full bg-white/70 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm shadow-slate-300/40">
              Ollama
            </span>

            <span className="rounded-full bg-white/70 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm shadow-slate-300/40">
              DeepSeek R1
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6">
      {state.messages.map((message, index) => {
        const isUser = message.role === "user";

        return (
          <article
            key={index}
            className={`flex ${isUser ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[82%] px-6 py-5 shadow-lg ${
                isUser
                  ? "rounded-[2rem_2rem_0.4rem_2rem] bg-slate-950 text-white shadow-slate-400/30"
                  : "rounded-[2rem_2rem_2rem_0.4rem] bg-white/80 text-slate-800 shadow-slate-300/50 backdrop-blur"
              }`}
            >
              <p
                className={`mb-2 text-xs font-black uppercase tracking-[0.22em] ${
                  isUser ? "text-violet-200" : "text-violet-700"
                }`}
              >
                {isUser ? "Tú" : "DeepSeek R1"}
              </p>

              <p className="whitespace-pre-wrap text-base leading-8">
                {message.content}
              </p>
            </div>
          </article>
        );
      })}

      {state.loading && (
        <article className="flex justify-start">
          <div className="rounded-[2rem_2rem_2rem_0.4rem] bg-white/80 px-6 py-5 text-slate-600 shadow-lg shadow-slate-300/50 backdrop-blur">
            DeepSeek R1 está escribiendo...
          </div>
        </article>
      )}

      {state.error && (
        <div className="rounded-3xl bg-red-100 px-6 py-4 text-red-700 shadow-sm">
          {state.error}
        </div>
      )}
    </div>
  );
}

export default MessageList;