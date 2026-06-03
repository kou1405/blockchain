import { useState, useEffect } from 'react';
import { useWeb3, LOCAL_ACCOUNTS } from '@/hooks/useWeb3';
import { useOliveContract } from '@/hooks/useOliveContract';
import { AlertCircle, Leaf, Droplet, FlaskConical, ShoppingBag, Copy, CheckCheck, ChevronDown, WifiOff, Loader2 } from 'lucide-react';
import HarvesterInterface from '@/components/OliveChain/HarvesterInterface';
import MillerInterface from '@/components/OliveChain/MillerInterface';
import CertifierInterface from '@/components/OliveChain/CertifierInterface';
import ConsumerInterface from '@/components/OliveChain/ConsumerInterface';

const ACCOUNT_ROLE_MAP: Record<number, string> = {
  0: 'harvester',
  1: 'harvester',
  2: 'miller',
  3: 'certifier',
};

const ROLES = [
  { id: 'harvester', label: 'Agriculteur', icon: Leaf, color: '#4a7c59', bg: 'rgba(74,124,89,0.12)', border: 'rgba(74,124,89,0.3)' },
  { id: 'miller', label: 'Moulinier', icon: Droplet, color: '#b5803a', bg: 'rgba(181,128,58,0.12)', border: 'rgba(181,128,58,0.3)' },
  { id: 'certifier', label: 'Laboratoire', icon: FlaskConical, color: '#3a7ab5', bg: 'rgba(58,122,181,0.12)', border: 'rgba(58,122,181,0.3)' },
  { id: 'consumer', label: 'Consommateur', icon: ShoppingBag, color: '#7b4ea8', bg: 'rgba(123,78,168,0.12)', border: 'rgba(123,78,168,0.3)' },
];

function getContractAddress(): string {
  return (window as any).OLIVE_CONTRACT_CONFIG?.contractAddress || '0x9561C133DD8580860B6b7E504bC5Aa500f0f06a7';
}

