// Every visible sentence, in Greek and English. Mod names stay in English in both,
// because that is what the game shows.

const modsEn = {
  fps: 'Your frame rate, with the average and the 1% and 0.1% lows.',
  cps: 'Left and right clicks per second.',
  ping: 'Your latency to the server you are on.',
  coords: 'Your X, Y and Z position.',
  keystrokes: 'W, A, S, D, jump and both mouse buttons, lit while you press them.',
  armor: 'Your armor and what you hold, with the durability each has left.',
  effects: 'Active potion effects and the time each has left.',
  inventory: 'Your 27 inventory slots, without opening it.',
  clock: 'The time on your computer.',
  speed: 'How fast you move, in blocks per second.',
  minimap: 'A small map of the land around you.',
  totems: 'How many Totems of Undying you carry.',
  pots: 'How many potions you carry: drinkable, splash and lingering.',
  server: 'The address of the server you joined.',
  session: 'How long you have been on this server.',
  reach: 'The distance of your last hit.',
  combo: 'Hits in a row without being hit back.',
  scoreboard: "The server's scoreboard, placed and sized where you want.",
  togglesprint: 'Press once and keep sprinting while you walk forward.',
  creative_speed: 'Faster flying in Creative mode.',
  zoom: 'Hold the key to zoom in, scroll to zoom further.',
  crosshair: 'A simple crosshair in a colour you choose.',
  hitboxes: 'Outlines around nearby mobs and players.',
  fullbright: 'Makes dark places bright.',
  itemphysics: 'Dropped items lie on the ground.',
  lowfire: 'Fire covers less of the screen.',
  hurtcam: 'Less camera tilt when you take damage.',
  healthtags: "Other players' health after their name.",
  menu: 'The key that opens Astryx in game.',
  streaming: 'A small note that you are streaming or recording.',
  nickhider: 'Shows a different name for you in the HUD and scoreboard.',
  freelook: 'Look around your character without turning.',
  waypoints: 'Marked places on the minimap and in the world.',
  mousetweaks: 'Move items with the wheel, and many stacks with Shift and drag.'
};

const modsEl = {
  fps: 'Τα FPS σου, με τον μέσο όρο και τα 1% και 0,1% lows.',
  cps: 'Αριστερά και δεξιά κλικ ανά δευτερόλεπτο.',
  ping: 'Η καθυστέρησή σου προς τον server που παίζεις.',
  coords: 'Η θέση σου σε X, Y και Z.',
  keystrokes: 'W, A, S, D, άλμα και τα δύο κουμπιά του ποντικιού, που ανάβουν όταν τα πατάς.',
  armor: 'Η πανοπλία σου και ό,τι κρατάς, με την αντοχή που τους μένει.',
  effects: 'Τα ενεργά φίλτρα και πόση ώρα μένει στο καθένα.',
  inventory: 'Οι 27 θέσεις του inventory σου, χωρίς να το ανοίξεις.',
  clock: 'Η ώρα του υπολογιστή σου.',
  speed: 'Πόσο γρήγορα κινείσαι, σε blocks το δευτερόλεπτο.',
  minimap: 'Ένας μικρός χάρτης της περιοχής γύρω σου.',
  totems: 'Πόσα Totems of Undying έχεις πάνω σου.',
  pots: 'Πόσα φίλτρα έχεις πάνω σου: για να πιεις, splash και lingering.',
  server: 'Η διεύθυνση του server που μπήκες.',
  session: 'Πόση ώρα είσαι σε αυτόν τον server.',
  reach: 'Η απόσταση του τελευταίου σου χτυπήματος.',
  combo: 'Χτυπήματα στη σειρά χωρίς να σε χτυπήσουν πίσω.',
  scoreboard: 'Το scoreboard του server, όπου το θες και όσο μεγάλο το θες.',
  togglesprint: 'Το πατάς μία φορά και τρέχεις όσο πηγαίνεις μπροστά.',
  creative_speed: 'Πιο γρήγορο πέταγμα στο Creative.',
  zoom: 'Κράτα το πλήκτρο για zoom και κύλησε τη ρόδα για πιο κοντά.',
  crosshair: 'Ένα απλό crosshair στο χρώμα που θέλεις.',
  hitboxes: 'Περιγράμματα γύρω από mobs και παίκτες κοντά σου.',
  fullbright: 'Κάνει φωτεινά τα σκοτεινά μέρη.',
  itemphysics: 'Τα αντικείμενα που πέφτουν ξαπλώνουν στο έδαφος.',
  lowfire: 'Η φωτιά πιάνει λιγότερο από την οθόνη.',
  hurtcam: 'Η κάμερα κουνιέται λιγότερο όταν χτυπιέσαι.',
  healthtags: 'Η ζωή των άλλων παικτών δίπλα στο όνομά τους.',
  menu: 'Το πλήκτρο που ανοίγει το Astryx μέσα στο παιχνίδι.',
  streaming: 'Μια μικρή ένδειξη ότι κάνεις stream ή γράφεις βίντεο.',
  nickhider: 'Δείχνει άλλο όνομα για σένα στο HUD και στο scoreboard.',
  freelook: 'Κοιτάς γύρω από τον χαρακτήρα σου χωρίς να γυρίσεις.',
  waypoints: 'Σημειωμένα μέρη στο minimap και μέσα στον κόσμο.',
  mousetweaks: 'Μετακινείς αντικείμενα με τη ρόδα, και πολλά stacks με Shift και σύρσιμο.'
};

