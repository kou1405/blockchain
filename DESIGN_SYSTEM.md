# 🎨 Design System OliveChain

## Vue d'ensemble

Le design system OliveChain est une collection cohérente de composants, couleurs, typographies et modèles d'interaction conçus pour créer une expérience utilisateur élégante et sophistiquée.

## 🌈 Palette de Couleurs

### Couleurs Primaires

La palette est inspirée par les teintes naturelles de l'huile d'olive tunisienne.

| Couleur | Code OKLCH | Utilisation |
|---------|-----------|-------------|
| **Amber-700** | `oklch(0.55 0.2 60)` | Couleur primaire, boutons, accents |
| **Amber-600** | `oklch(0.58 0.19 60)` | Hover states, navigation active |
| **Amber-500** | `oklch(0.68 0.18 60)` | Éléments secondaires |
| **Amber-300** | `oklch(0.85 0.15 60)` | Arrière-plans légers |
| **Amber-50** | `oklch(0.98 0.01 60)` | Arrière-plans très clairs |

### Couleurs Sémantiques

| État | Couleur | Utilisation |
|------|---------|-------------|
| **Succès** | Green-500 | Confirmations, validations |
| **Avertissement** | Yellow-500 | Alertes, attention requise |
| **Erreur** | Red-500 | Erreurs, destructions |
| **Info** | Blue-500 | Informations, instructions |

### Contraste et Accessibilité

- **Ratio de contraste minimum** : 4.5:1 pour le texte normal
- **Ratio de contraste pour les grands textes** : 3:1
- **Vérification** : Tous les textes sur fond amber passent les tests WCAG AA

## 📝 Typographie

### Hiérarchie

```
H1 - 2xl (28px) - Bold - Titres de page
H2 - xl (20px) - Semibold - Titres de section
H3 - lg (18px) - Semibold - Sous-titres
Body - base (16px) - Regular - Texte principal
Small - sm (14px) - Regular - Texte secondaire
Tiny - xs (12px) - Regular - Labels, hints
```

### Famille de Police

- **Sans-serif** : Inter, Segoe UI, Roboto (par défaut Tailwind)
- **Monospace** : Fira Code (pour les adresses blockchain)

## 🎯 Composants Clés

### Boutons

#### Primaire
```tsx
<Button className="bg-amber-700 hover:bg-amber-800 text-white">
  Action
</Button>
```

#### Secondaire
```tsx
<Button variant="outline" className="border-amber-200">
  Action secondaire
</Button>
```

#### Danger
```tsx
<Button variant="destructive">
  Supprimer
</Button>
```

### Cartes

Les cartes utilisent des gradients subtils et des ombres douces :

```tsx
<Card className="border-amber-200 shadow-lg hover:shadow-xl transition-shadow">
  <CardHeader className="bg-gradient-to-r from-amber-50 to-orange-50">
    <CardTitle>Titre</CardTitle>
  </CardHeader>
  <CardContent>Contenu</CardContent>
</Card>
```

### Badges de Qualité

#### Extra Vierge
```tsx
<div className="bg-gradient-to-r from-green-400 to-emerald-500 text-white px-3 py-1.5 rounded-full">
  🏆 Extra Vierge
</div>
```

#### Vierge
```tsx
<div className="bg-gradient-to-r from-blue-400 to-cyan-500 text-white px-3 py-1.5 rounded-full">
  ⭐ Vierge
</div>
```

#### Lampante
```tsx
<div className="bg-gradient-to-r from-orange-400 to-yellow-500 text-white px-3 py-1.5 rounded-full">
  📦 Lampante
</div>
```

### Formulaires

```tsx
<div className="space-y-2">
  <Label className="text-amber-900">Champ</Label>
  <Input
    className="border-amber-200 focus:border-amber-700 focus:ring-amber-700"
    placeholder="Entrez une valeur"
  />
</div>
```

## 🎬 Animations et Transitions

### Transitions Standard

```css
transition: all 0.3s ease-in-out;
```

### Hover Effects

```css
hover:shadow-lg
hover:scale-105
hover:bg-opacity-90
```

### Loading States

```tsx
<Loader2 className="w-4 h-4 animate-spin" />
```

## 📐 Espacement

Utiliser l'échelle de Tailwind :

