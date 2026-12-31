import { useState } from "react";
import { useAuth } from "../context/AuthContext";

function AccountForm({ title, fields, initial, onSave }) {
  const [form, setForm] = useState(initial);
  const [message, setMessage] = useState({ text: "", ok: false });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ text: "", ok: false });
    try {
      await onSave(form);
      setForm((previous) => ({
        ...previous,
        currentPassword: "",
        ...(previous.newPassword !== undefined && { newPassword: "" }),
      }));
      setMessage({ text: "Saved.", ok: true });
    } catch (err) {
      setMessage({
        text: err.response?.data?.message || "Could not save.",
        ok: false,
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 rounded-2xl bg-white p-5 shadow-sm"
    >
      <h2 className="font-semibold">{title}</h2>
      {fields.map(({ name, label, type }) => (
        <label key={name} className="block">
          {label}
          <input
            type={type}
            value={form[name]}
            onChange={(e) => setForm({ ...form, [name]: e.target.value })}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
          />
        </label>
      ))}
      {message.text && (
        <p className={message.ok ? "text-emerald-600" : "text-rose-600"}>
          {message.text}
        </p>
      )}
      <button
        disabled={saving}
        className="rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white disabled:opacity-60"
      >
        {saving ? "Saving..." : "Save"}
      </button>
    </form>
  );
}

export default function Profile() {
  const { user, updateProfile, changePassword } = useAuth();

  return (
    <div className="grid items-start gap-4 lg:grid-cols-2">
      <AccountForm
        title="Your details"
        initial={{ name: user.name, email: user.email, currentPassword: "" }}
        fields={[
          { name: "name", label: "Name", type: "text" },
          { name: "email", label: "Email", type: "email" },
          {
            name: "currentPassword",
            label: "Current password (only to change email)",
            type: "password",
          },
        ]}
        onSave={updateProfile}
      />
      <AccountForm
        title="Change password"
        initial={{ currentPassword: "", newPassword: "" }}
        fields={[
          {
            name: "currentPassword",
            label: "Current password",
            type: "password",
          },
          { name: "newPassword", label: "New password", type: "password" },
        ]}
        onSave={changePassword}
      />
    </div>
  );
}