export const CATEGORIES = [
  { id: 'hud', icon: 'cat.hud', mods: ['fps', 'cps', 'ping', 'coords', 'keystrokes', 'armor', 'effects', 'inventory', 'clock', 'speed', 'minimap', 'totems', 'pots', 'server', 'session', 'reach', 'combo', 'scoreboard'] },
  { id: 'movement', icon: 'cat.movement', mods: ['togglesprint', 'creative_speed'] },
  { id: 'visual', icon: 'cat.visual', mods: ['zoom', 'crosshair', 'hitboxes', 'fullbright', 'itemphysics', 'lowfire', 'hurtcam', 'healthtags'] },
  { id: 'interface', icon: 'cat.interface', mods: ['menu', 'streaming', 'nickhider'] },
  { id: 'utility', icon: 'cat.utility', mods: ['freelook', 'waypoints', 'mousetweaks'] }
];

export const MOD_NAMES = {
  fps: 'FPS', cps: 'CPS', ping: 'Ping', coords: 'Coordinates', keystrokes: 'Keystrokes', armor: 'Armor status',
  effects: 'Potion effects', inventory: 'Inventory', clock: 'Clock', speed: 'Speed', minimap: 'Minimap',
  totems: 'Totem counter', pots: 'Potion counter', server: 'Server address', session: 'Session time', reach: 'Reach',
  combo: 'Combo counter', scoreboard: 'Scoreboard', togglesprint: 'Toggle sprint', creative_speed: 'Creative flight speed',
  zoom: 'Zoom', crosshair: 'Crosshair', hitboxes: 'Hitboxes', fullbright: 'Fullbright', itemphysics: 'Item physics',
  lowfire: 'Low fire', hurtcam: 'Hurt camera', healthtags: 'Health indicators', menu: 'Menu key',
  streaming: 'Streaming mode', nickhider: 'Nick hider', freelook: 'Free look', waypoints: 'Waypoints',
  mousetweaks: 'Mouse tweaks'
};

