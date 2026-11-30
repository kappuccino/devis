// Page Aide : liste des fonctionnalités de l'appli, par rubrique.
// À TENIR À JOUR : chaque nouvelle fonctionnalité (ou modification visible) y est ajoutée
// (voir CLAUDE.md). `MOD` : ⌘ sur Mac, Ctrl sous Windows.
import { MOD } from "./format";

export interface HelpItem {
  title: string;
  text: string;
  /** Raccourcis clavier, affichés en touches. */
  keys?: string[];
}

export interface HelpSection {
  id: string;
  title: string;
  icon: string;
  items: HelpItem[];
}

export const HELP: HelpSection[] = [
  {
    id: "devis",
    title: "Devis",
    icon: "pi pi-file-edit",
    items: [
      {
        title: "Créer un devis",
        text: "« Nouveau devis » dans le menu. Choisissez un client de la base (recherche par nom ou code) ou un « Client ponctuel ». Les remises CFA / CFO et les listes de prix du client sont copiées dans le devis et restent modifiables.",
      },
      {
        title: "Client ponctuel",
        text: "Bouton « Client ponctuel » à côté de la recherche client : raison sociale, remises et une liste de prix. Case « Ajouter aux clients » (cochée) : le client est ajouté aux clients avec le tag « Ponctuel » et le « N° client » saisi (son vrai n° MFG/PRO ou un n° provisoire) ; laissé vide, le n° est attribué : P0001, P0002… On peut aussi lui affecter un commercial (choisi parmi ceux des fiches clients, ou saisi). On le retrouve dans la recherche pour les prochains devis. Décochée : il n'existe que dans ce devis. Sur un ancien devis à client ponctuel, le bouton « Ajouter aux clients » (à côté du tag « Client ponctuel ») l'ajoute avec les conditions du devis, et lui rattache les devis enregistrés au même nom.",
      },
      {
        title: "Fiche client depuis un devis",
        text: "Bouton « Fiche client » à côté du code du client : la même fenêtre que dans l'écran Clients (remises, listes de prix, commentaire). À l'enregistrement, les remises et les listes de prix sont reprises dans le devis et les prix recalculés (les prix verrouillés sont gardés). Une bulle sur le bouton signale un commentaire : survolez-le pour le lire.",
      },
      {
        title: "Nom de l'affaire",
        text: "Champ « Affaire » à droite de la ligne Client (chantier, opération…). Il est imprimé en grand sur le PDF, à gauche, en face des coordonnées du client, et apparaît sous le client dans la liste des devis (recherche possible).",
      },
      {
        title: "Saisie des lignes",
        text: "Tapez une référence ou un code ENEDIS : des propositions s'affichent. Le prix est calculé pour le client : le plus bas de ses listes de prix (LPN), sinon le prix public moins sa remise CFA ou CFO. Prix dégressifs : une liste peut avoir un meilleur prix à partir d'une quantité (ex. 82,49 € à l'unité, 80,01 € dès 150) ; le prix suit la quantité de la ligne, et l'infobulle de la colonne LPN donne les paliers. Un prix saisi à la main n'est pas modifié quand la quantité change. Les colonnes Prix public, Prix remisé et LPN montrent d'où vient le prix (en gras : celui retenu). Un même code ENEDIS peut correspondre à plusieurs produits : choisissez alors le bon dans la liste proposée."
      },
      {
        title: "Référence libre (hors catalogue)",
        text: "Une référence ou un code ENEDIS inconnu n'est pas refusé : la ligne devient une référence libre (réf en italique orangé, détail au survol). Toutes ses colonnes se saisissent à la main : code ENEDIS, référence, désignation, prix public, prix remisé, prix seuil et PU HT. Tant que le PU HT n'a pas été tapé, il suit le prix remisé, à défaut le prix public. Les valeurs saisies sont gardées lors d'un recalcul des prix. Sur le PDF, la ligne s'imprime comme les autres ; la référence n'est pas ajoutée au catalogue.",
      },
      {
        title: "Navigation au clavier",
        text: "Tab descend dans la colonne, Maj+Tab remonte. Après une référence ou un code ENEDIS, Tab valide la ligne et passe à sa quantité. Entrée ou flèches haut / bas dans les quantités ou dans les PU HT : même colonne de la ligne suivante / précédente (pratique pour forcer les prix ligne après ligne).",
        keys: ["Tab", "Maj+Tab", "Entrée", "↑", "↓"],
      },
      {
        title: "Prix, remises et prix seuil",
        text: "Le PU HT reste modifiable. Remise supplémentaire possible par ligne (colonne « Rem. sup. ») — négative pour une augmentation (ex. −5 = +5 % ; sur le PDF, le PU HT inclut l'augmentation et aucune remise n'apparaît) — ; la colonne « Prix rem. sup. » affiche alors le PU HT après cette remise (vide sans remise sup.), et remise globale sur les produits (les frais ne sont jamais remisés). Une ligne sous le prix seuil est signalée en rouge ; le prix seuil n'est jamais imprimé.",
      },
      {
        title: "Remise sup. sur toutes les lignes",
        text: "Cliquez sur le titre de la colonne « Rem. sup. » : la remise saisie (en %, négative pour une augmentation) est appliquée à toutes les lignes avec une référence, ou seulement aux lignes sélectionnées s'il y en a. « Retirer » enlève la remise sup. de ces lignes. Chaque ligne reste modifiable ensuite.",
      },
      {
        title: "Formule dans le PU HT",
        text: "Comme sous Excel, le PU HT accepte une formule qui commence par « = » : « =24,3*0,4 », « =24,3*(1-40%) ». Opérations + − * / et parenthèses, « % » pour un pourcentage, virgule ou point décimal. Le résultat s'affiche dès qu'on quitte la case (Tab, Entrée, flèches) ; la formule n'est pas gardée. Une formule illisible est signalée et le prix reste inchangé. Fonctionne aussi pour les frais et les prix d'une référence libre.",
      },
      {
        title: "Liste de prix forcée",
        text: "Le menu « Liste forcée » (listes favorites des Réglages) impose une liste de prix prioritaire pour tout le devis ; les prix sont recalculés aussitôt, sauf ceux des lignes cochées dans la colonne au cadenas, à droite du PU HT (« Verrouiller prix » ; un clic sur le cadenas de l'en-tête verrouille ou déverrouille toutes les lignes d'un coup). Pour mélanger deux listes : forcez la première, cochez le cadenas des lignes à garder, puis forcez la seconde — seules les lignes non cochées prennent ses prix. Sur les lignes verrouillées, le PU HT ne bouge pas mais les colonnes Prix public, Prix remisé et LPN suivent la liste forcée : verrouillez tout puis changez de liste forcée pour comparer deux LPN avant de choisir le prix. Un clic sur le code d'une liste de prix ouvre le détail de ses produits.",
      },
      {
        title: "Titres, textes et sous-totaux",
        text: "Boutons sous les lignes : Titre (bandeau gris sur le PDF), Texte (ligne libre), Sous-total (somme des articles depuis le sous-total précédent). Ils s'ajoutent en fin de devis ; déplacez-les avec la poignée.",
      },
      {
        title: "Lignes en option",
        text: "Case de la colonne « Opt. » (option) : la ligne n'est pas comptée dans le total HT ni dans les sous-totaux, mais dans « Total options HT », à part. Sur le PDF, les lignes en option sont écrites en gris clair : seules les lignes comprises dans le total restent en noir. Colonne à l'œil (à droite de « Opt. »), case cochée : le prix de la ligne est masqué sur le PDF (ni prix, ni remise, ni total), mais reste affiché dans l'appli et compté dans les totaux. Un clic sur l'œil de l'en-tête masque ou réaffiche le prix de toutes les lignes.",
      },
      {
        title: "Frais de port et de facturation",
        text: "Toujours en bas du devis, jamais remisés, montants modifiables et supprimables (croix). Sous le minimum de facturation (140 € HT de produits) : frais de facturation (25 €) et frais de port (31 €) ajoutés d'office, retirés si le total repasse au-dessus, sauf si vous les avez modifiés ou retirés. De 140 à 840 € HT : un camion clignote à gauche de « Frais de port », au-dessus du Total HT ; cliquez-le, tapez le département de livraison (numéro, code postal ou nom) : les frais de port suggérés s'affichent, « Oui » les ajoute au devis. Un seul tarif par département : à l'import du tableau, s'il y en a plusieurs (ex. villes de haute montagne), seul le moins cher est gardé. Au-delà du franco (840 € HT) : aucun frais. Montants et seuils dans les Réglages.",
      },
      {
        title: "Sélection, copier, couper, coller, déplacer",
        text: `Sélectionnez des lignes à la souris en cliquant sur une partie de la ligne qui n'est pas un champ (prix affichés, total, marges) : clic pour une ligne, clic glissé pour plusieurs, ${MOD}+clic pour en ajouter ou en retirer une, Maj+clic pour toute une plage. Les cases à cocher de gauche marchent aussi. Puis copiez, coupez ou supprimez-les ; collez après la dernière ligne sélectionnée ou en fin de devis, y compris dans un autre devis. Glissez une ligne (ou la sélection) par sa poignée pour la déplacer. Échap vide la sélection.`,
        keys: [`${MOD}C`, `${MOD}X`, `${MOD}V`, "Échap"],
      },
      {
        title: "Nettoyer",
        text: "Le bouton « Nettoyer (n) » supprime en une fois les articles sans quantité, les lignes vides, et les titres, textes et sous-totaux qui n'accompagnent plus aucun article (après confirmation).",
      },
      {
        title: "Plein écran",
        text: "Bouton en haut à gauche du tableau : les lignes occupent toute la zone de travail (le menu reste visible). Échap ou le même bouton pour sortir ; changer de devis en sort aussi.",
        keys: ["Échap"],
      },
      {
        title: "Brouillon automatique",
        text: "Une pastille orange à côté du titre signale des modifications non enregistrées : elles sont gardées sur l'ordinateur et reprises si vous revenez sur le devis (même après avoir fermé l'appli). « Repartir de zéro » les abandonne.",
      },
      {
        title: "PDF et PDF + Docs",
        text: "« PDF » enregistre le devis puis génère le PDF (logo et coordonnées du rédacteur en haut à gauche, date, validité et commercial en petit sous le numéro, puis nom de l'affaire en grand à gauche, en face du client dans un cadre gris à droite (coins arrondis), lignes avec codet ENEDIS, prix public (en gris), PU HT retenu (en gras) et remise supplémentaire, en bas : notes, mention « Envoi des commandes : maec-commande@groupe-cahors.com – Joindre le devis à la commande » et conditions générales de vente dans un encadré à gauche — identiques pour tous, intégrées à l'appli —, totaux et « Bon pour accord » à droite ; un devis de quelques lignes tient sur une page ; liseré rouge en haut et en bas de chaque page, pied de page avec le logo, le siège, le SIRET, le code NAF et le numéro de page, version complète des conditions en dernière page si choisie dans les Réglages) et l'ouvre. « PDF + Docs » ajoute à la suite la documentation technique des produits du devis (pages trouvées dans la documentation et fichiers ajoutés à la main), avec un sommaire.",
      },
      {
        title: "Versions d'un devis",
        text: "« Nouvelle version » copie le devis sous le même numéro suffixé -V2, -V3… Les pastilles V1 / V2 / V3 de l'en-tête passent d'une version à l'autre ; dans la liste, les anciennes versions sont estompées.",
      },
      {
        title: "Affaire obtenue",
        text: "Cochez « Affaire obtenue » (dans l'en-tête du devis ou dans la liste des devis) quand le devis devient une commande. Une seule version d'un devis peut l'être. Sert au filtre de la liste et aux Statistiques.",
      },
      {
        title: "Liste des devis",
        text: "Le total affiché est le montant final HT du devis (après remise globale, frais compris, options exclues). Recherche par numéro ou client, filtre « Affaires obtenues / En attente », et pour chaque devis : PDF, nouvelle version, dupliquer (nouveau devis, nouveau numéro), exporter, supprimer.",
      },
      {
        title: "Exporter et importer un devis",
        text: "Bouton flèche vers le bas d'un devis : enregistre un fichier « numéro - client.devis » (lignes, prix, client, contact, notes), à envoyer à un collègue ou à garder. « Importer… » en haut de la liste ajoute les devis d'un ou plusieurs fichiers .devis (sélection multiple) en gardant leur numéro. Si un devis existe déjà avec cette référence, il est écrasé par la version du fichier (son suivi, « Obtenue » et commentaire, est gardé) : une confirmation liste d'abord les devis concernés. Seuls les fichiers .devis s'importent ici (les devis types ont leurs propres fichiers .devistype).",
      },
      {
        title: "Commentaire",
        text: "Colonne « Commentaire » de la liste des devis : un petit texte libre de suivi (relance, interlocuteur…), enregistré dès qu'on quitte le champ ou qu'on appuie sur Entrée. Il n'est pas imprimé sur le PDF et la recherche le prend en compte.",
        keys: ["Entrée"],
      },
      {
        title: "Numérotation",
        text: "Année sur 2 chiffres, préfixe et compteur (ex. 26-ABCD-0001). Le préfixe se saisit dans Réglages → Config PDF → « Préfixe des n° de devis » : tant qu'il est vide, le champ est encadré en rouge et les devis sont numérotés 26-DEV-…. Le compteur repart à 1 chaque année et peut prendre la suite des devis faits hors de l'appli (Réglages → Config PDF → « Dernier n° déjà utilisé »).",
      },
    ],
  },
  {
    id: "types",
    title: "Devis types",
    icon: "pi pi-bookmark",
    items: [
      {
        title: "Principe",
        text: "Un devis type est un modèle nommé (ex. « Lotissement – 24 lots ») : titres, articles, quantités habituelles, textes et notes, sans client ni prix. Onglet « Devis types » de l'écran Devis.",
      },
      {
        title: "Créer un devis type",
        text: "« Nouveau devis type » dans l'onglet, ou depuis un devis enregistré : bouton marque-page « Enregistrer comme devis type » (lignes et notes reprises, sans client, prix ni frais). Même éditeur que les devis, sans colonnes de prix.",
      },
      {
        title: "Partir d'un devis type",
        text: "« Créer un devis » dans l'onglet, ou le menu « Partir d'un devis type… » d'un nouveau devis. Les lignes du type sont ajoutées à la suite (confirmation demandée si le devis a déjà des lignes). Les prix sont calculés pour le client du devis, dès qu'il est choisi. Mettez à 0 ce qui ne sert pas, puis « Nettoyer ».",
      },
      {
        title: "Exporter et importer un devis type",
        text: "Bouton flèche vers le bas d'un devis type : fichier « nom du type.devistype », à partager entre collègues. « Importer… » dans l'onglet ajoute les devis types d'un ou plusieurs fichiers .devistype (sans rien écraser). Seuls les fichiers .devistype s'importent ici, et ils ne s'importent jamais dans la liste des devis.",
      },
    ],
  },
  {
    id: "produits",
    title: "Produits",
    icon: "pi pi-box",
    items: [
      {
        title: "Catalogue",
        text: "Tous les produits importés du fichier LPN : référence, code ENEDIS, désignation, famille CFA / CFO, prix public, prix seuil, éco-taxe. Recherche par référence, désignation ou code ENEDIS.",
      },
      {
        title: "Évolution du chiffrage",
        text: "Bouton sur chaque produit : le prix réellement devisé de cette référence dans tous les devis (date, client, quantité, prix), avec un graphique et un filtre par client.",
      },
    ],
  },
  {
    id: "clients",
    title: "Clients",
    icon: "pi pi-users",
    items: [
      {
        title: "Fiches clients",
        text: "Clients importés du fichier LPN : code, raison sociale, groupe, commercial, remises CFA / CFO et listes de prix rattachées, modifiables (un réimport du fichier LPN les remplace, sauf les commentaires et les clients ponctuels). Les clients présents seulement dans la feuille « CLIENTS IC » sont aussi importés, avec leur code et leur raison sociale uniquement (ni remise ni liste de prix) : sur leurs devis, forcer une liste de prix favorite. Chaque liste de prix crée aussi son propre client, même si d'autres clients l'utilisent déjà (ex. une liste de groupe) : son code est celui de la liste sans le « T » (T205000 → 205000), son nom est l'intitulé de la liste, et la liste lui est rattachée. Si un client a déjà ce code, il garde son nom et la liste lui est simplement rattachée, en plus de ses autres listes. Un code client présent sur plusieurs lignes de « gestion tarifs » donne un seul client (la première ligne), qui reçoit les listes de prix de toutes ces lignes.",
      },
      {
        title: "Rechercher un client",
        text: "Champ de recherche en haut de l'écran Clients : nom, code, groupe, commercial, SIREN ou commentaire. Les clients dont la raison sociale commence par le texte tapé viennent en tête, puis ceux dont un mot de la raison sociale ou le code commence par ce texte, puis les autres résultats. Un clic sur un titre de colonne trie la liste autrement. La recherche client d'un devis suit le même ordre.",
      },
      {
        title: "Devis d'un client",
        text: "Colonne « Devis » : nombre de devis du client (triable). La flèche à gauche du code déplie ses devis sous la ligne, du plus récent au plus ancien : n°, date, affaire, total HT, affaire obtenue et commentaire. Cliquez sur un devis pour l'ouvrir. « Voir dans la liste des devis » ouvre l'écran Devis filtré sur ce client, avec toutes les actions (PDF, version, duplication…) ; la croix du bouton « Client : … » retire le filtre. Les anciens devis à client ponctuel n'apparaissent qu'une fois le client ajouté aux clients (bouton « Ajouter aux clients » du devis).",
      },
      {
        title: "Commentaire sur un client",
        text: "Cliquez sur un client : champ « Commentaire » en bas de sa fiche, sur plusieurs lignes, pour vos annotations (non imprimées). Il est gardé lors d'un réimport du fichier LPN. Une bulle à côté de la raison sociale signale un commentaire : survolez-la pour le lire. La recherche de l'écran Clients porte aussi sur les commentaires.",
      },
      {
        title: "Clients ponctuels",
        text: "Clients ajoutés depuis un devis (tag « Ponctuel ») : leur raison sociale, leur commercial et leur n° client se modifient dans leur fiche (par exemple pour remplacer P0001 par le vrai n° MFG/PRO) ; leurs devis suivent le nouveau n°. Un n° qui commence par « P » n'est imprimé ni sur le PDF du devis ni dans l'export Excel des prix (marqueur _CODE_ laissé vide). Un réimport du fichier LPN les garde, avec leurs listes de prix (une liste disparue du fichier leur est retirée, l'import le signale). Si le fichier contient leur n°, ils deviennent des clients importés : le fichier fournit alors remises et listes de prix (l'import le signale).",
      },
      {
        title: "Export Excel des prix d'un client",
        text: "Bouton « Exporter ses prix (Excel) » : la liste de prix choisie, écrite dans le gabarit Excel des Réglages (logo, titre, coordonnées du client et du contact).",
      },
    ],
  },
  {
    id: "listes",
    title: "Listes de prix",
    icon: "pi pi-list",
    items: [
      {
        title: "Listes de prix nets (LPN)",
        text: "Toutes les listes du fichier LPN, avec leurs produits (prix net, quantité mini des prix dégressifs, prix public, remise) et leurs clients. Au-delà de 5 clients, « Afficher les n clients » ouvre un tiroir pour les filtrer, en rattacher ou en détacher.",
      },
    ],
  },
  {
    id: "stats",
    title: "Statistiques",
    icon: "pi pi-chart-bar",
    items: [
      {
        title: "Chiffres de l'année",
        text: "Par année (ou toutes) : nombre de devis, montant total et moyen, clients, affaires obtenues et taux de transformation, montant obtenu ; devis par mois (part obtenue en vert) ; meilleurs clients, commerciaux et produits les plus chiffrés. Montants HT après remise globale, frais compris, options exclues ; un devis compte une fois, quel que soit le nombre de versions.",
      },
      {
        title: "Retrouver les devis d'une référence",
        text: "Champ « Référence dans les devis… » en haut des Statistiques : tapez une référence (ou une partie de la désignation, ou un code ENEDIS). Seules les références présentes dans des devis sont proposées, avec leur nombre de devis, y compris celles qui ne sont plus au catalogue. Choisissez-en une : la liste des devis où elle figure s'affiche (date, client, quantité, prix), cliquez sur une ligne pour ouvrir le devis. Un clic sur un produit de « Produits les plus chiffrés » fait de même.",
      },
    ],
  },
  {
    id: "documentation",
    title: "Documentation",
    icon: "pi pi-book",
    items: [
      {
        title: "Recherche dans la documentation technique",
        text: "Tapez une référence produit : les pages des PDF qui la contiennent et les images dont le nom la contient s'affichent, avec un aperçu. Exportez une page ou un fichier, ou glissez-le vers une autre application (mail…).",
        keys: ["↑", "↓"],
      },
      {
        title: "Indexation",
        text: "Le dossier de documentation (Réglages → Documentation) est indexé en tâche de fond à chaque démarrage : seuls les fichiers nouveaux ou modifiés sont relus.",
      },
    ],
  },
  {
    id: "reglages",
    title: "Réglages",
    icon: "pi pi-cog",
    items: [
      {
        title: "Import de données",
        text: "Importer le fichier LPN (xlsx) : produits, clients (feuilles « gestion tarifs », prioritaire, et « CLIENTS IC ») et listes de prix sont remplacés ; les devis ne sont jamais touchés.",
      },
      {
        title: "Favoris",
        text: "Listes de prix favorites, proposées dans chaque devis comme « Liste forcée ». Un clic sur le code d'une liste affiche ses produits.",
      },
      {
        title: "Config PDF",
        text: "Société et logo, rédacteur du devis (nom, adresse, téléphone, email, imprimés sous le logo), version complète des conditions générales de vente (PDF ajouté en dernière page ; le texte en bas du devis est fixe), préfixe et dernier numéro de devis, validité du devis (90 jours par défaut, imprimée sur le PDF), commerciaux, gabarit de l'export Excel, frais automatiques (minimum de facturation, frais de facturation et de port en dessous, franco de port, tableau des frais de port par département à importer d'un fichier Excel).",
      },
      {
        title: "Sauvegarde",
        text: "Copies datées de la base des devis, rangées par défaut dans Documents → Devis Groupe Cahors → sauvegardes (ou dans le dossier choisi) : automatiques au démarrage (au plus une par jour) et chaque soir à 22 h tant que l'appli reste ouverte (ordinateur en veille à 22 h : au réveil), à la demande, avant chaque mise à jour de l'appli, et au premier démarrage d'une nouvelle version (avant que la base ne soit adaptée) ; les n dernières sont gardées. Tant qu'il n'y a aucun devis, rien n'est copié automatiquement et aucune ancienne copie n'est supprimée. Restauration d'une copie (la base actuelle est d'abord copiée) ; une copie endommagée ou modifiée hors de l'appli est refusée. Si l'appli démarre sans aucun devis alors qu'une sauvegarde en contient, elle propose de la restaurer.",
      },
      {
        title: "Interface et mises à jour",
        text: "Thème clair, sombre ou automatique. Les nouvelles versions sont proposées au démarrage (Windows) et s'installent en un clic, après une copie de la base des devis ; « À propos » donne la version.",
      },
      {
        title: "Compte",
        text: "Réglages → À propos → Compte : le compte connecté sur cet ordinateur, la date jusqu'à laquelle l'appli fonctionne sans internet, et « Se déconnecter de cet ordinateur » (libère la place du poste sur le compte ; les devis restent sur l'ordinateur).",
      },
    ],
  },
  {
    id: "general",
    title: "Général",
    icon: "pi pi-desktop",
    items: [
      {
        title: "Barre latérale",
        text: "Le bouton en haut de la barre latérale la replie (icônes seules) ou la déplie ; l'état est gardé d'un lancement à l'autre.",
        keys: [`${MOD}B`],
      },
      {
        title: "Connexion",
        text: "Au premier lancement, l'appli demande l'email et le mot de passe du compte fourni par l'administrateur (internet nécessaire). Ensuite elle s'ouvre directement : la licence se renouvelle à chaque lancement avec internet, et sans internet l'appli fonctionne encore 15 jours. Un compte est limité à quelques ordinateurs ; s'il est désactivé, l'appli revient à l'écran de connexion.",
      },
      {
        title: "Fichiers et sécurité",
        text: "L'appli ne lit, n'écrit et n'ouvre que les fichiers choisis dans ses boîtes de dialogue (ou enregistrés dans les Réglages). Les données restent sur l'ordinateur.",
      },
    ],
  },
];
