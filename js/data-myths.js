/* Myths & Folklore wing.
   Each story can have: summary (one or two sentences, used by the daily story),
   comic (panels with art paths), and md (a prose retelling in /stories). */

const COMICS = {
  prometheus: {
    title: "Prometheus and the Stolen Fire",
    region: "greek",
    sources: "Hesiod, Theogony and Works and Days; Aeschylus, Prometheus Bound",
    md: "stories/greek/prometheus.md",
    panels: [
      { art: "art/myths/prometheus/panel-01.png", scene: "The potter Titan",
        caption: "Before there was fire on earth, the Titan Prometheus, whose name means Forethought, shaped the first people out of clay and river water." },
      { art: "art/myths/prometheus/panel-02.png", scene: "The trick at Mekone",
        caption: "When gods and mortals met to divide a sacrifice, Prometheus wrapped the bones in shining fat and hid the meat inside an ox's stomach. Zeus chose the fat. Ever since, people burn the bones for the gods and keep the meat." },
      { art: "art/myths/prometheus/panel-03.png", scene: "Zeus withholds fire",
        caption: "Zeus saw the trick and was furious. 'Let them eat their meat raw,' he said, and he hid fire from mankind." },
      { art: "art/myths/prometheus/panel-04.png", scene: "The fennel stalk",
        caption: "Prometheus climbed to the hearth of the gods and carried off a glowing ember, hidden inside a hollow stalk of giant fennel." },
      { art: "art/myths/prometheus/panel-05.png", scene: "Fire among mortals",
        caption: "Down below, the ember became a hearth. People cooked, worked bronze, and sat up past dark. Aeschylus has Prometheus say he taught them every art." },
      { art: "art/myths/prometheus/panel-06.png", scene: "Pandora's jar",
        caption: "Zeus answered with a gift: Pandora, shaped by Hephaestus and given to Prometheus's brother Epimetheus, Afterthought. She opened her jar, and sorrows flew out. Only Hope stayed inside." },
      { art: "art/myths/prometheus/panel-07.png", scene: "Chained in the Caucasus",
        caption: "Prometheus was chained to a crag at the edge of the world. Each day an eagle tore at his liver, and each night it grew back." },
      { art: "art/myths/prometheus/panel-08.png", scene: "Heracles' arrow",
        caption: "Generations later, the hero Heracles passed that way, shot the eagle, and broke the chains. Fire stayed with us." }
    ]
  }
};

