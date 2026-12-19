import { useEffect, useState } from "react";
import { useShop } from "../components/ShopProvider.jsx";

export function useAccount() {
  const { profile, setProfile, loyalty } = useShop();
  const empty = { name: "", email: "", phone: "" };
  const [draft, setDraft] = useState(profile || empty);
  const [status, setStatus] = useState(
    profile ? `Здравствуйте, ${profile.name}!` : "Профиль пока не заполнен.",
  );
  useEffect(() => {
    setDraft(profile || { name: "", email: "", phone: "" });
  }, [profile]);
  return {
    profile,
    loyalty,
    draft,
    status,
    change: (key, value) =>
      setDraft((current) => ({ ...current, [key]: value })),
    submit: (e) => {
      e.preventDefault();
      const next = Object.fromEntries(
        Object.entries(draft).map(([key, value]) => [key, value.trim()]),
      );
      if (next.name.length < 2) return;
      setProfile(next);
      setStatus("Данные сохранены.");
    },
    logout: () => {
      setProfile(null);
      setDraft(empty);
      setStatus("Профиль пока не заполнен.");
      document.getElementById("profile-name").focus();
    },
  };
}