| Classe | Valeur |
|--------|--------|
| `p-2` | 0.5rem (8px) |
| `p-4` | 1rem (16px) |
| `p-6` | 1.5rem (24px) |
| `p-8` | 2rem (32px) |

## 🔲 Rayon des Coins

```css
--radius: 0.65rem; /* Rayon par défaut */
--radius-sm: calc(var(--radius) - 4px); /* Petits éléments */
--radius-md: calc(var(--radius) - 2px); /* Éléments moyens */
--radius-lg: var(--radius); /* Éléments grands */
--radius-xl: calc(var(--radius) + 4px); /* Très grands éléments */
```

## 🌓 Mode Sombre

Le mode sombre utilise les mêmes teintes amber mais avec des ajustements de luminosité :

```css
.dark {
  --primary: oklch(0.65 0.18 60); /* Amber-600 pour meilleure visibilité */
  --background: oklch(0.141 0.005 285.823); /* Fond très sombre */
  --foreground: oklch(0.85 0.005 65); /* Texte clair */
}
```

## 📱 Responsive Design

### Breakpoints

| Breakpoint | Largeur | Utilisation |
|-----------|---------|-------------|
| `sm` | 640px | Petits téléphones |
| `md` | 768px | Tablettes |
| `lg` | 1024px | Petits ordinateurs |
| `xl` | 1280px | Ordinateurs |
| `2xl` | 1536px | Grands écrans |

### Grilles Responsive

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
  {/* Contenu */}
</div>
```

## ♿ Accessibilité

### Critères WCAG 2.1 AA

- ✅ Contraste des couleurs : 4.5:1 minimum
- ✅ Taille de police : 16px minimum
- ✅ Focus visible : Tous les éléments interactifs
- ✅ Labels explicites : Tous les formulaires
- ✅ Navigation au clavier : Complètement supportée

### Icônes

Utiliser Lucide React pour la cohérence :

```tsx
import { Leaf, Droplet, CheckCircle, ShoppingCart } from 'lucide-react';

<Leaf className="w-4 h-4" /> // Agriculteur
<Droplet className="w-4 h-4" /> // Moulinier
<CheckCircle className="w-4 h-4" /> // Laboratoire
<ShoppingCart className="w-4 h-4" /> // Consommateur
```

## 🎪 Patterns et Modèles

### Card avec Gradient Header

```tsx
<Card className="border-amber-200 shadow-lg">
  <CardHeader className="bg-gradient-to-r from-amber-50 to-orange-50 border-b border-amber-200">
    <CardTitle>Titre</CardTitle>
  </CardHeader>
  <CardContent className="pt-6">Contenu</CardContent>
</Card>
```

### Alert avec Icône

```tsx
<Alert className="border-green-200 bg-green-50">
  <CheckCircle className="h-4 w-4 text-green-700" />
  <AlertDescription className="text-green-800">
    Message de succès
  </AlertDescription>
</Alert>
```

### Timeline

```tsx
<div className="flex gap-4">
  <div className="flex flex-col items-center">
    <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white">
      ✓
    </div>
    <div className="w-0.5 h-16 bg-green-300 my-2"></div>
  </div>
  <div>Contenu de l'événement</div>
</div>
```

## 🚀 Bonnes Pratiques

### À Faire ✅

- Utiliser les classes Tailwind prédéfinies
- Respecter l'espacement défini
- Utiliser les composants shadcn/ui
- Tester le contraste des couleurs
- Vérifier la responsivité sur mobile

### À Éviter ❌

- Hardcoder les couleurs (utiliser les variables CSS)
- Créer des espacements personnalisés
- Mélanger les systèmes de design
- Ignorer l'accessibilité
- Utiliser des polices non standard

## 📚 Ressources

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Components](https://ui.shadcn.com/)
- [Lucide Icons](https://lucide.dev/)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [OKLCH Color Picker](https://oklch.com/)

## 🔄 Maintenance

### Mise à jour des Couleurs

Les couleurs primaires sont définies dans `client/src/index.css` :

```css
:root {
  --primary: oklch(0.55 0.2 60); /* Modifier ici */
}
```

### Ajout de Nouveaux Composants

1. Créer le composant dans `client/src/components/OliveChain/`
2. Suivre les conventions de nommage
3. Utiliser les couleurs et espacements définis
4. Tester l'accessibilité
5. Documenter dans ce fichier

---

**OliveChain Design System** - Élégance et cohérence pour la traçabilité blockchain 🫒