const REGIONS = [
  { id: "greek", name: "Greek", mark: "Α", blurb: "Gods of Olympus, Titans, heroes and monsters, from Homer, Hesiod and the tragedians.",
    stories: [
      { id: "prometheus", title: "Prometheus and the Stolen Fire", summary: "A Titan tricks Zeus, steals fire in a fennel stalk, and is chained to a mountain for it.", ready: true },
      { id: "persephone", title: "Persephone and Demeter", summary: "Hades carries Persephone to the underworld; her mother's grief makes the earth barren until a bargain gives us the seasons." },
      { id: "perseus", title: "Perseus and Medusa", summary: "With a mirrored shield and winged sandals, Perseus beheads the Gorgon and rescues Andromeda from a sea monster." },
      { id: "heracles", title: "The Twelve Labours of Heracles", summary: "To atone for a madness sent by Hera, Heracles kills the Nemean lion, the Hydra and more, and drags Cerberus up from below." },
      { id: "theseus", title: "Theseus and the Minotaur", summary: "With Ariadne's thread, Theseus walks into the Labyrinth of Crete and walks out again." },
      { id: "argonauts", title: "Jason and the Argonauts", summary: "A ship of heroes sails for the Golden Fleece, and Medea's magic gets it home." },
      { id: "orpheus", title: "Orpheus and Eurydice", summary: "A musician sings his way into the underworld for his wife, and loses her by looking back." },
      { id: "troy", title: "The Fall of Troy", summary: "A golden apple, a stolen queen, ten years of war, and a wooden horse." },
      { id: "icarus", title: "Daedalus and Icarus", summary: "Father and son escape Crete on wings of wax; the son flies too close to the sun." }
    ]},
  { id: "roman", name: "Roman", mark: "R", blurb: "Rome's founding legends, and Greek myths retold in Latin by Virgil and Ovid.",
    stories: [
      { id: "aeneas", title: "Aeneas, from Troy to Italy", summary: "A Trojan prince carries his father out of the burning city and sails west to found the Roman line." },
      { id: "romulus", title: "Romulus and Remus", summary: "Twins nursed by a she-wolf grow up to found a city; one brother kills the other at its walls." },
      { id: "janus", title: "Janus of the Doorways", summary: "The two-faced god of beginnings, whose temple doors stood open in war and shut in peace." },
      { id: "pyramus", title: "Pyramus and Thisbe", summary: "Lovers whisper through a crack in a wall; a misread lion's trail ends in tragedy under a mulberry tree." },
      { id: "numa", title: "Numa and the Nymph Egeria", summary: "Rome's second king learns law and ritual from a water nymph in a sacred grove." }
    ]},
  { id: "norse", name: "Norse", mark: "ᚱ", blurb: "From the Eddas of Iceland: frost giants, the world tree, and the end of the world.",
    stories: [
      { id: "ymir", title: "The Body of Ymir", summary: "Odin and his brothers kill the first giant and build the world from his body: his skull becomes the sky." },
      { id: "yggdrasil", title: "Yggdrasil and the Nine Worlds", summary: "An ash tree holds the worlds together, while a dragon gnaws its roots and a squirrel carries insults up and down." },
      { id: "odin-runes", title: "Odin Wins the Runes", summary: "Odin hangs nine nights on the world tree, wounded by his own spear, to learn the runes." },
      { id: "utgard", title: "Thor in Utgard", summary: "Thor loses a drinking contest, a race and a wrestling match, then learns he was fighting the sea, thought and old age." },
      { id: "baldr", title: "The Death of Baldr", summary: "Every thing swears not to harm the shining god, except the mistletoe, which Loki puts in a blind god's hand." },
      { id: "ragnarok", title: "Ragnarök", summary: "The wolf breaks free, the gods fall, the world burns and sinks, and a green earth rises again." }
    ]},
  { id: "egyptian", name: "Egyptian", mark: "𓂀", blurb: "The sun's daily voyage, the murdered king Osiris, and the weighing of the heart.",
    stories: [
      { id: "nun", title: "Creation from the Waters of Nun", summary: "From endless dark water a mound rises, and on it the first god brings the world into being." },
      { id: "osiris", title: "Osiris, Isis and Set", summary: "Set murders his brother Osiris; Isis gathers his scattered body, and their son Horus fights for the throne." },
      { id: "ra-night", title: "The Night Voyage of Ra", summary: "Each night the sun god sails through the underworld and fights the serpent Apep to rise again." },
      { id: "weighing", title: "The Weighing of the Heart", summary: "The dead man's heart is weighed against the feather of Ma'at; a monster waits for the heavy ones." }
    ]},
  { id: "mesopotamian", name: "Mesopotamian", mark: "𒀭", blurb: "The oldest written stories on earth, pressed into clay in Sumer and Babylon.",
    stories: [
      { id: "gilgamesh", title: "The Epic of Gilgamesh", summary: "A tyrant king finds a friend in the wild man Enkidu, loses him, and searches the ends of the earth for a way not to die." },
      { id: "enuma", title: "Enuma Elish", summary: "Marduk defeats the sea-dragon Tiamat and splits her body to make heaven and earth." },
      { id: "inanna", title: "Inanna's Descent", summary: "The queen of heaven passes seven gates into the underworld, giving up a garment at each." },
      { id: "atrahasis", title: "Atrahasis and the Flood", summary: "The gods, annoyed by human noise, send a flood; one wise man is warned to build a boat." }
    ]},
  { id: "persian", name: "Persian", mark: "ف", blurb: "Kings and heroes of the Shahnameh, Ferdowsi's Book of Kings.",
    stories: [
      { id: "simurgh", title: "Zal and the Simurgh", summary: "A white-haired baby left on a mountain is raised by the great bird Simurgh, who gives him a feather to call her." },
      { id: "rostam", title: "Rostam and Sohrab", summary: "The greatest hero fights a young champion in single combat, and learns too late it was his son." },
      { id: "jamshid", title: "Jamshid's Golden Age", summary: "A king of marvels rules for centuries, grows proud, and loses the divine glory." }
    ]},
  { id: "indian", name: "Indian", mark: "ॐ", blurb: "Gods, avatars and epic heroes from the Puranas, Ramayana and Mahabharata.",
    stories: [
      { id: "churning", title: "The Churning of the Ocean", summary: "Gods and demons use a mountain as a churn and a serpent as rope to win the nectar of immortality." },
      { id: "rama", title: "The Ramayana", summary: "Prince Rama, exiled to the forest, crosses to Lanka with an army of monkeys to rescue Sita." },
      { id: "ganga", title: "The Descent of the Ganga", summary: "The heavenly river falls to earth, and Shiva catches it in his hair so its force won't shatter the world." },
      { id: "savitri", title: "Savitri and Satyavan", summary: "A wife follows Death himself and talks him into giving her husband back." },
      { id: "ganesha", title: "How Ganesha Got His Head", summary: "Parvati's son guards her door against Shiva, and gets an elephant's head in the end." }
    ]},
  { id: "chinese", name: "Chinese", mark: "龍", blurb: "Creation giants, moon goddesses and the long road to the west.",
    stories: [
      { id: "pangu", title: "Pangu Separates Heaven and Earth", summary: "A giant hatches from a cosmic egg and pushes sky and earth apart for 18,000 years." },
      { id: "nuwa", title: "Nüwa Mends the Sky", summary: "When a pillar of heaven breaks, the goddess patches the sky with stones of five colours." },
      { id: "change", title: "Houyi and Chang'e", summary: "An archer shoots down nine of ten suns; his wife drinks the elixir and floats up to the moon." },
      { id: "cowherd", title: "The Cowherd and the Weaver Girl", summary: "Lovers set on opposite banks of the Milky Way meet once a year on a bridge of magpies. Look up: they are Vega and Altair." },
      { id: "journey", title: "Journey to the West", summary: "A monk travels to India for scriptures, guarded by the unruly Monkey King." }
    ]},
  { id: "japanese", name: "Japanese", mark: "神", blurb: "From the Kojiki: the making of the islands and the sun goddess in her cave.",
    stories: [
      { id: "izanagi", title: "Izanagi and Izanami", summary: "Two gods stir the sea with a jewelled spear and make Japan; later he follows her into the land of the dead." },
      { id: "amaterasu", title: "Amaterasu in the Cave", summary: "The sun goddess hides in a cave and the world goes dark, until a dance and a mirror draw her out." },
      { id: "orochi", title: "Susanoo and the Eight-Headed Serpent", summary: "The storm god gets a monster drunk on eight vats of sake and finds a sword in its tail." },
      { id: "urashima", title: "Urashima Tarō", summary: "A fisherman visits the palace under the sea for three days and comes home three hundred years later." }
    ]},
  { id: "celtic", name: "Celtic", mark: "☘", blurb: "Irish and Welsh tales of heroes, shape-changers and the Otherworld.",
    stories: [
      { id: "lir", title: "The Children of Lir", summary: "A jealous stepmother turns four children into swans for nine hundred years." },
      { id: "fionn", title: "Fionn and the Salmon of Knowledge", summary: "A boy burns his thumb on a magic salmon, sucks it, and knows all things." },
      { id: "cuchulainn", title: "Cú Chulainn and the Táin", summary: "A teenage hero holds off an entire army at a river ford while Ulster lies under a curse." },
      { id: "oisin", title: "Oisín in Tír na nÓg", summary: "A hero rides to the land of youth; when he returns and touches the ground, three hundred years fall on him at once." },
      { id: "mabinogi", title: "Branwen, from the Mabinogion", summary: "A Welsh princess married to the king of Ireland, a slight avenged, and a giant who lays himself down as a bridge." }
    ]},
  { id: "slavic", name: "Slavic", mark: "Ж", blurb: "Forest witches, deathless sorcerers and the thunder god.",
    stories: [
      { id: "babayaga", title: "Vasilisa and Baba Yaga", summary: "Sent to the witch's hut on chicken legs for fire, a girl survives with help from a doll her mother left her." },
      { id: "koschei", title: "Koschei the Deathless", summary: "His death is in a needle, in an egg, in a duck, in a hare, in a chest, under an oak." },
      { id: "firebird", title: "The Firebird", summary: "A prince chases a glowing feather and is helped by a grey wolf." },
      { id: "perun", title: "Perun and Veles", summary: "The thunder god in the treetop strikes the serpent god in the roots, and the rain comes." }
    ]},
  { id: "folk", name: "Folk tales", mark: "❦", blurb: "Stories told across many lands: fables, frame tales and fairy tales.",
    stories: [
      { id: "scheherazade", title: "Scheherazade", summary: "To stay alive, a young woman tells the king a story each night and stops at the best part." },
      { id: "aesop", title: "Aesop's Fables", summary: "Talking animals with a moral at the end, from a storyteller said to have been a slave on Samos." },
      { id: "sinbad", title: "The Voyages of Sinbad", summary: "A merchant of Baghdad sails seven times, meets the giant roc bird, and always comes home richer." }
    ]}
];
