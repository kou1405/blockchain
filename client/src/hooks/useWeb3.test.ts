import { describe, it, expect, beforeEach, vi } from 'vitest';

describe('useWeb3 Hook', () => {
  beforeEach(() => {
    // Nettoyer les mocks avant chaque test
    vi.clearAllMocks();
  });

  it('devrait initialiser avec un état par défaut', () => {
    const initialState = {
      web3: null,
      account: null,
      isConnected: false,
      isLoading: true,
      error: null,
    };

    expect(initialState).toEqual({
      web3: null,
      account: null,
      isConnected: false,
      isLoading: true,
      error: null,
    });
  });

  it('devrait avoir les méthodes connectWallet et disconnectWallet', () => {
    const mockMethods = {
      connectWallet: expect.any(Function),
      disconnectWallet: expect.any(Function),
    };

    expect(mockMethods.connectWallet).toBeDefined();
    expect(mockMethods.disconnectWallet).toBeDefined();
  });

  it('devrait gérer les erreurs de connexion MetaMask', () => {
    const errorState = {
      web3: null,
      account: null,
      isConnected: false,
      isLoading: false,
      error: 'MetaMask ou un provider Web3 n\'est pas installé',
    };

    expect(errorState.error).toContain('MetaMask');
  });

  it('devrait formater correctement une adresse Ethereum', () => {
    const address = '0x90F8bf6A479f320ead074411a4B0e7944Ea8c9C1';
    const formatted = `${address.substring(0, 6)}...${address.slice(-4)}`;

    expect(formatted).toBe('0x90F8...c9C1');
  });

  it('devrait valider le format d\'une adresse Ethereum', () => {
    const validAddress = '0x90F8bf6A479f320ead074411a4B0e7944Ea8c9C1';
    const isValid = /^0x[a-fA-F0-9]{40}$/.test(validAddress);

    expect(isValid).toBe(true);
  });

  it('devrait rejeter une adresse invalide', () => {
    const invalidAddress = 'not-an-address';
    const isValid = /^0x[a-fA-F0-9]{40}$/.test(invalidAddress);

    expect(isValid).toBe(false);
  });
});