export default function Dashboard() {
  const { web3, account, privateKey, isConnected, isLoading: web3Loading, error: web3Error, switchAccount } = useWeb3();
  const { contract, isLoading: contractLoading, error: contractError } = useOliveContract(web3, account, privateKey);
  const [activeTab, setActiveTab] = useState('harvester');
  const [copied, setCopied] = useState(false);
  const [accountDropdownOpen, setAccountDropdownOpen] = useState(false);
  const [currentAccountIndex, setCurrentAccountIndex] = useState(0);
  const contractAddress = getContractAddress();

  useEffect(() => {
    const savedIndex = localStorage.getItem('oliveChainSelectedAccountIndex');
    if (savedIndex !== null) {
      const idx = parseInt(savedIndex, 10);
      if (!isNaN(idx)) {
        setCurrentAccountIndex(idx);
        setActiveTab(ACCOUNT_ROLE_MAP[idx] ?? 'harvester');
      }
    }
  }, []);

  const handleSwitchAccount = (index: number) => {
    switchAccount(index);
    setCurrentAccountIndex(index);
    setActiveTab(ACCOUNT_ROLE_MAP[index] ?? 'harvester');
    setAccountDropdownOpen(false);
  };

  const copyAddress = async (addr: string) => {
    await navigator.clipboard.writeText(addr);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const activeRole = ROLES.find((r) => r.id === activeTab);

  if (web3Loading) {
    return (
      <div style={S.loadingScreen}>
        <div style={S.loadingCard}>
          <div style={S.spinner}></div>
          <p style={{ color: '#888', fontSize: 14, margin: 0 }}>Connexion au nœud blockchain...</p>
          <p style={{ color: '#444', fontSize: 12, marginTop: 4 }}>Ganache • Port 8545</p>
        </div>
      </div>
    );
  }

  if (!isConnected || !contract) {
    return (
      <div style={S.loadingScreen}>
        <div style={{ ...S.loadingCard, maxWidth: 420 }}>
          <div style={S.errorIcon}><WifiOff size={28} color="#e05252" /></div>
          <h2 style={{ color: '#e05252', fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Connexion échouée</h2>
          <p style={{ color: '#aaa', fontSize: 14, lineHeight: '1.6', marginBottom: 16 }}>{web3Error || contractError || 'Impossible de joindre Ganache sur le port 8545.'}</p>
          <div style={{ background: '#111', border: '1px solid #222', borderRadius: 8, padding: '8px 14px', color: '#666', fontSize: 12 }}>
            <code>ganache --port 8545 --networkId 1337</code>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={S.root}>
      <style>{`
        @keyframes spin { from{transform:rotate(0deg)}to{transform:rotate(360deg)} }
        @keyframes pulse { 0%,100%{opacity:1}50%{opacity:0.4} }
        *{box-sizing:border-box} body{margin:0;background:#0d0d0d}
        button:hover{opacity:0.85}
      `}</style>

      {/* ── Sidebar ── */}
      <aside style={S.sidebar}>
        <div style={S.logo}>
          <div style={S.logoIcon}><Leaf size={18} color="#7ebf8e" /></div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#e8e8e8', letterSpacing: '-0.3px' }}>OliveChain</div>
            <div style={{ fontSize: 10, color: '#444', marginTop: 1 }}>Traçabilité Blockchain</div>
          </div>
        </div>

        {/* Contract Address Box */}
        <div style={S.contractBox}>
          <div style={S.contractLabel}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#7ebf8e', display: 'inline-block', animation: 'pulse 2s ease-in-out infinite' }} />
            <span>Contrat Déployé</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
            <span style={{ fontFamily: 'monospace', fontSize: 13, color: '#7ebf8e', fontWeight: 600 }}>
              {contractAddress.slice(0, 8)}…{contractAddress.slice(-6)}
            </span>
            <button style={S.iconBtn} onClick={() => copyAddress(contractAddress)} title="Copier l'adresse">
              {copied ? <CheckCheck size={12} color="#7ebf8e" /> : <Copy size={12} color="#666" />}
            </button>
          </div>
          <div style={{ marginTop: 4, fontSize: 10, color: '#333', fontFamily: 'monospace' }}>Réseau 1337 • Local</div>
        </div>

        {/* Role Navigation */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1 }}>
          <div style={S.sectionLabel}>Interfaces</div>
          {ROLES.map((role) => {
            const Icon = role.icon;
            const isActive = activeTab === role.id;
            return (
              <button key={role.id} style={{ ...S.navItem, ...(isActive ? { background: role.bg, borderColor: role.border } : {}) }} onClick={() => setActiveTab(role.id)}>
                <div style={{ ...S.navIcon, ...(isActive ? { background: role.color } : {}) }}>
                  <Icon size={13} color={isActive ? '#fff' : role.color} />
                </div>
                <span style={{ flex: 1, fontSize: 13, fontWeight: 500, color: isActive ? '#e8e8e8' : '#777' }}>{role.label}</span>
                {isActive && <div style={{ width: 6, height: 6, borderRadius: '50%', background: role.color }} />}
              </button>
            );
          })}
        </nav>

        {/* Account Switcher */}
        <div>
          <div style={S.sectionLabel}>Compte Actif</div>
          <div style={{ position: 'relative' }}>
            <button style={S.accountBtn} onClick={() => setAccountDropdownOpen(!accountDropdownOpen)}>
              <div style={S.avatar}>{LOCAL_ACCOUNTS[currentAccountIndex]?.name.charAt(0)}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: '#e8e8e8' }}>{LOCAL_ACCOUNTS[currentAccountIndex]?.name}</div>
                <div style={{ fontSize: 10, color: '#555', fontFamily: 'monospace', marginTop: 1 }}>{account?.slice(0, 8)}…{account?.slice(-4)}</div>
              </div>
              <ChevronDown size={13} color="#555" style={{ transform: accountDropdownOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s', flexShrink: 0 }} />
            </button>
            {accountDropdownOpen && (
              <div style={S.dropdown}>
                {LOCAL_ACCOUNTS.map((acc, idx) => (
                  <button key={idx} style={{ ...S.dropdownItem, ...(idx === currentAccountIndex ? { background: 'rgba(126,191,142,0.08)' } : {}) }} onClick={() => handleSwitchAccount(idx)}>
                    <div style={{ ...S.avatar, width: 26, height: 26, fontSize: 11 }}>{acc.name.charAt(0)}</div>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: '#e8e8e8' }}>{acc.name}</div>
                      <div style={{ fontSize: 10, color: '#555', fontFamily: 'monospace' }}>{acc.address.slice(0, 10)}…{acc.address.slice(-4)}</div>
                    </div>
                    {idx === currentAccountIndex && <CheckCheck size={12} color="#7ebf8e" style={{ marginLeft: 'auto' }} />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* ── Main ── */}
      <main style={S.main}>
        {/* Topbar */}
        <header style={S.topbar}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 800, color: '#f0f0f0', margin: 0, letterSpacing: '-0.4px' }}>{activeRole?.label}</h1>
            <p style={{ fontSize: 12, color: '#444', marginTop: 4 }}>
              {activeTab === 'harvester' && "Enregistrement des récoltes d'olives sur la blockchain"}
              {activeTab === 'miller' && 'Enregistrement du processus de pressage'}
              {activeTab === 'certifier' && "Certification de qualité par analyse d'acidité"}
              {activeTab === 'consumer' && 'Traçabilité et vérification des lots'}
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={S.statusPill}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#7ebf8e', animation: 'pulse 2s ease-in-out infinite' }} />
              <span>Connecté</span>
            </div>
            {contractLoading && (
              <div style={S.loadingPill}>
                <Loader2 size={11} style={{ animation: 'spin 1s linear infinite' }} />
                <span>Transaction...</span>
              </div>
            )}
          </div>
        </header>

        {/* Role warning */}
        {activeTab !== 'consumer' && ACCOUNT_ROLE_MAP[currentAccountIndex] !== activeTab && (
          <div style={S.roleWarning}>
            <AlertCircle size={13} color="#e0a352" style={{ flexShrink: 0 }} />
            <span>
              Interface réservée au rôle <strong>{ROLES.find((r) => r.id === activeTab)?.label}</strong>. Vous êtes connecté en tant que <strong>{LOCAL_ACCOUNTS[currentAccountIndex]?.name}</strong> — la transaction pourrait être rejetée par le contrat.
            </span>
          </div>
        )}

        {/* Content */}
        <div style={S.content}>
          <div style={{ display: activeTab === 'harvester' ? 'block' : 'none' }}><HarvesterInterface contract={contract} account={account} /></div>
          <div style={{ display: activeTab === 'miller' ? 'block' : 'none' }}><MillerInterface contract={contract} account={account} /></div>
          <div style={{ display: activeTab === 'certifier' ? 'block' : 'none' }}><CertifierInterface contract={contract} account={account} /></div>
          <div style={{ display: activeTab === 'consumer' ? 'block' : 'none' }}><ConsumerInterface contract={contract} /></div>
        </div>

        {/* Footer */}
        <footer style={S.footer}>
          <span>OliveChain © 2025</span>
          <span style={{ color: '#2a2a2a' }}>•</span>
          <span>Contrat: <code style={{ color: '#7ebf8e', fontSize: 10 }}>{contractAddress}</code></span>
          <button style={S.iconBtn} onClick={() => copyAddress(contractAddress)}>
            {copied ? <CheckCheck size={10} color="#7ebf8e" /> : <Copy size={10} color="#444" />}
          </button>
        </footer>
      </main>
    </div>
  );
}

const S: Record<string, React.CSSProperties> = {
  root: { display: 'flex', minHeight: '100vh', background: '#0d0d0d', fontFamily: "'Inter', system-ui, sans-serif", color: '#e8e8e8' },
  sidebar: { width: 234, minHeight: '100vh', background: '#111', borderRight: '1px solid #1a1a1a', display: 'flex', flexDirection: 'column', padding: '22px 14px', gap: 22, flexShrink: 0, position: 'sticky', top: 0, height: '100vh', overflowY: 'auto' },
  logo: { display: 'flex', alignItems: 'center', gap: 9, paddingBottom: 2 },
  logoIcon: { width: 34, height: 34, borderRadius: 9, background: 'rgba(126,191,142,0.1)', border: '1px solid rgba(126,191,142,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  contractBox: { background: '#0a0a0a', border: '1px solid #1a1a1a', borderRadius: 9, padding: '11px 13px' },
  contractLabel: { display: 'flex', alignItems: 'center', gap: 5, fontSize: 10, color: '#444', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: 7 },
  sectionLabel: { fontSize: 10, fontWeight: 700, color: '#333', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 5, paddingLeft: 2 },
  navItem: { display: 'flex', alignItems: 'center', gap: 9, padding: '8px 9px', borderRadius: 7, border: '1px solid transparent', background: 'transparent', cursor: 'pointer', transition: 'all 0.12s', textAlign: 'left', width: '100%' },
  navIcon: { width: 24, height: 24, borderRadius: 6, background: '#1a1a1a', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'background 0.12s' },
  accountBtn: { width: '100%', display: 'flex', alignItems: 'center', gap: 9, padding: '9px 9px', background: '#0a0a0a', border: '1px solid #1a1a1a', borderRadius: 9, cursor: 'pointer', textAlign: 'left' },
  avatar: { width: 30, height: 30, borderRadius: 8, background: 'rgba(126,191,142,0.12)', border: '1px solid rgba(126,191,142,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: '#7ebf8e', flexShrink: 0 },
  dropdown: { position: 'absolute', bottom: 'calc(100% + 5px)', left: 0, right: 0, background: '#141414', border: '1px solid #1e1e1e', borderRadius: 9, overflow: 'hidden', zIndex: 100 },
  dropdownItem: { width: '100%', display: 'flex', alignItems: 'center', gap: 9, padding: '9px 11px', background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left', transition: 'background 0.1s' },
  main: { flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh' },
  topbar: { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', padding: '26px 28px 0', gap: 16 },
  statusPill: { display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(126,191,142,0.07)', border: '1px solid rgba(126,191,142,0.18)', borderRadius: 20, padding: '4px 11px', fontSize: 11, color: '#7ebf8e', fontWeight: 500 },
  loadingPill: { display: 'flex', alignItems: 'center', gap: 5, background: 'rgba(181,128,58,0.07)', border: '1px solid rgba(181,128,58,0.18)', borderRadius: 20, padding: '4px 11px', fontSize: 11, color: '#b5803a', fontWeight: 500 },
  roleWarning: { display: 'flex', alignItems: 'flex-start', gap: 8, margin: '18px 28px 0', padding: '9px 13px', background: 'rgba(224,163,82,0.06)', border: '1px solid rgba(224,163,82,0.18)', borderRadius: 8, fontSize: 12, color: '#c49040', lineHeight: '1.5' },
  content: { flex: 1, padding: '22px 28px' },
  footer: { display: 'flex', alignItems: 'center', gap: 8, padding: '12px 28px', borderTop: '1px solid #161616', fontSize: 11, color: '#2e2e2e' },
  iconBtn: { background: 'none', border: 'none', cursor: 'pointer', padding: 3, borderRadius: 4, display: 'flex', alignItems: 'center' },
  loadingScreen: { minHeight: '100vh', background: '#0d0d0d', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Inter', system-ui, sans-serif" },
  loadingCard: { textAlign: 'center', padding: 40, maxWidth: 360 },
  spinner: { width: 34, height: 34, border: '2px solid #1e1e1e', borderTop: '2px solid #7ebf8e', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 14px' },
  errorIcon: { width: 52, height: 52, borderRadius: 13, background: 'rgba(224,82,82,0.07)', border: '1px solid rgba(224,82,82,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' },
};