// The hotbar tour: nine slots, like the game's hotbar.
export const TOUR = [
  { id: 'menu', icon: 'menu', image: 'mods.png', w: 1280, h: 720, keys: ['Right Shift'] },
  { id: 'hud', icon: 'cat.hud', image: 'hud-editor.jpg', w: 980, h: 420, keys: ['Right Shift'] },
  { id: 'minimap', icon: 'minimap', image: 'minimap.jpg', w: 530, h: 720 },
  { id: 'waypoints', icon: 'waypoints', image: 'waypoints.png', w: 1280, h: 720, keys: ['B'] },
  { id: 'zoom', icon: 'zoom', image: 'zoom-before.jpg', alt: 'zoom.jpg', w: 780, h: 720, keys: ['C'], interactive: 'zoom' },
  { id: 'fullbright', icon: 'fullbright', image: 'night.jpg', alt: 'night-fullbright.jpg', w: 780, h: 720, interactive: 'compare' },
  { id: 'cosmetics', icon: 'ui.cosmetics', image: 'cosmetics.jpg', w: 540, h: 630 },
  { id: 'itemphysics', icon: 'itemphysics', image: 'item-physics.jpg', w: 500, h: 470 },
  { id: 'profiles', icon: 'ui.profiles', image: 'profiles.png', w: 1280, h: 720 }
];

