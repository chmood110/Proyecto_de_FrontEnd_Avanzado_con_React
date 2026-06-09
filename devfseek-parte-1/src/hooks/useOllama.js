import { sendMessageToOllama } from "../api/ollamaApi";
import { useChatContext } from "../context/ChatContext";

export function useOllama() {
  const { state, dispatch } = useChatContext();

  async function sendPrompt(prompt) {
    const userMessage = {
      role: "user",
      content: prompt,
    };

    dispatch({
      type: "ADD_USER_MESSAGE",
      payload: userMessage,
    });

    dispatch({
      type: "SET_LOADING",
      payload: true,
    });

    dispatch({
      type: "SET_ERROR",
      payload: null,
    });

    try {
      const updatedMessages = [...state.messages, userMessage];

      const assistantResponse = await sendMessageToOllama(updatedMessages);

      const assistantMessage = {
        role: "assistant",
        content: assistantResponse,
      };

      dispatch({
        type: "ADD_ASSISTANT_MESSAGE",
        payload: assistantMessage,
      });
    } catch (error) {
      dispatch({
        type: "SET_ERROR",
        payload:
          "No se pudo conectar con Ollama. Verifica que el servicio esté activo y que el modelo deepseek-r1:1.5b esté instalado.",
      });
    } finally {
      dispatch({
        type: "SET_LOADING",
        payload: false,
      });
    }
  }

  return {
    sendPrompt,
    loading: state.loading,
    error: state.error,
  };
}
