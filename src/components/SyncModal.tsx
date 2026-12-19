import React, { useState, useEffect } from 'react';
import QRCode from 'qrcode';
import { X, Cloud, Copy, Check, Smartphone, RefreshCw } from 'lucide-react';
import {
  buildSyncShareUrl,
  normalizeSyncCode,
  type SyncStatus,
} from '../utils/supabaseSync';
import { playPop } from '../utils/sounds';

interface SyncModalProps {
  syncCode: string;
  status: SyncStatus;
  onSwitchCode: (newCode: string) => Promise<void>;
  onForceSync: () => Promise<void>;
  onClose: () => void;
}

export const SyncModal: React.FC<SyncModalProps> = ({
  syncCode,
  status,
  onSwitchCode,
  onForceSync,
  onClose,
}) => {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [inputCode, setInputCode] = useState('');
  const [switching, setSwitching] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const shareUrl = buildSyncShareUrl(syncCode);

  useEffect(() => {
    QRCode.toDataURL(shareUrl, {
      width: 220,
      margin: 2,
      color: { dark: '#2B2A27', light: '#FFFFFF' },
    })
      .then(setQrDataUrl)
      .catch(() => setQrDataUrl(''));
  }, [shareUrl]);

  const handleCopyLink = () => {
    playPop();
    navigator.clipboard?.writeText(shareUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 1800);
  };

  const handleCopyCode = () => {
    playPop();
    navigator.clipboard?.writeText(syncCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  const handleConnect = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = normalizeSyncCode(inputCode);
    if (clean.length < 8) {
      setErrorMsg('Entre un code valide (au moins 8 caractères).');
      return;
    }
    setErrorMsg('');
    setSwitching(true);
    try {
      await onSwitchCode(clean);
      setInputCode('');
    } catch {
      setErrorMsg('Impossible de synchroniser pour le moment. Vérifie ta connexion.');
    } finally {
      setSwitching(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md max-h-[90vh] overflow-y-auto rounded-3xl border-2 border-[#E5E3DC] bg-white p-6 shadow-2xl animate-pop-in space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E0F2FE] text-[#1CB0F6]">
              <Cloud className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-[#2B2A27]">Synchro & Téléphone</h2>
              <p className="text-xs font-bold text-[#7A776E]">
                {status === 'synced'
                  ? '✅ Synchronisé avec le cloud'
                  : status === 'syncing'
                  ? '🔄 Synchronisation en cours…'
                  : status === 'offline'
                  ? '⚠️ Mode hors ligne (sauvé localement)'
                  : 'Prêt à synchroniser'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F3F2EE] text-[#66635B] hover:text-[#2B2A27]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* QR Code section (generated 100% locally in browser) */}
        <div className="rounded-2xl border-2 border-[#EAE8E1] bg-[#FAF9F6] p-4 flex flex-col items-center text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#2B2A27]">
            <Smartphone className="h-4 w-4 text-[#58CC02]" />
            Scanne avec ton téléphone pour te connecter en 1 sec
          </div>

          {qrDataUrl && (
            <div className="rounded-2xl border-2 border-[#E5E3DC] bg-white p-2 shadow-xs">
              <img src={qrDataUrl} alt="QR Code de synchronisation" className="h-40 w-40" />
            </div>
          )}

          {/* Code pill */}
          <div className="flex items-center gap-2">
            <span className="rounded-xl border border-[#E5E3DC] bg-white px-3 py-1.5 font-mono text-sm font-black tracking-wider text-[#2B2A27]">
              {syncCode}
            </span>
            <button
              type="button"
              onClick={handleCopyCode}
              className="inline-flex items-center gap-1 rounded-xl border border-[#E5E3DC] bg-white px-2.5 py-1.5 text-xs font-bold text-[#5C5952] hover:bg-[#F3F2EE]"
            >
              {copiedCode ? <Check className="h-3.5 w-3.5 text-[#58CC02]" /> : <Copy className="h-3.5 w-3.5" />}
              {copiedCode ? 'Copié' : 'Code'}
            </button>
          </div>

          <button
            type="button"
            onClick={handleCopyLink}
            className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#1CB0F6] px-4 py-2.5 text-xs font-black uppercase tracking-wide text-white shadow-[0_3px_0_#1899D6] hover:bg-[#14A1E6] active:translate-y-[2px] active:shadow-none transition-all"
          >
            {copiedLink ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copiedLink ? 'Lien copié ! Envoie-le toi sur ton tel' : 'Copier le lien 1-clic pour mon tel'}
          </button>
        </div>

        {/* Enter an existing code */}
        <form onSubmit={handleConnect} className="space-y-2">
          <label className="block text-xs font-extrabold text-[#5C5952]">
            Relier à un autre appareil (entre le même code sur Mac et tel) :
          </label>
          <p className="text-[11px] font-semibold text-[#7A776E] leading-snug">
            Astuce iPhone : l’icône sur l’écran d’accueil a sa propre mémoire. Si le code affiché sur ton téléphone est différent de celui de ton Mac, colle-le ici une seule fois et tes deux appareils fusionneront instantanément !
          </p>
          <div className="flex gap-2">
            <input
              type="text"
              value={inputCode}
              onChange={(e) => setInputCode(e.target.value.toUpperCase())}
              placeholder="RFX-XXXX-XXXX"
              className="flex-1 rounded-xl border-2 border-[#E5E3DC] bg-[#FAF9F6] px-3 py-2 font-mono text-sm font-bold text-[#2B2A27] uppercase placeholder:text-[#B0ACA2] focus:border-[#1CB0F6] focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              disabled={switching}
              className="rounded-xl bg-[#58CC02] px-4 py-2 text-xs font-black text-white shadow-[0_3px_0_#46A302] hover:bg-[#4DB800] disabled:opacity-50"
            >
              {switching ? '…' : 'Relier'}
            </button>
          </div>
          {errorMsg && <p className="text-xs font-bold text-[#EA2B2B]">{errorMsg}</p>}
        </form>

        {/* Quick install reminder */}
        <div className="rounded-2xl bg-[#F2FFE8] border border-[#C5E8A8] px-3.5 py-2.5 text-[11.5px] font-semibold text-[#2D6A00] space-y-1">
          <div className="font-black">L’installer en vraie app plein écran :</div>
          <div>• <strong>iPhone</strong> : Safari → Partager → <em>Sur l’écran d’accueil</em></div>
          <div>• <strong>Android</strong> : Chrome → ⋮ → <em>Installer l’application</em></div>
        </div>

        {/* Force sync footer */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => {
              playPop();
              onForceSync();
            }}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7A776E] hover:text-[#2B2A27]"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${status === 'syncing' ? 'animate-spin' : ''}`} />
            Forcer la synchronisation maintenant
          </button>
        </div>
      </div>
    </div>
  );
};
