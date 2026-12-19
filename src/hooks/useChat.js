import { useEffect, useRef, useState } from "react";
import { answer } from "../lib/chat.js";

export function useChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [unread, setUnread] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 0,
      author: "assistant",
      text: "Здравствуйте! Я помощник магазина. Подскажу, где найти товар, как оформить заказ и как использовать бонусы. С чего начнём?",
    },
  ]);
  const inputRef = useRef(null),
    launcherRef = useRef(null),
    timer = useRef(null),
    sequence = useRef(0),
    isOpen = useRef(false),
    wasOpen = useRef(false),
    sending = useRef(false);
  useEffect(() => {
    isOpen.current = open;
    if (open) {
      inputRef.current.focus({ preventScroll: true });
      setUnread(false);
    } else if (wasOpen.current)
      launcherRef.current.focus({ preventScroll: true });
    wasOpen.current = open;
  }, [open]);
  useEffect(() => () => clearTimeout(timer.current), []);
  const send = (text) => {
    const value = text.trim().slice(0, 500);
    if (!value || sending.current) return;
    sending.current = true;
    setBusy(true);
    setInput("");
    const id = ++sequence.current;
    setMessages((current) =>
      [...current, { id, author: "user", text: value }].slice(-40),
    );
    timer.current = setTimeout(() => {
      const reply = answer(value),
        id = ++sequence.current;
      setMessages((current) =>
        [...current, { id, author: "assistant", ...reply }].slice(-40),
      );
      sending.current = false;
      setBusy(false);
      if (!isOpen.current) setUnread(true);
    }, 850);
  };
  return {
    open,
    setOpen,
    input,
    setInput,
    busy,
    unread,
    messages,
    inputRef,
    launcherRef,
    send,
  };
}
