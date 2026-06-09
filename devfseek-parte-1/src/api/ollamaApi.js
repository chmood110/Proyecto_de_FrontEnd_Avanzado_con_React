export async function sendMessageToOllama(messages) {
  const response = await fetch("/api/ollama/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "deepseek-r1:1.5b",
      messages,
      stream: false,
      think: false,
    }),
  });

  if (!response.ok) {
    throw new Error("No se pudo obtener respuesta de Ollama.");
  }

  const data = await response.json();

  return data.message?.content || "No se recibió respuesta del modelo.";
}
