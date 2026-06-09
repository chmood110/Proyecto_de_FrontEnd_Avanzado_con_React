import { createContext, useContext, useReducer } from "react";

const ChatContext = createContext();

const initialState = {
  messages: [],
  history: [],
  selectedPrompt: "",
  loading: false,
  error: null,
};

function chatReducer(state, action) {
  switch (action.type) {
    case "ADD_USER_MESSAGE":
      return {
        ...state,
        messages: [...state.messages, action.payload],
        history: [action.payload.content, ...state.history],
        error: null,
      };

    case "ADD_ASSISTANT_MESSAGE":
      return {
        ...state,
        messages: [...state.messages, action.payload],
      };

    case "SET_LOADING":
      return {
        ...state,
        loading: action.payload,
      };

    case "SET_ERROR":
      return {
        ...state,
        error: action.payload,
      };

    case "SELECT_PROMPT":
      return {
        ...state,
        selectedPrompt: action.payload,
      };

    case "CLEAR_CHAT":
      return {
        ...state,
        messages: [],
        error: null,
      };

    case "CLEAR_HISTORY":
      return {
        ...state,
        history: [],
        selectedPrompt: "",
      };

    default:
      return state;
  }
}

export function ChatProvider({ children }) {
  const [state, dispatch] = useReducer(chatReducer, initialState);

  return (
    <ChatContext.Provider value={{ state, dispatch }}>
      {children}
    </ChatContext.Provider>
  );
}

export function useChatContext() {
  const context = useContext(ChatContext);

  if (!context) {
    throw new Error("useChatContext debe usarse dentro de ChatProvider");
  }

  return context;
}
