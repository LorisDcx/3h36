# Plan d’attaque — acquisition BTP en Savoie

## Décision de départ

Une seule offre à tester : **site d’acquisition pour artisans et entreprises du bâtiment de 2 à 30 salariés en Savoie, à partir de 2 500 € HT**.

La promesse publicitaire et la landing doivent rester identiques :

> Un site conçu pour transformer vos recherches locales en demandes de devis qualifiées.

Le test à 200 € sert à apprendre quelles recherches et quels messages produisent une demande crédible. Il ne peut pas, à lui seul, prouver une rentabilité durable.

## Ce qui est déjà préparé dans le site

- Landing dédiée : `/site-internet-batiment-savoie`.
- Offre, cible, problèmes, livrables, prix et CTA unique « Recevoir mon diagnostic gratuit ».
- Formulaire BTP court : nom, entreprise, site actuel, e-mail, téléphone et besoin principal.
- Événements : `batiment_diagnostic_cta_click`, `batiment_diagnostic_form_start`, `generate_lead` après succès serveur et `batiment_diagnostic_form_error`.
- Attribution normalisée uniquement après consentement Analytics ; aucune donnée de formulaire n’est envoyée à GA4.
- La navigation générale est retirée de cette landing et de `/offre-lancement` pour conserver un parcours focalisé.
- Les trois formulaires sont protégés par validation, honeypot et une limite mémoire légère. Prévoir tout de même une protection Edge/Turnstile avant une diffusion à fort volume.

## Feu vert impératif avant la dépense média

1. Compléter le numéro de téléphone réel dans `lib/site-data.ts` ; le footer et la landing l’afficheront automatiquement.
2. Fournir les trois profils réels : photo, prénom/nom, spécialité, rôle, profil LinkedIn ou portfolio. Ne pas publier de carte fictive.
3. Obtenir au moins cinq avis Google authentiques au total et publier une preuve client autorisée. Ne jamais inventer un chiffre, un avis ou une étude de cas.
4. Finaliser les mentions légales, la confidentialité et l’hébergeur réellement utilisé.
5. Configurer les variables Resend en production puis faire un envoi réel depuis un ordinateur et un mobile.
6. Dans GA4, vérifier `generate_lead` dans DebugView puis le marquer comme **événement clé**. Lier GA4 à Google Ads, activer l’auto-tagging et importer cette conversion. La passer en primaire dans Google Ads seulement si elle doit piloter les enchères.
7. Compléter la fiche Google Business avec l’activité, le téléphone, les horaires, les zones réellement couvertes, les services, les photos et le lien de landing.
8. Préparer les créneaux de réponse rapide et suivre chaque demande dans le fichier `pilotage-acquisition-btp.xlsx`.

## Ordre de travail conseillé

### J-7 à J-3 — rendre l’offre crédible

1. Ajouter les personnes, rôles, photos et téléphone.
2. Demander des avis à chaque client ou partenaire ayant réellement bénéficié du travail — sans filtrer selon leur satisfaction.
3. Valider le projet client relié à la landing et les informations qu’il est possible d’affirmer publiquement.
4. Vérifier que la fiche Google Business et le site utilisent exactement les mêmes coordonnées et zones.

### J-2 — recette du tunnel

1. Tester le formulaire depuis ordinateur puis mobile.
2. Confirmer réception de l’e-mail Resend, réponse à l’adresse du prospect et contenu des champs.
3. Vérifier que `generate_lead` part une seule fois après le succès, jamais au clic sur le bouton.
4. Vérifier le consentement : pas d’e-mail, téléphone, message ou paramètre UTM contenant des données personnelles dans GA4.
5. Lancer un clic de test depuis une URL non-Google avec une convention UTM documentée. Pour Google Ads, l’auto-tagging/GCLID reste la mesure principale.

### J0 à J+14 — test Search resserré

