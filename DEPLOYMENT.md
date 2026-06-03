# 🚀 Guide de Déploiement OliveChain

Ce guide explique comment déployer OliveChain sur différents environnements.

## 📋 Table des Matières

1. [Développement Local](#développement-local)
2. [Testnet Ethereum](#testnet-ethereum)
3. [Mainnet Ethereum](#mainnet-ethereum)
4. [Déploiement Frontend](#déploiement-frontend)

---

## Développement Local

### Étape 1 : Démarrer Ganache

Ganache est une blockchain Ethereum locale pour le développement.

```bash
ganache-cli --deterministic --accounts 10 --host 0.0.0.0
```

**Comptes de test créés** :
- 10 comptes avec 100 ETH chacun
- Clé privée première : `0x4f3edf983ac636a65a842ce7c78d9aa706d3b113bce9c46f30d7d21715b23b1d`

### Étape 2 : Compiler le Smart Contract

```bash
cd blockchain
truffle compile
```

**Sortie attendue** :
```
Compiling your contracts...
✓ Compiled successfully using:
   - solc: 0.8.21
```

### Étape 3 : Déployer le Smart Contract

```bash
truffle migrate --network development
```

**Sortie attendue** :
```
Deploying 'OliveTraceability'
   > transaction hash: 0x...
   > contract address: 0x5FbDB2315678afccb333f8a9c60582f0ab81f47e
   > account: 0x90F8bf6A479f320ead074411a4B0e7944Ea8c9C1
```

**Notez l'adresse du contrat** : `0x5FbDB2315678afccb333f8a9c60582f0ab81f47e`

### Étape 4 : Configurer MetaMask

1. Ouvrir MetaMask
2. Cliquer sur "Ajouter un réseau"
3. Remplir les informations :
   - **Nom du réseau** : Ganache Local
   - **URL RPC** : http://localhost:8545
   - **ID de chaîne** : 1337
   - **Symbole de devise** : ETH
   - **URL de l'explorateur de blocs** : (laisser vide)

4. Importer un compte de test :
   - Cliquer sur l'icône de compte
   - "Importer un compte"
   - Coller la clé privée : `0x4f3edf983ac636a65a842ce7c78d9aa706d3b113bce9c46f30d7d21715b23b1d`

### Étape 5 : Configurer le Frontend

Mettre à jour `client/src/hooks/useOliveContract.ts` :

```typescript
const OLIVE_CONTRACT_ADDRESS = '0x5FbDB2315678afccb333f8a9c60582f0ab81f47e';
```

### Étape 6 : Démarrer le Frontend

```bash
cd ..
pnpm dev
```

Accédez à `http://localhost:5173`

### Étape 7 : Tester l'Application

1. **Connecter MetaMask** : Cliquer sur "Connecter MetaMask"
2. **Créer un lot** (Agriculteur) :
   - Variété : Oueslati
   - Région : Kairouan
   - Date : Aujourd'hui
   - Quantité : 1000 kg
   - Cliquer "Créer le lot"

3. **Enregistrer le pressage** (Moulinier) :
   - ID du lot : 1
   - Méthode : Pressage à froid
   - Date : Aujourd'hui
   - Cliquer "Enregistrer le pressage"

4. **Certifier** (Laboratoire) :
   - ID du lot : 1
   - Acidité : 500 (0.5%)
   - Cliquer "Certifier le lot"

5. **Consulter** (Consommateur) :
   - ID du lot : 1
   - Cliquer "Rechercher"
   - Voir l'historique complet

---

## Testnet Ethereum

### Sepolia Testnet

#### Prérequis

1. Créer un compte [Infura](https://infura.io/)
2. Créer un projet et obtenir la clé API
3. Avoir des ETH Sepolia (gratuit via [faucet](https://sepolia-faucet.pk910.de/))

#### Configuration

1. Installer le provider HD Wallet :
```bash
cd blockchain
npm install @truffle/hdwallet-provider
```

2. Créer un fichier `.env` :
```env
MNEMONIC="your twelve word mnemonic phrase here"
INFURA_KEY="your infura project id"
```

3. Mettre à jour `blockchain/truffle-config.js` :
```javascript
const HDWalletProvider = require('@truffle/hdwallet-provider');
require('dotenv').config();

const { MNEMONIC, INFURA_KEY } = process.env;

module.exports = {
  networks: {
    sepolia: {
      provider: () => new HDWalletProvider(
        MNEMONIC,
        `https://sepolia.infura.io/v3/${INFURA_KEY}`
      ),
      network_id: 11155111,
      gas: 5500000,
      gasPrice: 20000000000, // 20 gwei
      confirmations: 2,
      timeoutBlocks: 200,
      skipDryRun: true
    }
  },
  compilers: {
    solc: {
      version: "0.8.21"
    }
  }
};
```

#### Déploiement

```bash
truffle migrate --network sepolia
```

**Vérifier le déploiement** :
- Aller sur [Sepolia Etherscan](https://sepolia.etherscan.io/)
- Chercher l'adresse du contrat
- Vérifier les transactions

#### Configurer le Frontend

Mettre à jour `.env.local` :
```env
VITE_REACT_APP_OLIVE_CONTRACT_ADDRESS=0x... # Votre adresse Sepolia
```

---

## Mainnet Ethereum

### ⚠️ Attention : Frais de Gaz Réels

Le déploiement sur Mainnet coûte de l'ETH réel. Estimez les frais avant de procéder.

### Configuration

1. Créer un compte [Infura](https://infura.io/) pour Mainnet
2. Avoir suffisamment d'ETH pour les frais de gaz
3. Mettre à jour `truffle-config.js` :

```javascript
mainnet: {
  provider: () => new HDWalletProvider(
    MNEMONIC,
    `https://mainnet.infura.io/v3/${INFURA_KEY}`
  ),
  network_id: 1,
  gas: 5500000,
  gasPrice: 50000000000, // 50 gwei (ajuster selon le marché)
  confirmations: 5,
  timeoutBlocks: 200,
  skipDryRun: true
}
```

### Déploiement

```bash
truffle migrate --network mainnet
```

### Vérification du Contrat

Vérifier le code du contrat sur [Etherscan](https://etherscan.io/) :

1. Aller sur Etherscan
2. Chercher l'adresse du contrat
3. Cliquer "Verify and Publish"
4. Sélectionner Solidity 0.8.21
5. Coller le code de `OliveTraceability.sol`
6. Soumettre

---

## Déploiement Frontend

### Vercel (Recommandé)

1. **Préparer le projet** :
```bash
pnpm build
```

2. **Créer un compte [Vercel](https://vercel.com/)**

3. **Déployer** :
```bash
npm i -g vercel
vercel
```

4. **Configurer les variables d'environnement** :
   - Aller sur Vercel Dashboard
   - Projet → Settings → Environment Variables
   - Ajouter `VITE_REACT_APP_OLIVE_CONTRACT_ADDRESS`

### Netlify

1. **Préparer le projet** :
```bash
pnpm build
```

2. **Créer un compte [Netlify](https://netlify.com/)**

3. **Déployer** :
   - Connecter le repository GitHub
   - Configurer les variables d'environnement
   - Déployer

### Docker

1. **Créer un Dockerfile** :
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 5173
CMD ["npm", "run", "dev"]
```

2. **Construire l'image** :
```bash
docker build -t olivechain .
```

3. **Lancer le conteneur** :
```bash
docker run -p 5173:5173 olivechain
```

---

## Checklist de Déploiement

- [ ] Smart contract compilé sans erreurs
- [ ] Tests passés avec succès
- [ ] Adresse du contrat configurée dans le frontend
- [ ] MetaMask configuré pour le réseau
- [ ] Frontend construit sans erreurs
- [ ] Variables d'environnement configurées
- [ ] Application testée sur le réseau cible
- [ ] Contrat vérifié sur Etherscan (si applicable)
- [ ] Documentation mise à jour

---

## Dépannage

### Erreur : "Contract not found at address"

**Cause** : L'adresse du contrat est incorrecte ou le contrat n'est pas déployé.

**Solution** :
1. Vérifier l'adresse dans `useOliveContract.ts`
2. Vérifier que le contrat est déployé : `truffle migrate --network development`
3. Vérifier que MetaMask est connecté au bon réseau

### Erreur : "Insufficient funds for gas"

**Cause** : Le compte n'a pas assez d'ETH pour les frais de gaz.

**Solution** :
1. Pour Ganache : Utiliser un compte avec 100 ETH
2. Pour Testnet : Utiliser un [faucet](https://sepolia-faucet.pk910.de/)
3. Pour Mainnet : Acheter de l'ETH

### Erreur : "Network mismatch"

**Cause** : MetaMask est connecté à un réseau différent.

**Solution** :
1. Vérifier le réseau dans MetaMask
2. Vérifier l'ID de chaîne dans `truffle-config.js`
3. Changer le réseau dans MetaMask

---

## Support

Pour plus d'aide :
- Consulter la [documentation Truffle](https://trufflesuite.com/docs/)
- Consulter la [documentation Web3.js](https://web3js.readthedocs.io/)
- Consulter la [documentation Solidity](https://docs.soliditylang.org/)

---

**OliveChain** : Déploiement blockchain pour la traçabilité de l'huile d'olive 🫒
