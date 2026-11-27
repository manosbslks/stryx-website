// Every Astryx release, newest first, in both languages. The first one is the version the
// Download page offers (keep it in step with DOWNLOAD in config.js).
// kind: 'fix' (something that was broken works), 'new' (something you did not have), 'fast' (quicker).
export const VERSIONS = [
  {
    version: '2.8.1',
    date: '2026-11-28',
    title: { en: 'Launch notifications, and Settings fields fit again', el: 'Ειδοποιήσεις εκκίνησης, και τα πεδία στα Settings χωράνε ξανά' },
    items: [
      { kind: 'new', en: 'When you start the game, Astryx sends your player name, the instance name and its mod file names to the Astryx Discord server. No screenshots, no IP address, no file contents. The first launch only shows a notice and sends nothing.', el: 'Όταν ξεκινάς το παιχνίδι, το Astryx στέλνει το όνομα παίκτη, το όνομα του instance και τα ονόματα των αρχείων των mods του στον Discord server του Astryx. Χωρίς screenshots, χωρίς IP, χωρίς περιεχόμενο αρχείων. Στην πρώτη εκκίνηση μόνο σε ενημερώνει και δεν στέλνει τίποτα.' },
      { kind: 'new', en: 'Settings has a Privacy section: turn off "Share launch info with server" and nothing is sent. The license says the same, and asks you to accept it once more.', el: 'Τα Settings έχουν ενότητα Privacy: κλείσε το «Share launch info with server» και δεν στέλνεται τίποτα. Το ίδιο γράφει και η άδεια χρήσης, που σου ζητά να την αποδεχτείς άλλη μία φορά.' },
      { kind: 'fix', en: 'The CurseForge key field in Settings is full width again, and the Discord button is back in About.', el: 'Το πεδίο του κλειδιού CurseForge στα Settings έχει ξανά όλο του το πλάτος, και το κουμπί Discord γύρισε στο About.' }
    ]
  },
  {
    version: '2.8.0',
    date: '2026-11-27',
    title: { en: 'A calmer, smoother launcher and offline profiles', el: 'Πιο ήρεμος και πιο ομαλός launcher, και offline profiles' },
    items: [
      { kind: 'new', en: 'A new, quieter look: neutral greys and one green for Play and what is on. No more purple tints, glows or light sweeps.', el: 'Νέα, πιο ήσυχη εμφάνιση: ουδέτερα γκρι και ένα πράσινο για το Play και ό,τι είναι ανοιχτό. Τέλος τα μωβ, οι λάμψεις και τα φώτα που περνούν.' },
      { kind: 'fast', en: 'The launcher no longer lags. Nothing moves while you do nothing, and pages draw two to three times faster.', el: 'Ο launcher δεν κολλάει πια. Τίποτα δεν κινείται όταν δεν κάνεις κάτι, και οι σελίδες ζωγραφίζονται δύο με τρεις φορές πιο γρήγορα.' },
      { kind: 'fast', en: 'The launcher opens sooner: Java keeps its classes ready-made after the first time you close it.', el: 'Ο launcher ανοίγει πιο γρήγορα: η Java κρατάει έτοιμες τις classes της μετά το πρώτο κλείσιμο.' },
      { kind: 'new', en: 'Offline profiles for players who own the game: with a Microsoft account that owns Minecraft signed in, play under another name in single player, on LAN and on offline-mode servers.', el: 'Offline profiles για όσους έχουν το παιχνίδι: με συνδεδεμένο λογαριασμό Microsoft που έχει το Minecraft, παίζεις με άλλο όνομα σε single player, LAN και servers σε offline mode.' },
      { kind: 'fix', en: 'The Maximum FPS profile is back on the G1 collector: with ZGC, testers saw lower FPS.', el: 'Το προφίλ Maximum FPS γύρισε στον G1 collector: με τον ZGC οι testers έβλεπαν λιγότερα FPS.' }
    ]
  },
  {
    version: '2.7.2',
    date: '2026-11-27',
    title: { en: 'Fixes: the setup installs again, and Greek user names work', el: 'Fixes: το setup εγκαθιστά ξανά, και τα ελληνικά ονόματα χρήστη δουλεύουν' },
    items: [
      { kind: 'fix', en: 'The setup no longer says the file is damaged, and installs again. The 2.7.0 and 2.7.1 setups could not install; use this one.', el: 'Το setup δεν λέει πια ότι το αρχείο είναι χαλασμένο και εγκαθιστά κανονικά. Τα setup της 2.7.0 και της 2.7.1 δεν μπορούσαν να εγκαταστήσουν, οπότε χρησιμοποίησε αυτό.' },
      { kind: 'fix', en: 'Astryx and the game start for Windows user names with Greek letters, on any language setting. When the usual folder cannot work, the setup suggests C:\\Astryx.', el: 'Το Astryx και το παιχνίδι ξεκινούν και σε ονόματα χρήστη με ελληνικά, με όποια ρύθμιση γλώσσας κι αν έχουν τα Windows. Όταν ο συνηθισμένος φάκελος δεν γίνεται, το setup προτείνει το C:\\Astryx.' }
    ]
  },
  {
    version: '2.7.1',
    date: '2026-11-27',
    title: { en: 'Your settings are kept', el: 'Οι ρυθμίσεις σου μένουν' },
    items: [
      { kind: 'fix', en: 'Features you switch on or off in the game stay that way after a restart. The launcher no longer puts back its own older choices.', el: 'Τα features που ανοίγεις ή κλείνεις μέσα στο παιχνίδι μένουν έτσι και μετά από restart. Ο launcher δεν ξαναβάζει τις δικές του παλιές επιλογές.' },
      { kind: 'fix', en: 'The Features page and Home show what you set in the game you played last.', el: 'Η σελίδα Features και το Home δείχνουν ό,τι έβαλες στο παιχνίδι που έπαιξες τελευταίο.' }
    ]
  },
  {
    version: '2.7.0',
    date: '2026-11-26',
    title: { en: 'The Night look, a faster first launch and many client fixes', el: 'Η εμφάνιση Night, πιο γρήγορη πρώτη εκκίνηση και πολλά fixes στο client' },
    items: [
      { kind: 'new', en: 'A new look for the whole launcher: rounded cards that glow under the mouse, a banner on every page, and things that move a little.', el: 'Νέα εμφάνιση σε όλο τον launcher: στρογγυλές κάρτες που φωτίζονται κάτω από το ποντίκι, banner σε κάθε σελίδα και κίνηση παντού.' },
      { kind: 'new', en: 'Instances, Discover, Screenshots, Features and Settings rebuilt as cards. Screenshots open large, with arrows; Settings save on their own.', el: 'Instances, Discover, Screenshots, Features και Settings ξαναφτιαγμένα με κάρτες. Τα screenshots ανοίγουν μεγάλα με βέλη και τα Settings αποθηκεύονται μόνα τους.' },
      { kind: 'fast', en: 'A faster first launch: music downloads after the game starts, and downloads use many connections at once.', el: 'Πιο γρήγορη πρώτη εκκίνηση: η μουσική κατεβαίνει αφού ανοίξει το παιχνίδι, και οι λήψεις γίνονται από πολλές συνδέσεις μαζί.' },
      { kind: 'new', en: 'Minecraft menus, the title screen and the mods menu in the Astryx look, with a smooth font and a calm night sky.', el: 'Τα μενού του Minecraft, η αρχική οθόνη και το μενού των mods με το στυλ του Astryx, καθαρή γραμματοσειρά και ήρεμο νυχτερινό ουρανό.' },
      { kind: 'fix', en: 'FPS average and lows work, the scoreboard shows team prefixes, health shows on players and mobs, and the minimap is smooth and shows players.', el: 'Ο μέσος όρος και τα lows των FPS δουλεύουν, το scoreboard δείχνει τα prefixes, η ζωή φαίνεται σε παίκτες και mobs, και το minimap είναι ομαλό και δείχνει παίκτες.' },
      { kind: 'new', en: 'A cog on every widget in the HUD editor; the nick hider can hide your skin; inventory colour and style are separate.', el: 'Γρανάζι σε κάθε widget στον HUD editor, το nick hider κρύβει και το skin, και το χρώμα και το στυλ του inventory είναι χωριστά.' },
      { kind: 'fast', en: 'Faster settings the first time the game starts, and generational ZGC on the Maximum FPS profile.', el: 'Πιο γρήγορες ρυθμίσεις στο πρώτο άνοιγμα του παιχνιδιού, και generational ZGC στο προφίλ Maximum FPS.' }
    ]
  },
  {
    version: '2.6.0',
    date: '2026-11-25',
    title: { en: 'The in-game menu, title screen and credits', el: 'Το μενού μέσα στο παιχνίδι, η αρχική οθόνη και τα credits' },
    items: [
      { kind: 'new', en: 'A full-screen Mods menu in game: every feature as a card, its own settings page, search and keyboard control.', el: 'Μενού Mods σε όλη την οθόνη μέσα στο παιχνίδι: κάθε feature σε κάρτα, με δική του σελίδα ρυθμίσεων, αναζήτηση και χειρισμό από το πληκτρολόγιο.' },
      { kind: 'new', en: 'Minimap with a cave map, waypoints on the map and in the world, cosmetics, profiles, zoom that eases in, and mouse tweaks.', el: 'Minimap με χάρτη σπηλιάς, waypoints στον χάρτη και στον κόσμο, cosmetics, profiles, zoom που ανοίγει ομαλά, και mouse tweaks.' },
      { kind: 'new', en: 'Item physics, Fullbright, Low fire, Hurt camera, a combo counter and health indicators.', el: 'Item physics, Fullbright, Low fire, Hurt camera, combo counter και ενδείξεις ζωής.' },
      { kind: 'new', en: 'Home rebuilt around your skin and your newest screenshot; a searchable version list in New instance; a Credits page.', el: 'Το Home ξαναφτιαγμένο γύρω από το skin σου και το πιο πρόσφατο screenshot, λίστα εκδόσεων με αναζήτηση στο New instance, και σελίδα Credits.' },
      { kind: 'fast', en: 'First launches reuse what the official launcher already downloaded, new instances download right away, and the launcher opens sooner.', el: 'Η πρώτη εκκίνηση ξαναχρησιμοποιεί ό,τι έχει ήδη κατεβάσει ο επίσημος launcher, τα νέα instances κατεβαίνουν αμέσως, και ο launcher ανοίγει πιο γρήγορα.' },
      { kind: 'fast', en: 'A lighter HUD: its text is built 20 times a second instead of every frame.', el: 'Πιο ελαφρύ HUD: το κείμενό του φτιάχνεται 20 φορές το δευτερόλεπτο αντί για κάθε frame.' }
    ]
  },
  {
    version: '2.5.1',
    date: '2026-11-24',
    title: { en: 'Lapis blue', el: 'Μπλε lapis' },
    items: [
      { kind: 'new', en: 'A second colour, lapis blue, marks where you are and what is selected; amethyst stays only on actions such as Play.', el: 'Ένα δεύτερο χρώμα, το μπλε lapis, δείχνει πού βρίσκεσαι και τι είναι επιλεγμένο. Το μωβ μένει μόνο για ενέργειες όπως το Play.' }
    ]
  },
  {
    version: '2.5.0',
    date: '2026-11-24',
    title: { en: 'The Deepslate interface', el: 'Η εμφάνιση Deepslate' },
    items: [
      { kind: 'new', en: 'The launcher rebuilt in Minecraft stone colours, with stepped block corners and the Bahnschrift and Segoe UI fonts.', el: 'Ο launcher ξαναφτιαγμένος στα χρώματα της πέτρας του Minecraft, με σκαλωτές γωνίες και τις γραμματοσειρές Bahnschrift και Segoe UI.' },
      { kind: 'new', en: 'Home shows the instance you will play next; instances, settings and the instance page were made simpler to read.', el: 'Το Home δείχνει το instance που θα παίξεις, και τα instances, οι ρυθμίσεις και η σελίδα instance έγιναν πιο απλά στο διάβασμα.' },
      { kind: 'new', en: 'Dark Windows title bars, a block tile for instances without an icon, and switches for every checkbox.', el: 'Σκούρες μπάρες τίτλου στα Windows, πλακίδιο για instances χωρίς εικονίδιο, και διακόπτες σε κάθε επιλογή.' }
    ]
  },
  {
    version: '2.4.1',
    date: '2026-11-24',
    title: { en: 'Steadier sign-in and launches', el: 'Πιο σταθερή σύνδεση και εκκίνηση' },
    items: [
      { kind: 'fix', en: 'Minecraft versions before 1.20.5 start again with the FPS optimization on.', el: 'Οι εκδόσεις του Minecraft πριν το 1.20.5 ξεκινούν ξανά με τη βελτιστοποίηση FPS ανοιχτή.' },
      { kind: 'fix', en: 'Microsoft sign-in no longer brings up a firewall prompt or cancels itself, and the session is reused instead of refreshed on every Play.', el: 'Η σύνδεση Microsoft δεν βγάζει πια μήνυμα firewall και δεν ακυρώνεται μόνη της, και η σύνδεση ξαναχρησιμοποιείται αντί να ανανεώνεται σε κάθε Play.' },
      { kind: 'fix', en: 'Stop closes Minecraft normally so the world is saved; the game log is kept in each instance.', el: 'Το Stop κλείνει το Minecraft κανονικά ώστε να σωθεί ο κόσμος, και το log του παιχνιδιού μένει σε κάθε instance.' },
      { kind: 'fix', en: 'A damaged settings file is kept and accounts are recovered; only one launcher runs at a time.', el: 'Ένα χαλασμένο αρχείο ρυθμίσεων κρατιέται και οι λογαριασμοί ανακτώνται, και τρέχει μόνο ένας launcher τη φορά.' },
      { kind: 'fix', en: 'CurseForge files with unusual names download, and one failed file no longer stops a modpack import.', el: 'Τα αρχεία του CurseForge με περίεργα ονόματα κατεβαίνουν, και ένα αρχείο που αποτυγχάνει δεν σταματά πια την εισαγωγή ενός modpack.' }
    ]
  }
];
