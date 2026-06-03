# 👥 Guide d'Utilisation OliveChain

Bienvenue sur **OliveChain**, la plateforme blockchain de traçabilité de l'huile d'olive tunisienne. Ce guide vous explique comment utiliser chaque interface.

## 📋 Table des Matières

1. [Connexion](#connexion)
2. [Interface Agriculteur](#interface-agriculteur)
3. [Interface Moulinier](#interface-moulinier)
4. [Interface Laboratoire](#interface-laboratoire)
5. [Interface Consommateur](#interface-consommateur)
6. [FAQ](#faq)

---

## 🔐 Connexion

### Étape 1 : Installer MetaMask

1. Télécharger [MetaMask](https://metamask.io/) pour votre navigateur
2. Créer un compte ou importer un portefeuille existant
3. Sauvegarder votre phrase de récupération en sécurité

### Étape 2 : Configurer le Réseau

1. Cliquer sur le sélecteur de réseau (en haut à gauche de MetaMask)
2. Cliquer sur "Ajouter un réseau"
3. Remplir les informations :
   - **Nom du réseau** : Ganache Local (ou Sepolia pour testnet)
   - **URL RPC** : http://localhost:8545 (ou https://sepolia.infura.io/v3/YOUR_KEY)
   - **ID de chaîne** : 1337 (ou 11155111 pour Sepolia)
   - **Symbole** : ETH

### Étape 3 : Connecter à OliveChain

1. Ouvrir l'application OliveChain
2. Cliquer sur "Connecter MetaMask"
3. Approuver la connexion dans MetaMask
4. Vous êtes maintenant connecté !

---

## 🌾 Interface Agriculteur

L'interface Agriculteur vous permet de **créer un nouveau lot d'olives**.

### Créer une Récolte

1. Aller à l'onglet **"Agriculteur"**
2. Remplir le formulaire :

| Champ | Exemple | Description |
|-------|---------|-------------|
| **Variété d'olive** | Oueslati | Type d'olive récolté |
| **Région de récolte** | Kairouan | Région d'origine |
| **Date de récolte** | 10/11/2025 | Quand les olives ont été récoltées |
| **Quantité (kg)** | 1000 | Poids total récolté |

3. Cliquer sur **"Créer le lot"**
4. Approuver la transaction dans MetaMask
5. Attendre la confirmation (quelques secondes)
6. ✅ Le lot est créé avec le statut **"Récolté"**

### Informations Importantes

- 📝 **Notez l'ID du lot** : Vous en aurez besoin pour les étapes suivantes
- 🔒 Les données sont immuables : Elles ne peuvent pas être modifiées
- ⏱️ **Délai** : La création prend 15-30 secondes selon le réseau

### Exemple

```
Variété: Oueslati
Région: Kairouan
Date: 10/11/2025
Quantité: 1000 kg

→ Lot #1 créé ✓
```

---

## 🏭 Interface Moulinier

L'interface Moulinier vous permet d'**enregistrer le pressage des olives**.

### Enregistrer le Pressage

1. Aller à l'onglet **"Moulinier"**
2. Remplir le formulaire :

| Champ | Exemple | Description |
|-------|---------|-------------|
| **ID du lot** | 1 | ID du lot créé par l'agriculteur |
| **Méthode de pressage** | Pressage à froid | Comment les olives ont été pressées |
| **Date du pressage** | 15/11/2025 | Quand le pressage a eu lieu |

3. Cliquer sur **"Enregistrer le pressage"**
4. Approuver la transaction dans MetaMask
5. Attendre la confirmation
6. ✅ Le lot passe au statut **"Pressé au moulin"**

### Méthodes de Pressage Courantes

- **Pressage à froid** : Température < 27°C, meilleure qualité
- **Pressage traditionnel** : Méthode classique tunisienne
- **Pressage centrifuge** : Méthode moderne rapide
- **Pressage à chaud** : Rendement plus élevé

### Exemple

```
ID du lot: 1
Méthode: Pressage à froid
Date: 15/11/2025

→ Lot #1 pressé ✓
```

---

## 🧪 Interface Laboratoire

L'interface Laboratoire vous permet de **certifier le taux d'acidité** (immuable).

### Certifier un Lot

1. Aller à l'onglet **"Laboratoire"**
2. Remplir le formulaire :

| Champ | Exemple | Description |
|-------|---------|-------------|
| **ID du lot** | 1 | ID du lot à certifier |
| **Taux d'acidité** | 500 | Acidité en millièmes (500 = 0.5%) |

3. **Voir la classification automatique** :
   - Le système calcule automatiquement la qualité
   - Voir le résultat dans la boîte bleue

4. Cliquer sur **"Certifier le lot"**
5. Approuver la transaction dans MetaMask
6. ✅ Le lot passe au statut **"Certifié"**

### Classification de Qualité

| Classification | Acidité | Qualité |
|---|---|---|
| 🏆 **Extra Vierge** | ≤ 0.8% | Excellente |
| ⭐ **Vierge** | ≤ 2% | Bonne |
| 📦 **Lampante** | > 2% | Courante |

### Format du Taux d'Acidité

- **500** = 0.5% (Extra Vierge)
- **1000** = 1.0% (Vierge)
- **1500** = 1.5% (Vierge)
- **2000** = 2.0% (Vierge)
- **3000** = 3.0% (Lampante)

### ⚠️ Important

- 🔒 **Immuable** : Une fois certifié, le taux d'acidité ne peut JAMAIS être modifié
- 📋 **Responsabilité** : Vérifier le taux avant de certifier
- ✓ **Seul le laboratoire agréé** peut certifier

### Exemple

```
ID du lot: 1
Taux d'acidité: 500 (0.5%)

Classification: 🏆 Extra Vierge
→ Lot #1 certifié ✓
```

---

## 🛒 Interface Consommateur

L'interface Consommateur vous permet de **consulter l'historique complet** d'un lot.

### Rechercher un Lot

1. Aller à l'onglet **"Consommateur"**
2. Entrer l'**ID du lot** (ex: 1)
3. Cliquer sur le bouton **"Rechercher"** (icône loupe)
4. Attendre le chargement
5. 📊 Voir l'historique complet

### Informations Affichées

#### 1. Informations Générales

- **ID du lot** : Identifiant unique
- **Variété** : Type d'olive
- **Région** : Région d'origine
- **Classification** : Extra Vierge / Vierge / Lampante
- **Taux d'acidité** : Pourcentage exact

#### 2. Historique de Traçabilité

**Récolte** 🌾
- Variété et région
- Date et quantité
- Adresse de l'agriculteur

**Pressage** 🏭
- Méthode utilisée
- Date du pressage
- Adresse du moulinier

**Certification** 🧪
- Classification de qualité
- Taux d'acidité exact
- Date de certification
- Adresse du laboratoire

**Mise en Vente** 🛍️
- Statut final

#### 3. Transparence Blockchain

- 🔗 Dates de création et mise à jour
- 🔒 Données verrouillées (immuables)
- ✓ Vérifiées sur la blockchain

### Exemple de Consultation

```
Recherche: Lot #1

Résultat:
├─ 🏆 Extra Vierge (0.5% acidité)
├─ 🌾 Récolte
│  ├─ Oueslati, Kairouan
│  ├─ 10/11/2025, 1000 kg
│  └─ Agriculteur: 0x90F8...
├─ 🏭 Pressage
│  ├─ Pressage à froid
│  ├─ 15/11/2025
│  └─ Moulinier: 0xABC1...
├─ 🧪 Certification
│  ├─ Extra Vierge
│  ├─ 0.5% acidité
│  ├─ 20/11/2025
│  └─ Laboratoire: 0xDEF2...
└─ 🛍️ Mis en vente
```

---

## ❓ FAQ

### Q: Combien coûte une transaction ?

**R:** Les frais dépendent du réseau :
- **Ganache (local)** : Gratuit
- **Sepolia (testnet)** : Quelques centimes
- **Mainnet (réel)** : 5-50$ selon la congestion

### Q: Puis-je modifier les données après création ?

**R:** Non, les données sont immuables. Seul le statut peut avancer (Récolté → Pressé → Certifié → Mis en vente).

### Q: Que faire si je me trompe de taux d'acidité ?

**R:** Malheureusement, une fois certifié, le taux ne peut pas être modifié. Créez un nouveau lot si nécessaire.

### Q: Combien de temps prend une transaction ?

**R:** 
- **Ganache** : 1-2 secondes
- **Sepolia** : 15-30 secondes
- **Mainnet** : 15 secondes à plusieurs minutes

### Q: Comment puis-je vérifier une transaction ?

**R:** 
1. Cliquer sur le hash de transaction dans MetaMask
2. Aller sur Etherscan (ou l'explorateur du réseau)
3. Voir tous les détails

### Q: Puis-je utiliser OliveChain sans MetaMask ?

**R:** Non, MetaMask est obligatoire pour signer les transactions blockchain.

### Q: Mes données sont-elles privées ?

**R:** Non, la blockchain est publique. Toutes les données sont visibles. Utilisez des adresses anonymes si vous voulez de la confidentialité.

### Q: Que faire si j'ai oublié mon ID de lot ?

**R:** Vous pouvez :
1. Vérifier dans MetaMask l'historique des transactions
2. Chercher sur Etherscan avec votre adresse
3. Demander à l'agriculteur

### Q: Comment contacter le support ?

**R:** Pour les problèmes techniques :
- Consulter la [documentation](./README.md)
- Vérifier le [guide de déploiement](./DEPLOYMENT.md)
- Consulter le [design system](./DESIGN_SYSTEM.md)

---

## 🎓 Tutoriel Complet

### Scénario : Tracer une Bouteille d'Huile

**Jour 1 - Agriculteur**
1. Créer un lot : Oueslati, Kairouan, 1000 kg
2. Obtenir l'ID : #42

**Jour 2 - Moulinier**
1. Enregistrer le pressage : Lot #42
2. Méthode : Pressage à froid

**Jour 3 - Laboratoire**
1. Tester l'acidité : 0.4%
2. Certifier : Lot #42 → Extra Vierge

**Jour 4 - Consommateur**
1. Consulter : Lot #42
2. Voir l'historique complet
3. Acheter en confiance !

---

## 📞 Support

Pour toute question ou problème :

1. **Vérifier la FAQ** ci-dessus
2. **Consulter la documentation** : [README.md](./README.md)
3. **Vérifier le déploiement** : [DEPLOYMENT.md](./DEPLOYMENT.md)
4. **Comprendre le design** : [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md)

---

**OliveChain** - Traçabilité blockchain pour l'authenticité de l'huile d'olive tunisienne 🫒

*Dernière mise à jour : Mars 2026*
