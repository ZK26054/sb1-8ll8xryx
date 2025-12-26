# Dossier des Photos Produits

## 📸 Instructions pour ajouter vos photos

### Structure des dossiers
```
public/products/
├── classique-noir/
│   ├── front.jpg
│   ├── back.jpg
│   └── detail.jpg
├── classique-blanc/
│   ├── front.jpg
│   ├── back.jpg
│   └── detail.jpg
├── classique-vert/
│   ├── front.jpg
│   ├── back.jpg
│   └── detail.jpg
├── scpncq/
│   ├── front.jpg
│   ├── back.jpg
│   └── detail.jpg
├── scplcq/
│   ├── noir-front.jpg
│   ├── noir-back.jpg
│   ├── blanc-front.jpg
│   └── blanc-back.jpg
├── scpncq-sk-limited/
│   ├── front.jpg
│   ├── back.jpg
│   └── detail.jpg
└── reunion-limited/
    ├── front.jpg
    ├── back.jpg
    └── detail.jpg
```

## 📝 Format des images recommandé
- **Format:** JPG ou PNG
- **Dimensions:** 1200x1200px minimum (format carré)
- **Poids:** Moins de 500KB par image (pour performances)
- **Nom:** Minuscules, sans espaces (utilisez des tirets)

## 🔄 Après avoir ajouté vos photos

1. Placez vos photos dans les sous-dossiers correspondants
2. Modifiez le fichier `data/products.ts` pour pointer vers vos images
3. Utilisez le format : `/products/nom-produit/nom-image.jpg`

### Exemple dans products.ts :
```typescript
images: [
  '/products/classique-noir/front.jpg',
  '/products/classique-noir/back.jpg',
  '/products/classique-noir/detail.jpg'
]
```

## ✅ Checklist
- [ ] J'ai créé un dossier pour chaque produit
- [ ] J'ai nommé mes images de façon cohérente
- [ ] J'ai optimisé la taille de mes images
- [ ] J'ai mis à jour le fichier products.ts
- [ ] J'ai testé que les images s'affichent correctement
