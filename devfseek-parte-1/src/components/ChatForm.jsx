import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useOllama } from "../hooks/useOllama";
import { useChatContext } from "../context/ChatContext";

function ChatForm() {
  const { sendPrompt, loading } = useOllama();
  const { state } = useChatContext();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      prompt: "",
    },
  });

  useEffect(() => {
    if (state.selectedPrompt) {
      setValue("prompt", state.selectedPrompt);
    }
  }, [state.selectedPrompt, setValue]);

  const onSubmit = async (data) => {
    await sendPrompt(data.prompt);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mx-auto max-w-4xl">
      <div className="rounded-[2rem] bg-white/85 p-3 shadow-2xl shadow-slate-400/30 backdrop-blur">
        <textarea
          rows="3"
          placeholder="Escribe tu mensaje..."
          className="w-full resize-none bg-transparent px-5 py-4 text-base text-slate-900 outline-none placeholder:text-slate-400"
          {...register("prompt", {
            required: "El mensaje no puede estar vacío.",
            minLength: {
              value: 3,
              message: "El mensaje debe tener al menos 3 caracteres.",
            },
          })}
        />

        <div className="flex items-center justify-between px-3 pb-1">
          <p className="text-xs font-medium text-slate-400">
            deepseek-r1:1.5b · ejecución local
          </p>

          <button
            type="submit"
            disabled={loading}
            className="rounded-full bg-slate-950 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-slate-400/40 transition hover:-translate-y-0.5 hover:bg-violet-700 disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            {loading ? "Generando" : "Enviar"}
          </button>
        </div>
      </div>

      {errors.prompt && (
        <p className="mt-3 pl-4 text-sm font-medium text-red-600">
          {errors.prompt.message}
        </p>
      )}
    </form>
  );
}

export default ChatForm;