- Une campagne Search uniquement.
- Budget indicatif : 14 € HT/jour pendant 14 jours (196 € ; garder le reliquat de 4 € comme marge).
- Chambéry et les zones réellement couvertes, jamais national par défaut.
- Mots-clés exacts et expression au départ ; pas de large tant que les conversions et retours commerciaux ne sont pas propres.
- Pas de Performance Max, Display ni réseau partenaire pendant le test initial.
- Revoir les termes de recherche tous les deux jours ; enrichir les négatifs avec les recherches réellement hors cible.
- Écrire chaque prospect, sa source, le terme/campagne, le statut et la prochaine action dans le tableau.

### J+14 — décision

Ne pas décider sur le CPC seul. Répondre à ces quatre questions :

1. Quelles recherches déclenchent vraiment les annonces ?
2. Le message et la landing amènent-ils des demandes suffisamment détaillées ?
3. Au moins une demande est-elle commercialement crédible et dans la zone ?
4. Les éléments hors cible sont-ils explicables et corrigeables par les mots-clés, l’annonce, la landing ou le formulaire ?

## Réponse commerciale prête à l’emploi

### Accusé de réception immédiat

> Bonjour [Prénom],
>
> Merci pour votre demande. Je regarde votre activité, votre site actuel et votre objectif afin de revenir vers vous avec les premiers points utiles sous un jour ouvré.
>
> À bientôt,
> Loris — 3h36 Agency

### Réponse personnelle le jour même

> Bonjour [Prénom],
>
> J’ai regardé [entreprise/site]. Je vois déjà trois points à travailler :
>
> 1. [Offre ou prestation insuffisamment claire]
> 2. [Preuve ou réalisation manquante]
> 3. [Frein dans le parcours de demande]
>
> Si le sujet est toujours d’actualité, je vous propose un échange de [20/30] minutes pour préciser vos métiers prioritaires, votre zone et le type de chantiers que vous cherchez à développer.
>
> Bien à vous,
> Loris

### Relance J+2

> Bonjour [Prénom], je me permets de revenir vers vous : avez-vous eu le temps de regarder les premiers points partagés ? Je peux vous proposer un créneau si vous souhaitez les approfondir.

### Relance J+7

> Bonjour [Prénom], je clôture le suivi si ce n’est plus une priorité pour le moment. Si votre projet revient sur la table, je resterai disponible pour reprendre l’échange.

## Demander des avis Google sans se mettre en risque

Message à envoyer à toute personne ayant réellement travaillé avec 3h36, sans demander une note précise ni filtrer les personnes satisfaites :

> Bonjour [Prénom],
>
> Merci encore pour notre collaboration. Si tu souhaites partager un retour honnête sur le travail réalisé ensemble, voici le lien pour laisser un avis Google : [lien].
>
> Ton retour nous aide beaucoup. Merci !

Google autorise le lien ou QR code de demande d’avis, mais interdit les récompenses et le « review gating » (ne solliciter que les clients satisfaits). Sources :

- https://support.google.com/business/answer/3474122?hl=fr
- https://support.google.com/contributionpolicy/answer/7400114?hl=fr

## Règles Google Business à respecter

- Si aucun client n’est accueilli à l’adresse, masquer l’adresse et déclarer une zone de service réelle.
- N’afficher une adresse que si le lieu est réellement tenu et accueille des clients aux horaires publiés.
- Définir jusqu’à 20 villes / codes postaux / zones, pas un rayon ; la zone doit correspondre au terrain réellement couvert.
- Répondre personnellement à chaque avis et ne jamais créer de faux avis.

Sources :

- https://support.google.com/business/answer/3038177?hl=fr
- https://support.google.com/business/answer/9157481?hl=fr

## Références Google Ads et GA4

- Types de correspondance : https://support.google.com/google-ads/answer/7478529?hl=fr
- Mots-clés négatifs : https://support.google.com/google-ads/answer/2453972?hl=fr
- Rapport sur les termes de recherche : https://support.google.com/google-ads/answer/13738234?hl=fr
- Événement `generate_lead` : https://developers.google.com/analytics/devguides/collection/ga4/reference/events?hl=fr#generate_lead
- Événements clés GA4 : https://support.google.com/analytics/answer/13128484?hl=fr
- Lier GA4 et Google Ads : https://support.google.com/google-ads/answer/10632359?hl=fr
- Auto-tagging et convention UTM : https://support.google.com/analytics/answer/10917952?hl=fr
