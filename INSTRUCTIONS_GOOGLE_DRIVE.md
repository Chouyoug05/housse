# 📸 INSTRUCTIONS SIMPLES - Images Google Drive

## 🎯 Comment ajouter des images avant/après depuis Google Drive

### Étape 1 : Préparer vos images dans Google Drive

1. **Uploadez vos images** dans Google Drive
2. **Clic droit** sur chaque image > **"Obtenir le lien"**
3. Changez les permissions en **"Tous ceux qui ont le lien peuvent voir"**
4. **Copiez le lien**

Le lien ressemble à :
```
https://drive.google.com/file/d/1a2b3c4d5e6f7g8h9i0j/view?usp=sharing
```

### Étape 2 : Modifier le fichier `assets/data/projects.json`

1. Ouvrez le fichier `assets/data/projects.json`
2. Pour chaque projet, remplacez :
   - `COLLEZ_ICI_LE_LIEN_GOOGLE_DRIVE_IMAGE_AVANT` par le lien de l'image "avant"
   - `COLLEZ_ICI_LE_LIEN_GOOGLE_DRIVE_IMAGE_APRES` par le lien de l'image "après"

**Exemple :**
```json
{
  "projects": [
    {
      "id": "project-1",
      "title": "Rénovation Cuisine Moderne",
      "location": "Chilly Mazarin",
      "beforeImage": "https://drive.google.com/file/d/1a2b3c4d5e6f7g8h9i0j/view?usp=sharing",
      "afterImage": "https://drive.google.com/file/d/9z8y7x6w5v4u3t2s1r0q/view?usp=sharing",
      "tag": "new",
      "tagLabel": "Nouveau",
      "features": [
        "Équipements haut de gamme",
        "Finitions soignées"
      ],
      "order": 1,
      "active": true
    }
  ]
}
```

### Étape 3 : Sauvegarder et rafraîchir

1. **Sauvegardez** le fichier `projects.json`
2. **Rafraîchissez** votre site
3. Les images s'afficheront automatiquement ! ✨

---

## 📝 Format des Liens Acceptés

Le système accepte plusieurs formats :

✅ **Lien de partage complet** :
```
https://drive.google.com/file/d/1a2b3c4d5e6f7g8h9i0j/view?usp=sharing
```

✅ **Lien ouvert** :
```
https://drive.google.com/open?id=1a2b3c4d5e6f7g8h9i0j
```

✅ **ID seul** (si vous préférez) :
```
1a2b3c4d5e6f7g8h9i0j
```

Tous seront automatiquement convertis en liens directs !

---

## ➕ Ajouter un Nouveau Projet

1. Ouvrez `assets/data/projects.json`
2. Ajoutez un nouvel objet dans le tableau `projects` :

```json
{
  "id": "project-3",
  "title": "Votre Titre",
  "location": "Votre Ville",
  "beforeImage": "LIEN_GOOGLE_DRIVE_AVANT",
  "afterImage": "LIEN_GOOGLE_DRIVE_APRES",
  "tag": "new",
  "tagLabel": "Nouveau",
  "features": [
    "Fonctionnalité 1",
    "Fonctionnalité 2"
  ],
  "order": 3,
  "active": true
}
```

3. Sauvegardez et rafraîchissez !

---

## 🎨 Tags Disponibles

- `"new"` → Badge "Nouveau"
- `"hot"` → Badge "Populaire"
- `"exclusive"` → Badge "Performance" ou "Complet"

Vous pouvez personnaliser le label avec `"tagLabel"`.

---

## ⚠️ IMPORTANT

- Les images doivent être partagées en **"Tous ceux qui ont le lien"** dans Google Drive
- Sinon, elles ne s'afficheront pas sur le site
- Testez le lien dans un nouvel onglet pour vérifier qu'il fonctionne

---

## 🚀 C'est tout !

Pas besoin d'admin, pas besoin de Firebase, juste :
1. Copier le lien Google Drive
2. Coller dans `projects.json`
3. Sauvegarder

Les images s'afficheront automatiquement avec le slider avant/après ! 🎉

