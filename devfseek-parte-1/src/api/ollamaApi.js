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
    }),
  });

  const data = await response.json();

  console.log("Respuesta de Ollama:", data);

  if (!response.ok) {
    throw new Error("No se pudo obtener respuesta de Ollama.");
  }

  const content = data?.message?.content || data?.response || "";

  return content.trim() || "No se recibió respuesta del modelo.";
}