export const strings = {
  en: {
    meta: {
      home: 'Astryx Client: free Minecraft client with 34 mods',
      download: 'Download Astryx for Windows'
    },
    nav: { features: 'Features', mods: 'Mods', free: 'Free', feedback: 'Feedback', download: 'Download', language: 'Language', home: 'Astryx home', menu: 'Menu' },
    hero: {
      title: 'What you would add with mods, ready in one client.',
      text: 'Astryx Client brings 34 mods to Minecraft Java 1.21.11: a minimap, zoom, a HUD you arrange yourself, waypoints, cosmetics and more. One key opens all of it.',
      splash: 'Free forever!',
      download: 'Download for Windows',
      tour: 'See what is in it',
      menu: 'Open the menu',
      meta: 'Version {version} for Windows 10 and 11. The launcher is included.',
      cornerLeft: 'Astryx {version}, Minecraft {mc} with Fabric',
      cornerRight: 'Not an official Minecraft product.'
    },
    free: {
      title: 'Free. All of it.',
      text: 'There is no paid version, no locked feature and no ads. Capes, wings and crowns are free too. You download it and you play.',
      points: [
        { title: 'All 34 mods', text: 'Every feature is in the free download. Nothing waits behind a payment.' },
        { title: 'No account of ours', text: 'You sign in with your Microsoft account, as in the official launcher. We never ask for your email.' },
        { title: 'Light on FPS', text: 'The whole HUD with the minimap takes about 0.25 ms a frame, measured in game.' }
      ],
      cta: 'Download for Windows'
    },
    tour: {
      title: 'What is in it',
      text: 'Scroll, or press 1 to 9 as you would on the hotbar.',
      slot: 'Slot {n}: {name}',
      zoomHint: 'Hold C, or press and hold the picture.',
      compareHint: 'Drag the line to compare.',
      compareLabel: 'Night without and with Fullbright',
      before: 'Off',
      after: 'On',
      items: {
        menu: { name: 'The menu', text: 'Right Shift opens every mod in one place. Start typing to search, move with the arrow keys, and Space turns a mod on or off.' },
        hud: { name: 'HUD editor', text: 'Drag widgets where you want them. They snap to the edges, the middle and each other, and the arrow keys move them one pixel at a time.' },
        minimap: { name: 'Minimap', text: 'Every block in its map colour, a cave map underground, round or square. It reads the world a little at a time, so it does not cost you FPS.' },
        waypoints: { name: 'Waypoints', text: 'Press B to mark where you stand. Each waypoint shows on the minimap and in the world with its distance, even through walls.' },
        zoom: { name: 'Zoom', text: 'Hold C to zoom in smoothly, and scroll to get closer. Your FOV setting is never touched.' },
        fullbright: { name: 'Fullbright', text: 'See in the dark without changing your Brightness setting. Four steps, from a little to full.' },
        cosmetics: { name: 'Cosmetics', text: 'Four Astryx capes, a crown, a halo or a top hat, and wings. Free, and only your own screen shows them.' },
        itemphysics: { name: 'Item physics', text: 'Dropped items lie flat on the ground instead of floating and spinning.' },
        profiles: { name: 'Profiles', text: 'Keep one setup for PvP and one for Survival, each with its own mods, keys and HUD, and switch with one click.' }
      }
    },
    mods: {
      title: 'All 34 mods, in one menu',
      text: 'This is the menu you open with Right Shift in game. Try it here: search it, and turn mods on or off.',
      keysType: 'Type to search',
      keysMove: 'Move',
      keysToggle: 'On or off',
      all: 'All mods',
      searchTitle: 'Search',
      count: '{shown} mods, {on} on',
      search: 'Search mods',
      searchPlaceholder: 'Search',
      clearSearch: 'Clear the search',
      none: 'No mod matches “{q}”.',
      on: 'On',
      off: 'Off',
      client: 'Client',
      clientOff: 'The client is off, so every mod is paused. Turn it on again with the switch.',
      categories: { hud: 'HUD', movement: 'Movement', visual: 'Visual', interface: 'Interface', utility: 'Utility' },
      note: 'Some servers do not allow a minimap, free look or health indicators. Check the rules of the server you play on.',
      descriptions: modsEn
    },
    launcher: {
      title: 'Comes with the Astryx Launcher',
      text: 'The launcher installs Minecraft, Fabric and the client for you. Sign in with Microsoft and press Play.',
      points: [
        'Instances for any version, each with its own mods and memory.',
        'Mods, resource packs and shaders from Modrinth, installed in one click.',
        'FPS mods such as Sodium on every new instance.',
        'Uses the files you already have from the official launcher, so the first start is faster.'
      ],
      image: 'The Home page of the Astryx Launcher'
    },
    feedback: {
      title: 'Tell us what to fix',
      text: 'Ideas, bugs, anything. We read every message.',
      kind: 'What is it about?',
      kinds: { idea: 'An idea', bug: 'Something broke', other: 'Something else' },
      hearts: 'How many hearts would you give it?',
      heartsLabel: '{n} of 5 hearts',
      message: 'Your message',
      messagePlaceholder: 'What happened, or what would you like to see?',
      contact: 'Discord name or email',
      contactHint: 'Only if you want an answer.',
      send: 'Send feedback',
      sending: 'Sending',
      sent: 'Sent. Thanks for telling us.',
      sendAnother: 'Send another',
      error: 'It did not send. Check your connection and try again, or tell us on Discord.',
      empty: 'Write a message first.',
      local: 'Feedback goes through Netlify, so it works once the site is online.',
      discord: 'Rather chat? Join our Discord.'
    },
    download: {
      title: 'Download Astryx',
      text: 'The launcher in one setup file. Java and the Astryx Client are inside, so there is nothing else to install.',
      button: 'Download for Windows',
      buttonMeta: 'Version {version}, setup, {size}',
      version: 'Version',
      released: 'Released',
      size: 'Size',
      file: 'File',
      checksum: 'SHA-256 of the setup',
      copy: 'Copy',
      copied: 'Copied',
      stepsTitle: 'Getting started',
      // {file} becomes the setup's file name from config.js.
      steps: [
        { title: 'Open {file}', text: 'If Windows says it protected your PC, choose More info, then Run anyway. This happens once, because the setup is new.' },
        { title: 'Press Install', text: 'It installs in your user folder without administrator rights, and adds Astryx to the Start menu.' },
        { title: 'Sign in with Microsoft', text: 'Use the account that owns Minecraft: Java Edition.' },
        { title: 'Play with the client', text: 'Create a Fabric 1.21.11 instance and press Play. In a world, press Right Shift.' }
      ],
      needsTitle: 'You need',
      needs: ['Windows 10 or 11, 64-bit', 'A Minecraft: Java Edition account', 'Internet for the first download'],
      newTitle: 'New in {version}',
      news: [
        'Settings you change in the game are kept, also after a restart',
        'A new look for the whole launcher, with cards and animations on every page',
        'A faster first launch: music downloads after the game starts',
        'Minecraft menus, the title screen and the mods menu in the Astryx look, with a smooth font',
        'Working FPS lows, scoreboard prefixes, health on players and mobs, and a smooth minimap with players',
        'A cog on every widget in the HUD editor'
      ],
      license: 'Free for personal use. You can give a copy to a friend, but do not reupload or sell it.',
      back: 'Back to the client'
    },
    footer: {
      made: 'Made by basilakos1 and GLS_LP with the Astryx community.',
      legal: 'Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.',
      discord: 'Discord'
    }
  },

  el: {
    meta: {
      home: 'Astryx Client: δωρεάν Minecraft client με 34 mods',
      download: 'Κατέβασε το Astryx για Windows'
    },
    nav: { features: 'Features', mods: 'Mods', free: 'Δωρεάν', feedback: 'Feedback', download: 'Download', language: 'Γλώσσα', home: 'Αρχική του Astryx', menu: 'Μενού' },
    hero: {
      title: 'Ό,τι θα έβαζες με mods, έτοιμο σε ένα client.',
      text: 'Το Astryx Client φέρνει 34 mods στο Minecraft Java 1.21.11: minimap, zoom, HUD που το στήνεις όπως θέλεις, waypoints, cosmetics και άλλα. Ένα πλήκτρο τα ανοίγει όλα.',
      splash: 'Δωρεάν για πάντα!',
      download: 'Κατέβασμα για Windows',
      tour: 'Δες τι έχει',
      menu: 'Άνοιξε το μενού',
      meta: 'Έκδοση {version} για Windows 10 και 11. Ο launcher είναι μέσα.',
      cornerLeft: 'Astryx {version}, Minecraft {mc} με Fabric',
      cornerRight: 'Δεν είναι επίσημο προϊόν Minecraft.'
    },
    free: {
      title: 'Δωρεάν. Όλο.',
      text: 'Δεν υπάρχει πληρωμένη έκδοση, κλειδωμένα features ή διαφημίσεις. Και τα capes, τα φτερά και τα στέμματα είναι δωρεάν. Το κατεβάζεις και παίζεις.',
      points: [
        { title: 'Και τα 34 mods', text: 'Όλα τα features είναι στο δωρεάν download. Τίποτα δεν κρύβεται πίσω από πληρωμή.' },
        { title: 'Χωρίς δικό μας λογαριασμό', text: 'Μπαίνεις με τον λογαριασμό Microsoft σου, όπως στον επίσημο launcher. Δεν σου ζητάμε ποτέ email.' },
        { title: 'Ελαφρύ στα FPS', text: 'Όλο το HUD μαζί με το minimap θέλει περίπου 0,25 ms ανά frame, μετρημένο μέσα στο παιχνίδι.' }
      ],
      cta: 'Κατέβασμα για Windows'
    },
    tour: {
      title: 'Τι έχει μέσα',
      text: 'Κύλησε, ή πάτα 1 έως 9 όπως στο hotbar.',
      slot: 'Θέση {n}: {name}',
      zoomHint: 'Κράτα το C, ή πάτα παρατεταμένα την εικόνα.',
      compareHint: 'Σύρε τη γραμμή για να συγκρίνεις.',
      compareLabel: 'Νύχτα χωρίς και με Fullbright',
      before: 'Κλειστό',
      after: 'Ανοιχτό',
      items: {
        menu: { name: 'Το μενού', text: 'Το Right Shift ανοίγει όλα τα mods σε ένα σημείο. Γράψε για να ψάξεις, κινήσου με τα βελάκια, και με το Space ανοίγεις ή κλείνεις ένα mod.' },
        hud: { name: 'HUD editor', text: 'Σέρνεις τα widgets όπου θέλεις. Κουμπώνουν στις άκρες, στη μέση και μεταξύ τους, και με τα βελάκια τα μετακινείς ένα pixel τη φορά.' },
        minimap: { name: 'Minimap', text: 'Κάθε block με το χρώμα του, χάρτης σπηλιάς όταν είσαι κάτω από τη γη, στρογγυλό ή τετράγωνο. Διαβάζει τον κόσμο λίγο λίγο, οπότε δεν σου τρώει FPS.' },
        waypoints: { name: 'Waypoints', text: 'Πάτα B για να σημειώσεις πού στέκεσαι. Κάθε waypoint φαίνεται στο minimap και μέσα στον κόσμο με την απόστασή του, ακόμα και πίσω από τοίχους.' },
        zoom: { name: 'Zoom', text: 'Κράτα το C για ομαλό zoom και κύλησε τη ρόδα για πιο κοντά. Η ρύθμιση FOV σου δεν αλλάζει ποτέ.' },
        fullbright: { name: 'Fullbright', text: 'Βλέπεις στο σκοτάδι χωρίς να αλλάξεις τη Φωτεινότητα. Τέσσερα επίπεδα, από λίγο μέχρι πλήρες.' },
        cosmetics: { name: 'Cosmetics', text: 'Τέσσερα capes του Astryx, στέμμα, φωτοστέφανο ή ψηλό καπέλο, και φτερά. Δωρεάν, και φαίνονται μόνο στη δική σου οθόνη.' },
        itemphysics: { name: 'Item physics', text: 'Τα αντικείμενα που πέφτουν ξαπλώνουν στο έδαφος, αντί να αιωρούνται και να γυρίζουν.' },
        profiles: { name: 'Profiles', text: 'Κράτα ένα setup για PvP και ένα για Survival, το καθένα με τα δικά του mods, πλήκτρα και HUD, και άλλαξε με ένα κλικ.' }
      }
    },
    mods: {
      title: 'Και τα 34 mods, σε ένα μενού',
      text: 'Αυτό είναι το μενού που ανοίγει με Right Shift μέσα στο παιχνίδι. Δοκίμασέ το εδώ: ψάξε, και άνοιξε ή κλείσε mods.',
      keysType: 'Γράψε για αναζήτηση',
      keysMove: 'Κίνηση',
      keysToggle: 'On ή off',
      all: 'Όλα τα mods',
      searchTitle: 'Αναζήτηση',
      count: '{shown} mods, {on} ανοιχτά',
      search: 'Αναζήτηση στα mods',
      searchPlaceholder: 'Αναζήτηση',
      clearSearch: 'Καθάρισε την αναζήτηση',
      none: 'Κανένα mod δεν ταιριάζει με «{q}».',
      on: 'On',
      off: 'Off',
      client: 'Client',
      clientOff: 'Το client είναι κλειστό, οπότε όλα τα mods έχουν σταματήσει. Άνοιξέ το ξανά με τον διακόπτη.',
      categories: { hud: 'HUD', movement: 'Κίνηση', visual: 'Εικόνα', interface: 'Διεπαφή', utility: 'Εργαλεία' },
      note: 'Κάποιοι servers δεν επιτρέπουν minimap, free look ή health indicators. Δες τους κανόνες του server που παίζεις.',
      descriptions: modsEl
    },
    launcher: {
      title: 'Έρχεται με τον Astryx Launcher',
      text: 'Ο launcher σού εγκαθιστά το Minecraft, το Fabric και το client. Μπαίνεις με Microsoft και πατάς Play.',
      points: [
        'Instances για κάθε έκδοση, το καθένα με τα δικά του mods και τη δική του μνήμη.',
        'Mods, resource packs και shaders από το Modrinth, με ένα κλικ.',
        'Mods για FPS, όπως το Sodium, σε κάθε νέο instance.',
        'Χρησιμοποιεί τα αρχεία που ήδη έχεις από τον επίσημο launcher, οπότε η πρώτη εκκίνηση είναι πιο γρήγορη.'
      ],
      image: 'Η αρχική σελίδα του Astryx Launcher'
    },
    feedback: {
      title: 'Πες μας τι να φτιάξουμε',
      text: 'Ιδέες, bugs, οτιδήποτε. Διαβάζουμε κάθε μήνυμα.',
      kind: 'Για τι είναι;',
      kinds: { idea: 'Μια ιδέα', bug: 'Κάτι χάλασε', other: 'Κάτι άλλο' },
      hearts: 'Πόσες καρδιές του δίνεις;',
      heartsLabel: '{n} από 5 καρδιές',
      message: 'Το μήνυμά σου',
      messagePlaceholder: 'Τι έγινε, ή τι θα ήθελες να δεις;',
      contact: 'Όνομα στο Discord ή email',
      contactHint: 'Μόνο αν θέλεις απάντηση.',
      send: 'Στείλε το feedback',
      sending: 'Στέλνεται',
      sent: 'Στάλθηκε. Ευχαριστούμε που μας το είπες.',
      sendAnother: 'Στείλε κι άλλο',
      error: 'Δεν στάλθηκε. Έλεγξε τη σύνδεσή σου και δοκίμασε ξανά, ή γράψε μας στο Discord.',
      empty: 'Γράψε πρώτα ένα μήνυμα.',
      local: 'Το feedback περνάει από το Netlify, οπότε δουλεύει όταν το site είναι online.',
      discord: 'Προτιμάς chat; Έλα στο Discord μας.'
    },
    download: {
      title: 'Κατέβασε το Astryx',
      text: 'Ο launcher σε ένα αρχείο εγκατάστασης. Η Java και το Astryx Client είναι μέσα, οπότε δεν χρειάζεται τίποτα άλλο.',
      button: 'Κατέβασμα για Windows',
      buttonMeta: 'Έκδοση {version}, setup, {size}',
      version: 'Έκδοση',
      released: 'Κυκλοφόρησε',
      size: 'Μέγεθος',
      file: 'Αρχείο',
      checksum: 'SHA-256 του setup',
      copy: 'Αντιγραφή',
      copied: 'Αντιγράφηκε',
      stepsTitle: 'Πώς ξεκινάς',
      steps: [
        { title: 'Άνοιξε το {file}', text: 'Αν τα Windows πουν ότι προστάτευσαν τον υπολογιστή σου, πάτα Περισσότερες πληροφορίες και μετά Εκτέλεση οπωσδήποτε. Γίνεται μία φορά, επειδή το setup είναι καινούργιο.' },
        { title: 'Πάτα Install', text: 'Μπαίνει στον φάκελο του χρήστη σου χωρίς δικαιώματα διαχειριστή, και προσθέτει το Astryx στο μενού Έναρξη.' },
        { title: 'Μπες με Microsoft', text: 'Με τον λογαριασμό που έχει το Minecraft: Java Edition.' },
        { title: 'Παίξε με το client', text: 'Φτιάξε ένα instance Fabric 1.21.11 και πάτα Play. Μέσα στον κόσμο, πάτα Right Shift.' }
      ],
      needsTitle: 'Χρειάζεσαι',
      needs: ['Windows 10 ή 11, 64-bit', 'Λογαριασμό Minecraft: Java Edition', 'Internet για το πρώτο κατέβασμα'],
      newTitle: 'Νέα στην {version}',
      news: [
        'Οι ρυθμίσεις που αλλάζεις μέσα στο παιχνίδι μένουν, και μετά από restart',
        'Νέα εμφάνιση σε όλο τον launcher, με κάρτες και animations σε κάθε σελίδα',
        'Πιο γρήγορη πρώτη εκκίνηση: η μουσική κατεβαίνει αφού ανοίξει το παιχνίδι',
        'Τα μενού του Minecraft, η αρχική οθόνη και το μενού των mods με το στυλ του Astryx και καθαρή γραμματοσειρά',
        'FPS lows που δουλεύουν, prefixes στο scoreboard, ζωή σε παίκτες και mobs, και ομαλό minimap με παίκτες',
        'Γρανάζι σε κάθε widget στον HUD editor'
      ],
      license: 'Δωρεάν για προσωπική χρήση. Μπορείς να το δώσεις σε φίλο, αλλά μην το ανεβάζεις αλλού και μην το πουλάς.',
      back: 'Πίσω στο client'
    },
    footer: {
      made: 'Από τους basilakos1 και GLS_LP, μαζί με την κοινότητα του Astryx.',
      legal: 'Δεν είναι επίσημο προϊόν Minecraft. Δεν έχει εγκριθεί από τη Mojang ή τη Microsoft και δεν συνδέεται με αυτές.',
      discord: 'Discord'
    }
  }
};
