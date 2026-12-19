import { useEffect, useRef, useState } from "react";

export function useChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const inputRef = useRef(null);
  const launcherRef = useRef(null);
  const sequence = useRef(0);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (open) inputRef.current.focus({ preventScroll: true });
    else if (wasOpen.current) launcherRef.current.focus({ preventScroll: true });
    wasOpen.current = open;
  }, [open]);

  const send = (text) => {
    const value = text.trim().slice(0, 500);
    if (!value) return;
    setInput("");
    const id = ++sequence.current;
    setMessages((current) => [...current, { id, text: value }].slice(-40));
  };

  return { open, setOpen, input, setInput, messages, inputRef, launcherRef, send };
}
