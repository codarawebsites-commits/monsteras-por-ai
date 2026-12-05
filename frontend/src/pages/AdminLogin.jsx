import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { Logo } from "../components/Logo";
import { adminLogin, enterDemo } from "../lib/admin";
import { errMsg } from "../lib/api";

export default function AdminLogin() {
  const nav = useNavigate();
  const [username, setUsername] = useState("monsteras");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await adminLogin(username.trim(), password);
      nav("/admin");
    } catch (err) {
      if (err?.wrong) {
        setError("Usuário ou senha incorretos");
      } else {
        setError(errMsg(err) || "Usuário ou senha incorretos");
      }
    } finally {
      setLoading(false);
    }
  };

  const demo = () => {
    enterDemo();
    nav("/admin");
  };

  const input = "w-full h-12 rounded-xl border border-[#203c32]/15 bg-white px-4 text-forest outline-none focus:border-[#61785d] transition-colors";
  return (
    <div className="min-h-screen bg-mint font-body grid place-items-center px-5">
      <form onSubmit={submit} data-testid="admin-login-form" className="w-full max-w-sm bg-white rounded-[28px] p-8 shadow-[0_30px_60px_-30px_rgba(6,78,59,0.4)]">
        <Logo />
        <h1 className="font-display text-forest text-3xl mt-8">Painel do dono</h1>
        <p className="text-forest/70 text-sm mt-1">Entre com o usuário e a senha da loja para gerenciar suas mudas.</p>
        <div className="mt-6 space-y-3">
          <input data-testid="admin-username-input" type="text" required placeholder="Usuário" autoComplete="username" value={username} onChange={(e) => setUsername(e.target.value)} className={input} />
          <input data-testid="admin-password-input" type="password" required placeholder="Senha" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className={input} />
        </div>
        {error && <p data-testid="admin-login-error" className="mt-3 text-sm text-red-600">{error}</p>}
        <button data-testid="admin-login-submit" disabled={loading} className="mt-6 w-full h-12 rounded-full bg-vivo text-white font-semibold hover:bg-forest transition-colors flex items-center justify-center gap-2">
          {loading && <Loader2 className="w-4 h-4 animate-spin" />} Entrar
        </button>
        <button type="button" data-testid="admin-demo-btn" onClick={demo} className="mt-3 w-full h-11 rounded-full border border-[#203c32]/20 text-forest text-sm font-semibold hover:bg-mint transition-colors">
          Entrar em modo demonstração
        </button>
        <p className="mt-4 text-xs text-forest/60 leading-relaxed">
          O usuário é "monsteras" e a senha é a configurada no servidor (ADMIN_PASSWORD). Na prévia, sem o backend novo publicado, o painel abre em modo demonstração com as credenciais da prévia: dá para ver e testar tudo, mas as edições ficam só neste navegador e não alteram a loja.
        </p>
      </form>
    </div>
  );
}
