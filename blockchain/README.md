# OliveChain - Smart Contract Blockchain

## Vue d'ensemble

**OliveChain** est un système de traçabilité décentralisé pour l'huile d'olive tunisienne basé sur la blockchain Ethereum. Le smart contract `OliveTraceability.sol` gère le cycle de vie complet des lots d'olives avec immuabilité des données et contrôle d'accès granulaire.

## Architecture du Smart Contract

### Structure OliveBatch

Chaque lot d'olives est représenté par la structure `OliveBatch` contenant :

- **Identifiant** : ID unique du lot (auto-incrémenté)
- **Récolte** : Variété (ex: Oueslati), région (ex: Kairouan), date, quantité, adresse de l'agriculteur
- **Pressage** : Date, méthode, adresse du moulinier
- **Certification** : Taux d'acidité (immuable), classification automatique, date, adresse du laboratoire
- **État** : Cycle de vie avec 4 états (Récolté → Pressé → Certifié → Mis en vente)

### États du Cycle de Vie

1. **Récolté** : Lot créé par l'agriculteur
2. **Pressé au moulin** : Moulinier enregistre le pressage
3. **Certifié** : Laboratoire agréé valide le taux d'acidité
4. **Mis en vente** : Lot prêt pour la commercialisation

### Classification Automatique de Qualité

Le taux d'acidité détermine automatiquement la classification :

- **Extra Vierge** : Acidité ≤ 0.8%
- **Vierge** : Acidité ≤ 2%
- **Lampante** : Acidité > 2%

## Fonctionnalités Principales

### Pour les Agriculteurs

```solidity
createBatch(variety, region, harvestDate, harvestQuantity)
```

Crée un nouveau lot d'olives. Retourne l'ID du lot créé.

**Exemple** :
```solidity
createBatch("Oueslati", "Kairouan", 1704067200, 1000)
// Retourne : 1 (ID du lot)
```

### Pour les Moulins (Autorisés)

```solidity
recordPressing(batchId, pressingMethod, pressDate)
```

Enregistre les détails du pressage. Transition de l'état "Récolté" à "Pressé au moulin".

**Exemple** :
```solidity
recordPressing(1, "Pressage a froid", 1704153600)
```

### Pour le Laboratoire Agréé (Autorisé)

```solidity
certifyBatch(batchId, acidity)
```

Enregistre le taux d'acidité de manière **immuable**. Classification automatique. Transition à "Certifié".

**Exemple** :
```solidity
certifyBatch(1, 500)  // 0.5% - Extra Vierge
certifyBatch(1, 1500) // 1.5% - Vierge
certifyBatch(1, 3000) // 3.0% - Lampante
```

### Pour les Consommateurs (Consultation Publique)

```solidity
getBatch(batchId)
getBatchStatus(batchId)
getBatchQuality(batchId)
getBatchAcidity(batchId)
```

Consultation transparente de l'historique complet d'un lot.

## Contrôle d'Accès

- **Propriétaire** : Peut autoriser/révoquer moulins et laboratoires
- **Laboratoires Autorisés** : Seuls autorisés à certifier les taux d'acidité
- **Moulins Autorisés** : Seuls autorisés à enregistrer le pressage
- **Agriculteurs** : Peuvent créer des lots
- **Consommateurs** : Accès public en lecture seule

## Immuabilité des Données

Une fois le taux d'acidité enregistré et verrouillé (`acidityLocked = true`), il **ne peut jamais être modifié**. Cela garantit l'intégrité des données de certification.

## Événements Blockchain

Le contrat émet des événements pour chaque action importante :

- `BatchCreated` : Nouveau lot créé
- `BatchPressed` : Pressage enregistré
- `BatchCertified` : Certification avec taux d'acidité
- `BatchForSale` : Lot mis en vente
- `CertifierAuthorized/Revoked` : Gestion des laboratoires
- `MillerAuthorized/Revoked` : Gestion des moulins

## Déploiement

### Prérequis

- Node.js 14+
- Truffle Framework
- Ganache CLI (pour tests locaux)

### Installation

```bash
cd blockchain
npm install -g truffle ganache-cli
```

### Compilation

```bash
truffle compile
```

### Tests

```bash
ganache-cli &
truffle test
```

### Déploiement

```bash
truffle migrate --network development
```

## Intégration Frontend

Le smart contract est intégré avec le frontend React via **Web3.js**. Les composants React peuvent :

1. Créer des lots d'olives
2. Enregistrer le pressage
3. Certifier les taux d'acidité
4. Consulter l'historique complet
5. Afficher la classification de qualité

## Sécurité

- **Modifieurs** : Contrôle d'accès strict avec `onlyOwner`, `onlyAuthorizedCertifier`, `onlyAuthorizedMiller`
- **Validation** : Vérification des paramètres et des états
- **Immuabilité** : Taux d'acidité verrouillé après certification
- **Événements** : Traçabilité complète des actions

## Scénario de Test Complet

### Étape 1 : Agriculteur crée un lot

```
Agriculteur (0xAAA...) → createBatch("Oueslati", "Kairouan", ...)
Résultat : Lot #1 créé, statut "Récolté"
```

### Étape 2 : Moulinier enregistre le pressage

```
Moulinier (0xBBB...) → recordPressing(1, "Pressage a froid", ...)
Résultat : Lot #1 statut "Pressé au moulin"
```

### Étape 3 : Laboratoire certifie le taux d'acidité

```
Laboratoire (0xCCC...) → certifyBatch(1, 500)
Résultat : Lot #1 certifié "Extra Vierge", taux d'acidité 0.5% (immuable)
```

### Étape 4 : Consommateur consulte l'historique

```
Consommateur (0xDDD...) → getBatch(1)
Résultat : Historique complet visible (variété, région, moulin, taux d'acidité, qualité)
```

## Fichiers du Projet

```
blockchain/
├── contracts/
│   └── OliveTraceability.sol      # Smart contract principal
├── migrations/
│   └── 2_deploy_contracts.js      # Script de déploiement
├── test/
│   └── OliveTraceability.test.js  # Tests complets
├── truffle-config.js              # Configuration Truffle
└── README.md                       # Cette documentation
```

## Licence

MIT
