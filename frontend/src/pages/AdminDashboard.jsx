import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plus, Pencil, Trash2, LogOut, ExternalLink } from "lucide-react";
import { toast } from "sonner";
import { Logo } from "../components/Logo";
import { Switch } from "../components/ui/switch";
import { CATEGORIES } from "../data/plants";
import { api, errMsg, imgSrc, onImgError } from "../lib/api";
import { PlantForm } from "./PlantForm";

const catLabel = (id) => CATEGORIES.find((c) => c.id === id)?.label ?? id;

const Item = ({ p, onEdit, onToggle, onDelete }) => (
  <li data-testid={`admin-plant-${p.id}`} className="flex items-center gap-2 sm:gap-4 bg-white rounded-2xl p-3 pr-2 sm:pr-4 border border-[#203c32]/10">
    <img src={imgSrc(p.img)} alt="" onError={onImgError} className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl object-cover bg-mint shrink-0" />
    <div className="min-w-0 flex-1">
      <p className="font-display text-forest text-base sm:text-lg leading-tight line-clamp-2">{p.name}</p>
      <p className="text-xs text-forest/70">{catLabel(p.cat)}{p.tag ? ` · ${p.tag}` : ""}{p.rare ? " · Rara" : ""}{p.variegated ? " · Variegada" : ""}</p>
    </div>
    <label className="hidden sm:flex items-center gap-2 text-xs text-forest/80">
      {p.available ? "Disponível" : "Esgotada"}
      <Switch className="data-[state=checked]:bg-[#61785d]" data-testid={`admin-toggle-${p.id}`} checked={p.available} onCheckedChange={() => onToggle(p)} />
    </label>
    <Switch className="sm:hidden data-[state=checked]:bg-[#61785d]" data-testid={`admin-toggle-m-${p.id}`} checked={p.available} onCheckedChange={() => onToggle(p)} />
    <button data-testid={`admin-edit-${p.id}`} onClick={() => onEdit(p)} className="p-2 rounded-full hover:bg-mint text-forest" aria-label="Editar"><Pencil className="w-4 h-4" /></button>
    <button data-testid={`admin-delete-${p.id}`} onClick={() => onDelete(p)} className="p-2 rounded-full hover:bg-red-50 text-red-600" aria-label="Excluir"><Trash2 className="w-4 h-4" /></button>
  </li>
);

export default function AdminDashboard() {
  const nav = useNavigate();
  const [plants, setPlants] = useState(null);
  const [editing, setEditing] = useState(null);

  const load = useCallback(() => {
    api.get("/plants").then((r) => setPlants(Array.isArray(r.data) ? r.data : [])).catch(() => setPlants([]));
  }, []);

  useEffect(() => {
    api.get("/auth/me").then(load).catch(() => { localStorage.removeItem("mpa_token"); nav("/admin/login"); });
  }, [load, nav]);

  const toggle = async (p) => {
    try {
      await api.patch(`/admin/plants/${p.id}`, { available: !p.available });
      toast.success(p.available ? "Marcada como esgotada" : "Marcada como disponível");
      load();
    } catch (e) { toast.error(errMsg(e)); }
  };
  const remove = async (p) => {
    if (!window.confirm(`Remover "${p.name}" do catálogo?`)) return;
    try { await api.delete(`/admin/plants/${p.id}`); toast.success("Planta removida"); load(); } catch (e) { toast.error(errMsg(e)); }
  };
  const logout = () => { localStorage.removeItem("mpa_token"); nav("/admin/login"); };

  return (
    <div className="min-h-screen bg-mint font-body">
      <header className="bg-white border-b border-[#203c32]/10">
        <div className="max-w-4xl mx-auto px-5 h-16 flex items-center justify-between">
          <Logo />
          <div className="flex items-center gap-1">
            <Link to="/" data-testid="admin-view-site" className="p-2 rounded-full hover:bg-mint text-forest" aria-label="Ver site"><ExternalLink className="w-4 h-4" /></Link>
            <button data-testid="admin-logout-btn" onClick={logout} className="p-2 rounded-full hover:bg-mint text-forest" aria-label="Sair"><LogOut className="w-4 h-4" /></button>
          </div>
        </div>
      </header>
      <main className="max-w-4xl mx-auto px-5 py-10">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h1 className="font-display text-forest text-4xl">Suas mudas</h1>
            <p data-testid="admin-plant-count" className="text-forest/70 text-sm mt-1">{plants ? `${plants.length} plantas no catálogo` : "Carregando…"}</p>
          </div>
          <button data-testid="admin-add-plant-btn" onClick={() => setEditing({})} className="flex items-center gap-2 h-11 px-5 rounded-full bg-vivo text-white text-sm font-semibold hover:bg-forest transition-colors whitespace-nowrap">
            <Plus className="w-4 h-4" /> Nova planta
          </button>
        </div>
        <ul className="space-y-2">
          {(plants ?? []).map((p) => <Item key={p.id} p={p} onEdit={setEditing} onToggle={toggle} onDelete={remove} />)}
        </ul>
      </main>
      {editing && <PlantForm plant={editing} onClose={() => setEditing(null)} onSaved={() => { setEditing(null); load(); }} />}
    </div>
  );
}
