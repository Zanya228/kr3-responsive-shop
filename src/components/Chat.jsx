import { useEffect, useRef } from "react";
import { useChat } from "../hooks/useChat.js";

function ChatMessages({ messages, open }) {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    node.scrollTop = node.scrollHeight;
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      node.querySelector(".chat-message:last-of-type")?.animate(
        [
          { opacity: 0, transform: "translateY(10px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 250, easing: "ease-out" },
      );
  }, [messages, open]);
  return (
    <div
      className="chat-messages"
      id="chat-messages"
      role="log"
      aria-label="Сообщения в поддержку"
      aria-live="polite"
      aria-relevant="additions"
      ref={ref}
    >
      {messages.map((message) => (
        <div
          className="chat-message chat-message--user"
          key={message.id}
        >
          <span className="chat-message__author">
            Вы
          </span>
          <p>{message.text}</p>
        </div>
      ))}
    </div>
  );
}
export function Chat() {
  const c = useChat();
  return (
    <div className={"chat-widget" + (c.open ? " chat-widget--open" : "")}>
      <section
        className={"chat-panel"}
        id={"chat-panel"}
        role={"region"}
        aria-labelledby={"chat-title"}
        aria-hidden={!c.open}
        inert={!c.open}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.preventDefault();
            c.setOpen(false);
          }
        }}
      >
        <header className={"chat-heading"}>
          <span className={"chat-avatar"} aria-hidden={"true"}>
            <svg
              width={"22"}
              height={"22"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.7"}
              strokeLinecap={"round"}
            >
              <path
                d={
                  "M4 13v-2a8 8 0 0 1 16 0v2M3 12h4v7H3zM17 12h4v7h-4zM17 19c0 2-2 2-5 2"
                }
              ></path>
            </svg>
          </span>
          <div>
            <h2 id={"chat-title"}>{"Поддержка Техника.есть"}</h2>
            <p>{"Чат с поддержкой"}</p>
          </div>
          <button
            className={"chat-close"}
            id={"chat-close"}
            type={"button"}
            aria-label={"Закрыть чат"}
            onClick={() => c.setOpen(false)}
          >
            {"×"}
          </button>
        </header>
        <ChatMessages messages={c.messages} open={c.open} />
        <div className={"chat-quick"} aria-label={"Быстрые вопросы"}>
          <button
            type={"button"}

            onClick={() => c.send("Как заказать?")}
          >
            {"Как заказать?"}
          </button>
          <button
            type={"button"}

            onClick={() => c.send("Доставка")}
          >
            {"Доставка"}
          </button>
          <button
            type={"button"}

            onClick={() => c.send("Бонусы")}
          >
            {"Бонусы"}
          </button>
          <button
            type={"button"}

            onClick={() => c.send("Каталог")}
          >
            {"Каталог"}
          </button>
        </div>
        <form
          className={"chat-form"}
          id={"chat-form"}
          onSubmit={(e) => {
            e.preventDefault();
            c.send(c.input);
          }}
        >
          <label className={"chat-sr-only"} htmlFor={"chat-input"}>
            {"Ваш вопрос"}
          </label>
          <input
            id={"chat-input"}
            type={"text"}
            placeholder={"Задайте вопрос…"}
            maxLength={"500"}
            autoComplete={"off"}
            required
            ref={c.inputRef}
            value={c.input}
            onChange={(e) => c.setInput(e.target.value)}
          />
          <button
            className={"chat-send"}
            type={"submit"}
            aria-label={"Отправить сообщение"}
            title={"Отправить"}

          >
            <svg
              width={"22"}
              height={"22"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.7"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              aria-hidden={"true"}
            >
              <path d={"m21 3-6 18-4-8-8-4 18-6ZM11 13l10-10"}></path>
            </svg>
          </button>
        </form>
      </section>
      <button
        className={"chat-launcher"}
        id={"chat-launcher"}
        type={"button"}
        aria-controls={"chat-panel"}
        title={"Чат с поддержкой"}
        ref={c.launcherRef}
        onClick={() => c.setOpen(!c.open)}
        aria-expanded={c.open}
        aria-label={c.open ? "Закрыть чат" : "Открыть чат с поддержкой"}
      >
        <svg
          className={"chat-launcher__bubble"}
          width={"26"}
          height={"26"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.7"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          aria-hidden={"true"}
        >
          <path
            d={
              "M21 11a8 8 0 0 1-8 8H7l-4 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v4Z"
            }
          ></path>
          <path d={"M7 8h10M7 12h7"}></path>
        </svg>
        <span className={"chat-launcher__cross"} aria-hidden={"true"}>
          {"×"}
        </span>
      </button>
    </div>
  );
}
