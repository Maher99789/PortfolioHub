# Modifier mon portfolio

Adresse : `https://<le-site>/admin/` (à garder en favori)

## La première fois : se connecter

1. Se connecter à GitHub avec le compte **Maher99789**.
2. Ouvrir [ce lien](https://github.com/settings/personal-access-tokens/new?name=Mon+portfolio&description=Dashboard+du+portfolio&target_name=Maher99789&expires_in=365&contents=write).
   La page est déjà presque remplie. Vérifier seulement :
   - **Repository access** : « Only select repositories », puis choisir `PortfolioHub`
   - **Permissions** : `Contents` sur « Read and write »
3. Cliquer sur **Generate token**, puis copier le code affiché.
4. Ouvrir `/admin/`, cliquer sur la connexion par jeton et coller le code.

Le navigateur s'en souvient. Il faut recommencer si on change d'ordinateur ou
de navigateur, si on se déconnecte, ou quand le jeton expire (après un an).

> Ce code est comme un mot de passe : ne l'envoyer à personne, et ne pas se
> connecter sur un ordinateur partagé.

## Tous les jours

| Je veux… | Je fais… |
| --- | --- |
| Ajouter un projet, une note ou une vidéo | Choisir la section à gauche → **Nouveau** → remplir → **Enregistrer** |
| Modifier | Cliquer sur l'élément → changer → **Enregistrer** |
| Supprimer | Cocher la case → **Supprimer** → confirmer |
| Changer l'ordre | **Réorganiser** |
| Changer mon CV | **CV** → **Remplacer** → choisir le PDF → **Enregistrer** |
| Changer la photo, le texte ou l'e-mail | **Accueil et contact** |

### Compléter la page d'un projet

Dans **Projets**, ouvrir un projet et remplir un ou plusieurs de ces champs
(tous facultatifs). Un champ vide n'apparaît pas sur le site.

- **Image principale** : la photo en haut de la page et sur la carte.
- **Détails du projet** : le problème, la solution, le résultat. On peut mettre
  des titres, des listes et des images.
- **Galerie** : plusieurs photos ou rendus 3D (JPG ou PNG). Elles sont
  compressées automatiquement.
- **Liens** : GitHub, vidéo, article…
- **Document PDF** : affiché tout en bas de la page (rapport, présentation…).

> L'adresse de la page vient du titre : si le titre change, l'ancien lien ne
> marche plus. Ne publier que des images qu'on a le droit de montrer.

Le site se met à jour tout seul quelques minutes après l'enregistrement.
En cas d'erreur, rien n'est perdu : chaque version est gardée sur GitHub.

---

## Partie technique

La page utilise [Sveltia CMS](https://sveltiacms.app/docs), configuré dans
`public/admin/config.yml`. Chaque enregistrement est un commit sur `main`, que
Vercel déploie.

| Section | Fichier |
| --- | --- |
| Projets | `src/content/projects.json` et `public/images/projects/`, `public/pdf/` |
| Notes PDF | `src/content/learning.json` et `public/learning/` |
| Vidéos | `src/content/simulation.json` et `public/simulation/` |
| Accueil et contact | `src/content/profile.json` et `public/images/` |
| CV | `src/content/cv.json` et `public/cv/` |

- **Sécurité** : la page est visible par tous, mais rien n'est modifiable sans
  un jeton valide. Un jeton se révoque sur GitHub (Settings → Developer settings).
- **Vercel** : importer le dépôt (preset Vite, dossier `dist`), avec `main` comme
  branche de production. `vercel.json` gère les liens directs comme `/projects`.
- **En local** : `npm run dev`, puis `http://localhost:5173/admin` dans Chrome ou
  Edge → « Travailler avec un dépôt local ». Aucun jeton n'est nécessaire.
