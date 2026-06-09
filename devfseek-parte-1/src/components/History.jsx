import { useChatContext } from "../context/ChatContext";

function History() {
  const { state, dispatch } = useChatContext();

  return (
    <aside className="flex max-h-[360px] flex-col bg-slate-950 px-5 py-7 text-white lg:h-screen lg:max-h-screen">
      <div className="mb-10">
        <h2 className="text-3xl font-black tracking-tight">DevfSeek</h2>
        <p className="mt-2 text-sm text-slate-500">
          Memoria de conversación
        </p>
      </div>

      <div className="flex-1 overflow-y-auto">
        {state.history.length === 0 ? (
          <div className="max-w-[230px]">
            <p className="text-sm leading-7 text-slate-500">
              Tus consultas aparecerán aquí conforme converses con el modelo.
            </p>
          </div>
        ) : (
          <ul className="space-y-2">
            {state.history.map((item, index) => (
              <li key={`${item}-${index}`}>
                <button
                  type="button"
                  onClick={() =>
                    dispatch({
                      type: "SELECT_PROMPT",
                      payload: item,
                    })
                  }
                  className="w-full rounded-3xl bg-white/5 px-4 py-3 text-left text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
                >
                  {item.length > 72 ? `${item.slice(0, 72)}...` : item}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-8 space-y-3">
        <button
          type="button"
          onClick={() => dispatch({ type: "CLEAR_CHAT" })}
          className="w-full rounded-full bg-white px-4 py-3 text-sm font-black text-slate-950 transition hover:bg-violet-200"
        >
          Limpiar chat
        </button>

        <button
          type="button"
          onClick={() => dispatch({ type: "CLEAR_HISTORY" })}
          className="w-full rounded-full bg-white/10 px-4 py-3 text-sm font-bold text-white transition hover:bg-white/20"
        >
          Limpiar historial
        </button>
      </div>
    </aside>
  );
}

export default History;