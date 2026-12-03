import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { Logo } from "../components/Logo";
import { api, errMsg } from "../lib/api";

export default function AdminLogin() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const { data } = await api.post("/auth/login", { email, password });
      localStorage.setItem("mpa_token", data.token);
      nav("/admin");
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setLoading(false);
    }
  };

  const input = "w-full h-12 rounded-xl border border-[#203c32]/15 bg-white px-4 text-forest outline-none focus:border-[#61785d] transition-colors";
  return (
    <div className="min-h-screen bg-mint font-body grid place-items-center px-5">
      <form onSubmit={submit} data-testid="admin-login-form" className="w-full max-w-sm bg-white rounded-[28px] p-8 shadow-[0_30px_60px_-30px_rgba(6,78,59,0.4)]">
        <Logo />
        <h1 className="font-display text-forest text-3xl mt-8">Painel da loja</h1>
        <p className="text-forest/70 text-sm mt-1">Entre para gerenciar suas mudas.</p>
        <div className="mt-6 space-y-3">
          <input data-testid="admin-email-input" type="email" required placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} className={input} />
          <input data-testid="admin-password-input" type="password" required placeholder="Senha" value={password} onChange={(e) => setPassword(e.target.value)} className={input} />
        </div>
        {error && <p data-testid="admin-login-error" className="mt-3 text-sm text-red-600">{error}</p>}
        <button data-testid="admin-login-submit" disabled={loading} className="mt-6 w-full h-12 rounded-full bg-vivo text-white font-semibold hover:bg-forest transition-colors flex items-center justify-center gap-2">
          {loading && <Loader2 className="w-4 h-4 animate-spin" />} Entrar
        </button>
      </form>
    </div>
  );
}
