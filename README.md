# 🫒 OliveChain - Traçabilité Blockchain de l'Huile d'Olive Tunisienne

**OliveChain** est une plateforme blockchain élégante et sophistiquée permettant de garantir l'origine et la qualité de l'huile d'olive tunisienne. Le système enregistre chaque étape du processus (récolte, pressage, certification) de manière immuable sur la blockchain Ethereum.

## 🎯 Objectifs Principaux

- **Traçabilité complète** : Du producteur au consommateur avec données immuables
- **Certification immuable** : Le taux d'acidité ne peut jamais être modifié une fois enregistré
- **Classification automatique** : Extra Vierge (≤0.8%), Vierge (≤2%), Lampante (>2%)
- **Transparence** : Consultation publique de l'historique complet
- **Contrôle d'accès** : Seul le laboratoire agréé peut certifier le taux d'acidité

## 🏗️ Architecture

### Structure du Projet

```
olive-chain/
├── blockchain/                    # Contrats Solidity et configuration Truffle
│   ├── contracts/
│   │   └── OliveTraceability.sol  # Smart contract principal
│   ├── migrations/
│   │   └── 2_deploy_contracts.js  # Script de déploiement
│   ├── test/
│   │   └── OliveTraceability.test.js # Tests complets
│   ├── truffle-config.js          # Configuration Truffle
│   └── README.md                  # Documentation blockchain
├── client/                        # Frontend React
│   ├── src/
│   │   ├── hooks/
│   │   │   ├── useWeb3.ts         # Gestion de la connexion Web3
│   │   │   └── useOliveContract.ts # Interaction avec le smart contract
│   │   ├── components/
│   │   │   └── OliveChain/
│   │   │       ├── HarvesterInterface.tsx   # Interface Agriculteur
│   │   │       ├── MillerInterface.tsx      # Interface Moulinier
│   │   │       ├── CertifierInterface.tsx   # Interface Laboratoire
│   │   │       └── ConsumerInterface.tsx    # Interface Consommateur
│   │   └── pages/
│   │       ├── Dashboard.tsx      # Dashboard principal
│   │       └── Home.tsx           # Page d'accueil
│   └── index.html
├── drizzle/                       # Schéma de base de données (optionnel)
├── server/                        # Backend Express/tRPC (optionnel)
├── package.json
├── todo.md                        # Suivi des tâches
└── README.md                      # Cette documentation
```

## 🚀 Démarrage Rapide

### Prérequis

Vérifiez que ces outils sont installés (`-v` pour confirmer) :

- Node.js 14+ → `node -v`
- pnpm → `pnpm -v`
- Truffle → `truffle version`
- Ganache CLI → `ganache-cli --version`

```bash
# Installation si nécessaire
npm install -g truffle ganache-cli pnpm
```

### Installation (une seule fois)

```bash
# Dépendances du frontend
cd C:\Users\Lenovo\Desktop\olive-chain
pnpm install

# Dépendances blockchain
cd blockchain
npm install
```

### Développement Local

Ouvrez **3 terminaux séparés** et suivez l'ordre ci-dessous.

#### Terminal 1 — Démarrer Ganache (laisser ouvert)

```bash
cd C:\Users\Lenovo\Desktop\olive-chain
ganache-cli --deterministic --host 0.0.0.0 --db ./ganache-data
```

> ✅ Attendez : `Listening on 0.0.0.0:8545`  
> ⚠️ Ne jamais fermer ce terminal pendant l'utilisation

#### Terminal 2 — Déployer le contrat et autoriser les rôles

```bash
cd C:\Users\Lenovo\Desktop\olive-chain\blockchain

# Étape 1 : déployer le smart contract
truffle migrate --reset

# Étape 2 : autoriser Moulinier et Laboratoire
node authorize_roles.js
```

> ✅ Résultat attendu :
> ```
> 📄 عنوان العقد: 0x...
> ✅ Moulinier مُصرَّح
> ✅ Laboratoire مُصرَّح
> 🎉 جاهز! شغّل الآن: pnpm dev
> ```
>
> ⚠️ `authorize_roles.js` doit être relancé après chaque `truffle migrate --reset`

#### Terminal 3 — Démarrer le frontend

```bash
cd C:\Users\Lenovo\Desktop\olive-chain
pnpm dev
```

L'application sera accessible à `http://localhost:5173`

## 📖 Utilisation

### 1. Interface Agriculteur

**Créer une récolte** :
- Variété : Oueslati
- Région : Kairouan
- Date de récolte : Sélectionner une date
- Quantité : 1000 kg

**Résultat** : Lot créé avec statut "Récolté"

### 2. Interface Moulinier

**Enregistrer le pressage** :
- ID du lot : 1 (du lot créé)
- Méthode : Pressage à froid
- Date du pressage : Sélectionner une date

**Résultat** : Lot passe au statut "Pressé au moulin"

### 3. Interface Laboratoire

**Certifier le taux d'acidité** :
- ID du lot : 1
- Taux d'acidité : 500 (= 0.5%)

**Classification automatique** :
- 500 (0.5%) → Extra Vierge ✓
- 1500 (1.5%) → Vierge
- 3000 (3.0%) → Lampante

**Résultat** : Lot certifié, taux d'acidité verrouillé (immuable)

