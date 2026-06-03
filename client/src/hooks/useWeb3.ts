import { useEffect, useState } from 'react';
import Web3 from 'web3';

// Comptes Ganache locaux avec leurs clés privées pour simulation
export const LOCAL_ACCOUNTS = [
  { 
    name: 'Propriétaire', 
    address: '0x90F8bf6A479f320ead074411a4B0e7944Ea8c9C1', 
    privateKey: '0x4f3edf983ac636a65a842ce7c78d9aa706d3b113bce9c46f30d7d21715b23b1d' 
  },
  { 
    name: 'Agriculteur', 
    address: '0xFFcf8FDEE72ac11b5c542428B35EEF5769C409f0', 
    privateKey: '0x6cbed15c793ce57650b9877cf6fa156fbef513c4e6134f022a85b1ffdd59b2a1' 
  },
  { 
    name: 'Moulinier', 
    address: '0x22d491Bde2303f2f43325b2108D26f1eAbA1e32b', 
    privateKey: '0x6370fd033278c143179d81c5526140625662b8daa446c22ee2d73db3707e620c' 
  },
  { 
    name: 'Laboratoire', 
    address: '0xE11BA2b4D45Eaed5996Cd0823791E0C93114882d', 
    privateKey: '0x646f1ce2fdad0e6deeeb5c7e8e5543bdde65e86029e2fd9fc169899c440a7913' 
  },
];

// Clé pour stocker l'index du compte sélectionné dans localStorage
const STORAGE_KEY = 'oliveChainSelectedAccountIndex';

interface Web3State {
  web3: Web3 | null;
  account: string | null;
  privateKey: string | null;
  isConnected: boolean;
  isLoading: boolean;
  error: string | null;
}

export const useWeb3 = () => {
  const [state, setState] = useState<Web3State>({
    web3: null,
    account: null,
    privateKey: null,
    isConnected: false,
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    const initWeb3 = async () => {
      try {
        // Connexion directe au nœud Ganache local
        const rpcUrl = 'http://localhost:8545';
        const web3Instance = new Web3(new Web3.providers.HttpProvider(rpcUrl));
        
        // Récupérer l'index du dernier compte utilisé
        let initialAccountIndex = 0;
        const savedIndex = localStorage.getItem(STORAGE_KEY);
        if (savedIndex !== null) {
          const parsedIndex = parseInt(savedIndex, 10);
          if (!isNaN(parsedIndex) && parsedIndex >= 0 && parsedIndex < LOCAL_ACCOUNTS.length) {
            initialAccountIndex = parsedIndex;
          }
        }
        
        const defaultAccount = LOCAL_ACCOUNTS[initialAccountIndex];
        
        setState({
          web3: web3Instance,
          account: defaultAccount.address,
          privateKey: defaultAccount.privateKey,
          isConnected: true,
          isLoading: false,
          error: null,
        });
      } catch (error: any) {
        setState({
          web3: null,
          account: null,
          privateKey: null,
          isConnected: false,
          isLoading: false,
          error: error.message || 'Erreur lors de l\'initialisation de Web3 local',
        });
      }
    };

    initWeb3();
  }, []);

  const switchAccount = (index: number) => {
    if (index >= 0 && index < LOCAL_ACCOUNTS.length) {
      const newAccount = LOCAL_ACCOUNTS[index];
      setState((prev) => ({
        ...prev,
        account: newAccount.address,
        privateKey: newAccount.privateKey,
        isConnected: true,
      }));
      // Sauvegarder le choix dans localStorage
      localStorage.setItem(STORAGE_KEY, index.toString());
    }
  };

  return {
    ...state,
    switchAccount,
    connectWallet: async () => {}, // No-op pour le mode local
    disconnectWallet: () => {}, // No-op pour le mode local
  };
};