### 4. Interface Consommateur

**Consulter un lot** :
1. Entrer l'ID du lot (ex: 1)
2. Cliquer sur "Rechercher"
3. Voir l'historique complet :
   - Variété et région
   - Date et quantité de récolte
   - Détails du pressage
   - Taux d'acidité et classification
   - Adresses des acteurs impliqués

## 🔐 Sécurité

### Contrôle d'Accès

- **Propriétaire** : Peut autoriser/révoquer moulins et laboratoires
- **Laboratoires Autorisés** : Seuls autorisés à certifier les taux d'acidité
- **Moulins Autorisés** : Seuls autorisés à enregistrer le pressage
- **Agriculteurs** : Peuvent créer des lots
- **Consommateurs** : Accès public en lecture seule

### Immuabilité

Une fois le taux d'acidité enregistré et verrouillé (`acidityLocked = true`), il **ne peut jamais être modifié**. Cela garantit l'intégrité des données de certification.

## 🧪 Tests

### Tester le Smart Contract

```bash
cd blockchain
ganache-cli &
truffle test
```

Tests inclus :
- ✅ Création de lots
- ✅ Enregistrement du pressage
- ✅ Certification avec taux d'acidité
- ✅ Classification automatique
- ✅ Immuabilité du taux d'acidité
- ✅ Contrôle d'accès
- ✅ Consultation publique

### Scénario de Test Complet

1. **Agriculteur crée un lot** :
   ```
   Variété: Oueslati
   Région: Kairouan
   Date: 10/11/2025
   Quantité: 1000 kg
   → Lot #1 créé, statut "Récolté"
   ```

2. **Moulinier enregistre le pressage** :
   ```
   Lot #1
   Méthode: Pressage à froid
   Date: 15/11/2025
   → Lot #1 statut "Pressé au moulin"
   ```

3. **Laboratoire certifie** :
   ```
   Lot #1
   Acidité: 500 (0.5%)
   → Lot #1 certifié "Extra Vierge", taux verrouillé
   ```

4. **Consommateur consulte** :
   ```
   Recherche: Lot #1
   → Historique complet visible
   → Transparence blockchain garantie
   ```

## 🎨 Design

### Palette de Couleurs

Inspirée par les teintes de l'huile d'olive tunisienne :

- **Primaire** : Amber-700 (#b45309) - Huile d'olive
- **Secondaire** : Orange-50 (#fff7ed) - Fond clair
- **Accent** : Green-500 (#22c55e) - Certification
- **Alerte** : Red-600 (#dc2626) - Erreurs

### Composants

- **Formulaires** : Champs de saisie élégants avec validation
- **Tableaux** : Affichage chronologique de l'historique
- **Badges** : Classification de qualité avec couleurs
- **Icônes** : Lucide React pour une cohérence visuelle
- **Animations** : Transitions fluides et spinners de chargement

## 📱 Responsivité

L'application est entièrement responsive :
- **Desktop** : Grille multi-colonnes
- **Tablet** : Adaptation des colonnes
- **Mobile** : Interface mono-colonne optimisée

## 🔧 Configuration Avancée

### Variables d'Environnement

```env
# Adresse du smart contract
VITE_REACT_APP_OLIVE_CONTRACT_ADDRESS=0x...

# Réseau Ethereum (optionnel)
VITE_ETHEREUM_NETWORK=localhost
VITE_ETHEREUM_RPC_URL=http://localhost:8545
```

### Déploiement sur Testnet

Pour déployer sur Sepolia ou Goerli :

1. Installer `@truffle/hdwallet-provider` :
```bash
npm install @truffle/hdwallet-provider
```

2. Configurer `blockchain/truffle-config.js` :
```javascript
const HDWalletProvider = require('@truffle/hdwallet-provider');

module.exports = {
  networks: {
    sepolia: {
      provider: () => new HDWalletProvider(
        process.env.MNEMONIC,
        `https://sepolia.infura.io/v3/${process.env.INFURA_KEY}`
      ),
      network_id: 11155111,
    }
  }
};
```

3. Déployer :
```bash
truffle migrate --network sepolia
```

## 📚 Documentation Supplémentaire

- **Smart Contract** : Voir `blockchain/README.md`
- **Tests** : Voir `blockchain/test/OliveTraceability.test.js`
- **API Web3** : [Web3.js Documentation](https://web3js.readthedocs.io/)
- **Solidity** : [Solidity Documentation](https://docs.soliditylang.org/)

## 🤝 Contribution

Pour contribuer au projet :

1. Créer une branche : `git checkout -b feature/ma-fonctionnalite`
2. Commiter les changements : `git commit -m "Ajouter ma fonctionnalité"`
3. Pousser la branche : `git push origin feature/ma-fonctionnalite`
4. Ouvrir une Pull Request

## 📄 Licence

MIT

## 👥 Auteurs

Développé pour la traçabilité de l'huile d'olive tunisienne sur blockchain.

## 🙏 Remerciements

- Inspiré par les normes de qualité de l'huile d'olive tunisienne
- Utilise Solidity, Web3.js, React, et Tailwind CSS
- Déployable sur Ethereum et testnets

---

**OliveChain** : Traçabilité blockchain pour l'authenticité de l'huile d'olive tunisienne 🫒