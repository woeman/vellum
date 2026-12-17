/* Myths & Folklore wing.
   Each story can have: summary (one or two sentences, used by the daily story),
   comic (panels with art paths), and md (a prose retelling in /stories). */

const COMICS = {
  prometheus: {
    title: "Prometheus and the Stolen Fire",
    region: "greek",
    sources: "Hesiod, Theogony and Works and Days; Aeschylus, Prometheus Bound",
    md: "stories/greek/prometheus.md",
    // art: false until the panels are in art/myths/prometheus/ (drop-in slot "comic-panel"). The app switches the comic on by itself once all 8 are there.
    art: false,
    panels: [
      { art: "art/myths/prometheus/panel-01.webp", scene: "The potter Titan",
        caption: "Before there was fire on earth, the Titan Prometheus, whose name means Forethought, shaped the first people out of clay and river water." },
      { art: "art/myths/prometheus/panel-02.webp", scene: "The trick at Mekone",
        caption: "When gods and mortals met to divide a sacrifice, Prometheus wrapped the bones in shining fat and hid the meat inside an ox's stomach. Zeus chose the fat. Ever since, people burn the bones for the gods and keep the meat." },
      { art: "art/myths/prometheus/panel-03.webp", scene: "Zeus withholds fire",
        caption: "Zeus saw the trick and was furious. 'Let them eat their meat raw,' he said, and he hid fire from mankind." },
      { art: "art/myths/prometheus/panel-04.webp", scene: "The fennel stalk",
        caption: "Prometheus climbed to the hearth of the gods and carried off a glowing ember, hidden inside a hollow stalk of giant fennel." },
      { art: "art/myths/prometheus/panel-05.webp", scene: "Fire among mortals",
        caption: "Down below, the ember became a hearth. People cooked, worked bronze, and sat up past dark. Aeschylus has Prometheus say he taught them every art." },
      { art: "art/myths/prometheus/panel-06.webp", scene: "Pandora's jar",
        caption: "Zeus answered with a gift: Pandora, shaped by Hephaestus and given to Prometheus's brother Epimetheus, Afterthought. She opened her jar, and sorrows flew out. Only Hope stayed inside." },
      { art: "art/myths/prometheus/panel-07.webp", scene: "Chained in the Caucasus",
        caption: "Prometheus was chained to a crag at the edge of the world. Each day an eagle tore at his liver, and each night it grew back." },
      { art: "art/myths/prometheus/panel-08.webp", scene: "Heracles' arrow",
        caption: "Generations later, the hero Heracles passed that way, shot the eagle, and broke the chains. Fire stayed with us." }
    ]
  }
};

const REGIONS = [
  { id: "greek", name: "Greek", mark: "Α", blurb: "Gods of Olympus, Titans, heroes and monsters, from Homer, Hesiod and the tragedians.",
    stories: [
      { id: "prometheus", title: "Prometheus and the Stolen Fire", summary: "A Titan tricks Zeus, steals fire in a fennel stalk, and is chained to a mountain for it.", md: "stories/greek/prometheus.md" },
      { id: "persephone", title: "Persephone and Demeter", summary: "Hades carries Persephone to the underworld; her mother's grief makes the earth barren until a bargain gives us the seasons." },
      { id: "perseus", title: "Perseus and Medusa", summary: "With a mirrored shield and winged sandals, Perseus beheads the Gorgon and rescues Andromeda from a sea monster." },
      { id: "heracles", title: "The Twelve Labours of Heracles", summary: "To atone for a madness sent by Hera, Heracles kills the Nemean lion, the Hydra and more, and drags Cerberus up from below." },
      { id: "theseus", title: "Theseus and the Minotaur", summary: "With Ariadne's thread, Theseus walks into the Labyrinth of Crete and walks out again." },
      { id: "argonauts", title: "Jason and the Argonauts", summary: "A ship of heroes sails for the Golden Fleece, and Medea's magic gets it home." },
      { id: "orpheus", title: "Orpheus and Eurydice", summary: "A musician sings his way into the underworld for his wife, and loses her by looking back." },
      { id: "troy", title: "The Fall of Troy", summary: "A golden apple, a stolen queen, ten years of war, and a wooden horse." },
      { id: "icarus", title: "Daedalus and Icarus", summary: "Father and son escape Crete on wings of wax; the son flies too close to the sun." },
      { id: "ladon", md: "stories/greek/ladon.md", title: "Ladon and the Golden Apples", summary: "A sleepless hundred-headed dragon guards the golden apples of the Hesperides at the edge of the world, until Heracles comes for them; Hera sets him in the sky as Draco." }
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
      { id: "ragnarok", title: "Ragnarök", summary: "The wolf breaks free, the gods fall, the world burns and sinks, and a green earth rises again." },
      { id: "fafnir", md: "stories/norse/fafnir.md", title: "Fafnir and Sigurd", summary: "Cursed gold turns Fafnir into a dragon. Sigurd kills him from a pit with the sword Gram, tastes his blood, and understands the birds." }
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
      { id: "enuma", md: "stories/mesopotamian/enuma.md", title: "Enuma Elish", summary: "Marduk defeats the sea-dragon Tiamat and splits her body to make heaven and earth." },
      { id: "inanna", title: "Inanna's Descent", summary: "The queen of heaven passes seven gates into the underworld, giving up a garment at each." },
      { id: "atrahasis", title: "Atrahasis and the Flood", summary: "The gods, annoyed by human noise, send a flood; one wise man is warned to build a boat." }
    ]},
  { id: "persian", name: "Persian", mark: "ف", blurb: "Kings and heroes of the Shahnameh, Ferdowsi's Book of Kings.",
    stories: [
      { id: "simurgh", md: "stories/persian/simurgh.md", title: "Zal and the Simurgh", summary: "A white-haired baby left on a mountain is raised by the great bird Simurgh, who gives him a feather to call her." },
      { id: "rostam", md: "stories/persian/rostam.md", title: "Rostam and Sohrab", summary: "The greatest hero fights a young champion in single combat, and learns too late it was his son." },
      { id: "jamshid", title: "Jamshid's Golden Age", summary: "A king of marvels rules for centuries, grows proud, and loses the divine glory." },
      { id: "rostam-rakhsh", md: "stories/persian/rostam-rakhsh.md", title: "Rostam and Rakhsh", summary: "The hero Rostam chooses the great horse Rakhsh and they become inseparable companions." },
      { id: "kaveh", md: "stories/persian/kaveh.md", title: "Kaveh the Blacksmith", summary: "The blacksmith Kaveh raises his leather apron as a banner and leads the people against the tyrant Zahhak." }
    ]},
  { id: "indian", name: "Indian", mark: "ॐ", blurb: "Gods, avatars and epic heroes from the Puranas, Ramayana and Mahabharata.",
    stories: [
      { id: "vritra", md: "stories/indian/vritra.md", title: "Indra and Vritra", summary: "In the Rigveda, the serpent Vritra coils round the mountains and holds back the waters, until Indra, full of soma, splits him with the thunderbolt and the rivers run free." },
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
      { id: "izanagi", title: "Izanagi and Izanami", summary: "Two gods stir the sea with a jewelled spear and make Japan; later he follows her into the land of the dead.", md: "stories/japanese/izanagi.md" },
      { id: "amaterasu", title: "Amaterasu in the Cave", summary: "The sun goddess hides in a cave and the world goes dark, until a dance and a mirror draw her out.", md: "stories/japanese/amaterasu.md" },
      { id: "orochi", md: "stories/japanese/orochi.md", title: "Susanoo and the Eight-Headed Serpent", summary: "The storm god gets a monster drunk on eight vats of sake and finds a sword in its tail." },
      { id: "urashima", md: "stories/japanese/urashima.md", title: "Urashima Tarō", summary: "A fisherman visits the palace under the sea for three days and comes home three hundred years later." },
      { id: "momotaro", md: "stories/japanese/momotaro.md", title: "Momotarō, the Peach Boy", summary: "A boy found inside a giant peach sets out with a dog, a monkey and a pheasant to defeat the ogres of Onigashima." },
      { id: "kaguya-hime", md: "stories/japanese/kaguya-hime.md", title: "Kaguya-hime, the Bamboo Princess", summary: "A bamboo cutter finds a tiny girl glowing in a stalk; she grows into a princess who sets her suitors impossible tasks and returns to the moon." },
      { id: "crane-wife", md: "stories/japanese/crane-wife.md", title: "The Crane Wife", summary: "A poor man saves a wounded crane; a stranger who becomes his wife weaves wondrous cloth, on one condition: he must never watch her work." },
      { id: "issun-boshi", md: "stories/japanese/issun-boshi.md", title: "Issun-bōshi, the One-Inch Boy", summary: "A boy no bigger than a thumb sails to the capital in a rice bowl with a needle for a sword, and beats an ogre from the inside." },
      { id: "yuki-onna", md: "stories/japanese/yuki-onna.md", title: "Yuki-onna, the Snow Woman", summary: "Spared by a pale spirit in a blizzard, a young woodcutter promises never to speak of her, and years later breaks his word." },
      { id: "tanuki-teakettle", md: "stories/japanese/tanuki-teakettle.md", title: "Bunbuku Chagama, the Lucky Teakettle", summary: "A temple kettle sprouts a tanuki's head and tail when set on the fire, and makes its kind owner's fortune as a tightrope walker." },
      { id: "kintaro", md: "stories/japanese/kintaro.md", title: "Kintarō, the Golden Boy", summary: "A strong boy raised in the mountains wrestles his animal friends and rides a bear, until a great warrior takes him into his service." }
    ]},
  { id: "celtic", name: "Celtic", mark: "☘", blurb: "Irish and Welsh tales of heroes, shape-changers and the Otherworld.",
    stories: [
      { id: "lir", title: "The Children of Lir", summary: "A jealous stepmother turns four children into swans for nine hundred years.", md: "stories/celtic/lir.md" },
      { id: "fionn", md: "stories/celtic/fionn.md", title: "Fionn and the Salmon of Knowledge", summary: "A boy burns his thumb on a magic salmon, sucks it, and knows all things." },
      { id: "cuchulainn", md: "stories/celtic/cuchulainn.md", title: "Cú Chulainn and the Táin", summary: "A teenage hero holds off an entire army at a river ford while Ulster lies under a curse." },
      { id: "oisin", md: "stories/celtic/oisin.md", title: "Oisín in Tír na nÓg", summary: "A hero rides to the land of youth; when he returns and touches the ground, three hundred years fall on him at once." },
      { id: "mabinogi", title: "Branwen, from the Mabinogion", summary: "A Welsh princess married to the king of Ireland, a slight avenged, and a giant who lays himself down as a bridge." },
      { id: "cuchulainn-name", md: "stories/celtic/cuchulainn-name.md", title: "How Cú Chulainn Got His Name", summary: "The boy Sétanta kills the smith Culann's fearsome hound and offers to guard his house in its place, becoming the Hound of Culann." },
      { id: "pwyll-rhiannon", md: "stories/celtic/pwyll-rhiannon.md", title: "Pwyll and Rhiannon", summary: "A Welsh prince chases a lady on a white horse whom no rider can catch, until he simply asks her to stop." },
      { id: "taliesin", md: "stories/celtic/taliesin.md", title: "Taliesin", summary: "Three drops from the witch Ceridwen's cauldron give a servant boy all knowledge; reborn after a shape-changing chase, he becomes the greatest of bards." },
      { id: "deirdre", md: "stories/celtic/deirdre.md", title: "Deirdre of the Sorrows", summary: "Promised from birth to the old king of Ulster, Deirdre flees with the young warrior Naoise, and is lured home by a false promise of peace." },
      { id: "selkie", md: "stories/celtic/selkie.md", title: "The Selkie Bride", summary: "A fisherman hides a seal-woman's skin so she must stay as his wife, until the day she finds it again." }
    ]},
  { id: "slavic", name: "Slavic", mark: "Ж", blurb: "Forest witches, deathless sorcerers and the thunder god.",
    stories: [
      { id: "babayaga", title: "Vasilisa and Baba Yaga", summary: "Sent to the witch's hut on chicken legs for fire, a girl survives with help from a doll her mother left her.", md: "stories/slavic/babayaga.md" },
      { id: "koschei", md: "stories/slavic/koschei.md", title: "Koschei the Deathless", summary: "His death is in a needle, in an egg, in a duck, in a hare, in a chest, under an oak." },
      { id: "firebird", md: "stories/slavic/firebird.md", title: "The Firebird", summary: "A prince chases a glowing feather and is helped by a grey wolf." },
      { id: "perun", title: "Perun and Veles", summary: "The thunder god in the treetop strikes the serpent god in the roots, and the rain comes." },
      { id: "frog-princess", md: "stories/slavic/frog-princess.md", title: "The Frog Princess", summary: "Prince Ivan marries a frog who is an enchanted princess and must complete tasks set by the tsar before her true form is restored." },
      { id: "dobrynya", md: "stories/slavic/dobrynya.md", title: "Dobrynya and the Dragon", summary: "The bogatyr Dobrynya Nikitich fights the dragon Zmey Gorynych to free captives and protect the land." },
      { id: "dragon-prince", md: "stories/slavic/dragon-prince.md", title: "The Dragon and the Prince", summary: "A prince defeats a dragon that has been demanding tribute, with the help of a grateful animal." },
      { id: "leshy", md: "stories/slavic/leshy.md", title: "The Leshy", summary: "A hunter who shows respect to the forest spirit is guided safely home, while those who mock him are led astray." },
      { id: "domovoi", md: "stories/slavic/domovoi.md", title: "The Domovoi", summary: "A family that leaves milk for the house spirit prospers, while one that neglects him suffers small misfortunes until the offering is restored." },
      { id: "rusalka", md: "stories/slavic/rusalka.md", title: "The Rusalka", summary: "A young woman who drowned becomes a rusalka and is later released by a ritual act of remembrance." },
      { id: "twelve-months", md: "stories/slavic/twelve-months.md", title: "The Twelve Months", summary: "A kind girl is helped by the twelve months of the year to gather impossible flowers, while her cruel stepsister is refused." },
    ]},
  { id: "folk", name: "Folk tales", mark: "❦", blurb: "Stories told across many lands: fables, frame tales and fairy tales.",
    stories: [
      { id: "scheherazade", title: "Scheherazade", summary: "To stay alive, a young woman tells the king a story each night and stops at the best part." },
      { id: "aesop", title: "Aesop's Fables", summary: "Talking animals with a moral at the end, from a storyteller said to have been a slave on Samos." },
      { id: "sinbad", title: "The Voyages of Sinbad", summary: "A merchant of Baghdad sails seven times, meets the giant roc bird, and always comes home richer." }
    ]}
];

/* ---------- World atlas, batch 1: Africa and across the Atlantic ----------
   Several of these traditions are living religions (Yoruba religion, Fon Vodun,
   Haitian Vodou, Santería, Candomblé, Louisiana Voodoo). Their stories are told
   here as the faithful tell them, described rather than judged. */
REGIONS.push(
  { id: "yoruba", name: "Yoruba", mark: "Ọ", blurb: "Sacred stories of the orishas from Ile-Ife and Oyo in what is now Nigeria and Benin, told in a religion still practised by millions.",
    stories: [
      { id: "obatala-earth", md: "stories/yoruba/obatala-earth.md", title: "Obatala and the Making of the Earth", summary: "Below the sky there was only water. Obatala climbed down a golden chain with a snail shell of earth, a hen and a palm nut; the hen scratched the earth into dry land at Ile-Ife. In some tellings it is Oduduwa who finishes the work." },
      { id: "eshu-hat", title: "Eshu and the Two-Coloured Hat", summary: "Eshu, the messenger at the crossroads, walks between two farmer friends in a hat red on one side and black on the other. They fall out over its colour, and learn that where you stand decides what you see." },
      { id: "oshun-rain", title: "Oshun Brings Back the Rain", summary: "When the orishas defied Olodumare, the rain stopped and the earth dried up. Oshun flew as a peacock to the house of the high god, scorched by the sun on the way, and her plea brought the rain back." },
      { id: "shango", title: "Shango, King of Oyo", summary: "Remembered as a fiery fourth king of Oyo who could call down lightning, Shango became the orisha of thunder, honoured with the double-headed axe." },
      { id: "olokun-flood", title: "Olokun's Flood", summary: "Angered that land had been made over her waters, Olokun, orisha of the deep sea, flooded the earth, until the waters were turned back and the land restored." }
    ]},
  { id: "akan", name: "Akan and Anansi", mark: "※", blurb: "Tales of Kwaku Anansi, the spider who owns all stories, from the Akan peoples of Ghana, carried across the Atlantic to the Caribbean.",
    stories: [
      { id: "anansi-stories", md: "stories/akan/anansi-stories.md", title: "How Anansi Bought the Sky God's Stories", summary: "Nyame the sky god sells his stories for a python, a leopard, a swarm of hornets and a fairy. Small Anansi catches every one by a trick, and stories have been called Anansesem, spider stories, ever since." },
      { id: "anansi-wisdom", md: "stories/akan/anansi-wisdom.md", title: "Anansi and the Pot of Wisdom", summary: "Anansi tries to hide all the world's wisdom in a pot at the top of a tree, but can't climb with it tied to his front. When his small son says to tie it on his back, the pot falls and wisdom scatters everywhere." },
      { id: "anansi-turtle", title: "Anansi and Turtle's Dinner", summary: "Anansi keeps sending his guest Turtle back to wash his hands until the food is gone. Turtle invites him to dinner at the bottom of the river, where Anansi can't stay down without stones in his coat." },
      { id: "nyame-sky", title: "Why the Sky Is So High", summary: "The sky once hung just above people's heads. An old woman pounding fufu kept hitting it with her pestle, until Nyame moved the sky far out of reach." }
    ]},
  { id: "fon", name: "Fon of Dahomey", mark: "◎", blurb: "The Vodun of the kingdom of Dahomey, now Benin, whose spirits crossed the ocean to become the lwa of Haitian Vodou.",
    stories: [
      { id: "mawu-lisa", md: "stories/fon/mawu-lisa.md", title: "Mawu-Lisa and the Rainbow Serpent", summary: "The creator Mawu-Lisa, moon and sun, female and male, rode through the world in the mouth of the serpent Aido-Hwedo. Where they stopped, mountains rose. Now the serpent lies coiled beneath the earth, holding it up." },
      { id: "legba-sky", title: "Legba and the Distant Sky", summary: "Legba, youngest child of Mawu and speaker of every language, was tired of being scolded. He had an old woman throw her washing water at the sky, and Mawu moved away, leaving Legba to carry messages between earth and heaven." },
      { id: "dan", title: "Dan, the Serpent of the Rainbow", summary: "Dan coils around the world and arches across the sky as the rainbow, a sign of life's endless circle and of wealth that keeps moving." }
    ]},
  { id: "zulu", name: "Zulu", mark: "Z", blurb: "Stories of the first people and the lightning skies of KwaZulu-Natal in southern Africa.",
    stories: [
      { id: "unkulunkulu", md: "stories/zulu/unkulunkulu.md", title: "Unkulunkulu and the Reeds", summary: "The first ancestor, Unkulunkulu, came out of a bed of reeds, uhlanga, and broke off from it the first people and the first cattle." },
      { id: "chameleon", md: "stories/zulu/chameleon.md", title: "The Chameleon and the Lizard", summary: "Unkulunkulu sent the slow chameleon to tell people they would never die, then sent the quick lizard with a message of death. The chameleon stopped to eat on the way, and the lizard arrived first." },
      { id: "inkanyamba", title: "Inkanyamba, the Storm Serpent", summary: "A great serpent said to live in the pool below Howick Falls; when it flies in search of a mate, summer storms tear across the land." }
    ]},
  { id: "ethiopian", name: "Ethiopian", mark: "ኢ", blurb: "The highlands of Ethiopia: the Queen of Sheba, the Ark of the Covenant, and churches cut from living rock.",
    stories: [
      { id: "makeda", title: "Makeda, Queen of Sheba", summary: "The Kebra Nagast tells how Queen Makeda travelled to King Solomon in Jerusalem. Their son Menelik became Ethiopia's first king and, by this account, brought the Ark of the Covenant to Aksum." },
      { id: "lalibela", title: "Lalibela's Churches", summary: "Legend says King Lalibela was shown a new Jerusalem in a vision, and that angels carved on through the night after his workers slept, cutting eleven churches down into the rock." },
      { id: "yared", title: "Saint Yared and the Three Birds", summary: "Ethiopian tradition says the young Yared was a struggling student until he watched a caterpillar climb a tree again and again and reach the top. Later, the story goes, three birds carried him to hear the songs of heaven, and he brought back the chant still sung in Ethiopian churches." },
      { id: "kaldi", title: "Kaldi and the Dancing Goats", summary: "A goatherd sees his goats dancing after eating red berries from a strange bush, and so, the legend goes, coffee was found." }
    ]},
  { id: "mande", name: "Mande and Mali", mark: "M", blurb: "The epic of Sundiata, founder of the Mali Empire, still sung by the griots of West Africa.",
    stories: [
      { id: "sogolon", title: "Sogolon, the Buffalo Woman", summary: "Two hunters kill the buffalo that is ravaging the land of Do and win as their reward Sogolon, a plain, hunched woman. A soothsayer foretells that her son will be a great king." },
      { id: "sundiata", title: "Sundiata, the Lion of Mali", summary: "Mocked as a boy who could not walk, Sundiata rises on an iron rod, goes into exile, and comes back to defeat the sorcerer king Sumanguru and found the Mali Empire." },
      { id: "balafon", title: "Balla Fasséké and the Sacred Balafon", summary: "Sundiata's griot, held captive by Sumanguru, plays the sorcerer's own sacred balafon so beautifully that he is spared, and the griot's art passes down his line." }
    ]},
  { id: "san", name: "San", mark: "◌", blurb: "Stories of the San of southern Africa, the |xam among them, whose rock paintings are among the oldest art on earth.",
    stories: [
      { id: "kaggen-eland", title: "|Kaggen Makes the Eland", summary: "The trickster |Kaggen, the mantis, made the first eland and fed it honey in secret. When his family hunted it, he grieved, and the eland became the animal most full of power." },
      { id: "healing-dance", title: "The Healing Dance", summary: "Around a night fire the women clap and sing while the healers dance until they enter a trance, drawing on the power the eland carries to pull sickness out of the people. Many San rock paintings are thought to show these dances." },
      { id: "milky-way", title: "The Girl Who Made the Stars", summary: "A girl threw wood ashes into the sky so that people could find their way home at night. They became the Milky Way." },
      { id: "kaggen-moon", title: "How the Moon Was Made", summary: "|Kaggen threw his shoe into the sky, and it became the moon." }
    ]},
  { id: "haitian", name: "Haitian Vodou", mark: "✢", blurb: "A living religion born in colonial Saint-Domingue from Fon, Yoruba and Kongo faiths, Catholic saints and the fight for freedom. The lwa are served today in Haiti and beyond.",
    stories: [
      { id: "legba-gate", title: "Papa Legba Opens the Gate", summary: "Every Vodou ceremony begins by saluting Papa Legba, the old man at the crossroads, because no other lwa can come through until he opens the way." },
      { id: "erzulie", title: "Erzulie Freda and Erzulie Dantor", summary: "Two faces of love: Freda, who delights in perfume, pink and gold, and Dantor, the fierce mother who protects her children, pictured as the dark-skinned Madonna with a scarred cheek." },
      { id: "gede", title: "Baron Samedi and the Gede", summary: "Baron Samedi, in his top hat, keeps the cemetery with Maman Brigitte. The Gede spirits of death are also spirits of life and laughter, honoured at Fèt Gede in early November." },
      { id: "bois-caiman", title: "The Ceremony at Bois Caïman", summary: "In August 1791, tradition says, the oungan Dutty Boukman and the manbo Cécile Fatiman led a ceremony in the woods that lit the slave revolt which became the Haitian Revolution." }
    ]},
  { id: "haitian-tales", name: "Haitian folk tales", mark: "K", blurb: "Stories told on Haitian porches after dark. The teller calls \"Krik?\" and the listeners answer \"Krak!\"",
    stories: [
      { id: "bouki-malice", md: "stories/haitian-tales/bouki-malice.md", title: "Bouki and Ti Malice", summary: "Big, greedy Bouki and his clever little friend Ti Malice: whatever Bouki plans, Malice ends up with the food and Bouki with the blame." },
      { id: "orange-tree", title: "The Magic Orange Tree", summary: "A girl starved by her stepmother plants an orange seed on her mother's grave and sings to it. The tree grows at her song, and when the stepmother climbs it, it grows up and away into the sky." },
      { id: "krik-krak", title: "Krik? Krak!", summary: "How a Haitian story starts: the teller asks if the listeners are ready, and they shout back that they are. If no one answers, there is no story." }
    ]},
  { id: "santeria", name: "Santería (Lucumí)", mark: "S", blurb: "The Yoruba orishas as they are served in Cuba, where enslaved Yoruba kept their faith under the names of Catholic saints.",
    stories: [
      { id: "ellegua", title: "Elegguá Opens the Way", summary: "The Cuban form of Eshu, a child-like trickster who guards every road and door, honoured first so that the way is open." },
      { id: "yemaya", title: "Yemayá, Mother of the Sea", summary: "The orisha of the sea and of motherhood, dressed in blue and white, whose skirts are the waves." },
      { id: "chango-oya", title: "Changó and Oyá", summary: "The thunder king and the queen of the storm wind, who fights at his side and keeps the gates of the cemetery." },
      { id: "saints", title: "The Orishas and the Saints", summary: "Changó was hidden behind Saint Barbara, Babalú Ayé behind Saint Lazarus, and Oshún behind Our Lady of Charity, Cuba's patron saint." }
    ]},
  { id: "candomble", name: "Candomblé", mark: "C", blurb: "Brazil's Afro-Brazilian religion, strongest in Bahia, where the orishas are called orixás.",
    stories: [
      { id: "iemanja", title: "Iemanjá on the Second of February", summary: "Each year in Salvador, crowds in white carry flowers, perfume and mirrors out to sea in boats as gifts for Iemanjá, queen of the waters." },
      { id: "oxossi", title: "Oxóssi, the Hunter with One Arrow", summary: "The orixá of the forest and the hunt, who brings down his prey with a single arrow, is the patron of many of Bahia's oldest Candomblé houses." },
      { id: "bonfim", title: "The Washing of Bonfim", summary: "Women in white skirts wash the steps of Salvador's Bonfim church with scented water in honour of Oxalá, the father of the orixás." }
    ]},
  { id: "louisiana", name: "Louisiana Voodoo", mark: "L", blurb: "New Orleans Voodoo, shaped by Haitian refugees, the Kongo and Fon roots of the enslaved, and the city's Catholic saints.",
    stories: [
      { id: "laveau", title: "Marie Laveau, Voodoo Queen", summary: "A free woman of colour, hairdresser and priestess in 19th-century New Orleans, whose tomb in St. Louis Cemetery No. 1 still draws visitors leaving gifts." },
      { id: "congo-square", title: "Sundays in Congo Square", summary: "On Sundays, enslaved and free people gathered in Congo Square to drum, sing and dance in African styles, a gathering often named among the roots of jazz." },
      { id: "st-john", title: "St John's Eve on the Bayou", summary: "Laveau's famous midsummer gatherings by Lake Pontchartrain, a tradition still kept on 23 June with a head-washing ceremony." },
      { id: "grand-zombi", title: "Li Grand Zombi, the Serpent", summary: "In New Orleans Voodoo, Li Grand Zombi was a great serpent spirit, kept and honoured in ceremony. Hollywood later took the word \"zombie\" for its walking dead." }
    ]}
);

REGIONS.push(
  { id: "african-creatures", name: "Spirits and creatures of Africa", mark: "☾", blurb: "Water spirits, lightning birds and swamp dragons from across the continent.",
    stories: [
      { id: "mami-wata", title: "Mami Wata", summary: "A water spirit honoured across West and Central Africa and its diaspora, often shown as a woman with a snake across her shoulders. She brings beauty, wealth and healing, and trouble for those who break her rules." },
      { id: "impundulu", title: "Impundulu, the Lightning Bird", summary: "In Zulu and Xhosa lore, a black-and-white bird as tall as a person whose wings beat out the thunder and who comes down to earth as lightning." },
      { id: "grootslang", title: "The Grootslang", summary: "The \"great snake\" of South Africa's Richtersveld, part elephant and part serpent, said to guard a cave of diamonds that has no bottom." },
      { id: "ninki-nanka", title: "Ninki Nanka", summary: "A dragon said to live in the swamps of the Gambia and Senegal; tradition warns that anyone who sees it will fall ill." },
      { id: "mokele-mbembe", title: "Mokele-Mbembe", summary: "Said to live in the rivers and swamps of the Congo Basin, a great long-necked creature whose name is often given as \"one who stops the flow of rivers\". Expeditions have gone looking for it; nobody has found it." },
      { id: "tokoloshe", title: "The Tokoloshe", summary: "A small, mischievous water spirit of Zulu and Xhosa folklore. Some people still raise their beds on bricks to stay out of its reach." },
      { id: "adze", title: "The Adze", summary: "In Ewe folklore of Togo and Ghana, a spirit that flies at night as a firefly and slips into houses to drain the strength of sleepers." }
    ]},
  { id: "caribbean", name: "Caribbean folklore", mark: "J", blurb: "Stories from Jamaica, Trinidad and the islands, where African, European and Indigenous tales met.",
    stories: [
      { id: "anansi-jamaica", title: "Bredda Anansi in Jamaica", summary: "The spider crossed the ocean with enslaved Akan people. In Jamaica he became the small one who outwits the strong, and \"Anansi stories\" became the word for any tall tale." },
      { id: "la-diablesse", title: "La Diablesse", summary: "In Trinidad and the eastern Caribbean, a beautiful woman in a long dress who leads men off into the forest at night. Under her skirts, one foot is a cow's hoof." },
      { id: "soucouyant", title: "The Soucouyant", summary: "An old woman by day who sheds her skin at night and flies as a ball of fire. Scatter rice at the door and she must stop to count every grain until dawn." },
      { id: "papa-bois", title: "Papa Bois", summary: "The old man of the forest in Trinidad, with horns and a hoof, who protects the animals and leads careless hunters astray." },
      { id: "duppies", title: "Duppies", summary: "In Jamaican belief, the spirits of the dead who wander at night, among them the Rolling Calf with eyes of fire and a chain dragging behind it." },
      { id: "mama-dlo", title: "Mama Dlo", summary: "In Trinidad and Tobago, the mother of the water: a woman above and an anaconda below, who guards the rivers and punishes people who foul them or harm their creatures." },
      { id: "douen", title: "The Douens", summary: "In Trinidad, the spirits of children who died before they were baptised. They wear wide straw hats, their feet point backwards, and they call living children away into the forest." },
      { id: "silk-cotton", title: "The Silk Cotton Tree", summary: "Across the Caribbean the great silk cotton tree, the ceiba, is said to be a gathering place for spirits and jumbies. People would not cut one down, or pass one alone at night." }
    ]},
  { id: "gullah", name: "Gullah and the American South", mark: "G", blurb: "African American tales from the Sea Islands and the plantations of the South, with roots in West African stories.",
    stories: [
      { id: "brer-rabbit", title: "Brer Rabbit and the Tar-Baby", summary: "Brer Fox traps Brer Rabbit with a doll made of tar. \"Do what you like, but please don't throw me in the briar patch,\" begs the rabbit, who was born and raised there." },
      { id: "flying-africans", title: "The Flying Africans", summary: "On the Georgia coast they tell how captive Igbo people at Igbo Landing in 1803 walked into the water rather than be enslaved, and how, in other tellings, enslaved Africans rose into the air and flew home." }
    ]}
);

/* ---------- World atlas, batch 2: the Americas and the Pacific ---------- */
REGIONS.push(
  { id: "aztec", name: "Aztec (Mexica)", mark: "☼", blurb: "The Mexica of Tenochtitlan, where Mexico City stands now: suns that rise and fall, a feathered serpent, and an eagle on a cactus.",
    stories: [
      { id: "five-suns", md: "stories/aztec/five-suns.md", title: "The Five Suns", summary: "Four worlds were made and ended by jaguars, wind, a rain of fire and a flood. In the dark at Teotihuacan, the humble god Nanahuatzin leapt into the fire and became the Fifth Sun, the one we live under." },
      { id: "quetzalcoatl-mictlan", md: "stories/aztec/quetzalcoatl-mictlan.md", title: "Quetzalcoatl in Mictlan", summary: "To make new people, Quetzalcoatl went down to Mictlan, the land of the dead, for the bones of the people before. He dropped and broke them as he fled, and the gods gave them life with their own blood, which is why people come in different sizes." },
      { id: "coyolxauhqui", md: "stories/aztec/coyolxauhqui.md", title: "Coyolxauhqui and the Birth of Huitzilopochtli", summary: "When the earth goddess Coatlicue fell pregnant from a ball of feathers, her daughter Coyolxauhqui led her four hundred brothers to kill her. Huitzilopochtli was born fully armed and cut Coyolxauhqui down; in some tellings her head became the moon." },
      { id: "tenochtitlan", md: "stories/aztec/tenochtitlan.md", title: "The Eagle on the Cactus", summary: "Huitzilopochtli told the wandering Mexica to settle where they saw an eagle on a prickly pear cactus. They found it on an island in Lake Texcoco and founded Tenochtitlan there; the scene is on Mexico's flag today." },
      { id: "tollan", md: "stories/aztec/tollan.md", title: "Tezcatlipoca and the Fall of Tollan", summary: "Tezcatlipoca brings about the ruin of the great city of Tollan and the departure of Quetzalcoatl." },
      { id: "calendar", md: "stories/aztec/calendar.md", title: "The Origin of the Calendar", summary: "The gods establish the sacred and solar calendars that order time, ritual and agriculture." },
    ]},
  { id: "maya", name: "Maya", mark: "◈", blurb: "The Popol Vuh of the K'iche' Maya of Guatemala, and the gods painted in the ancient Maya cities.",
    stories: [
      { id: "hero-twins", md: "stories/maya/hero-twins.md", title: "The Hero Twins in Xibalba", summary: "Hunahpu and Xbalanque were summoned to play ball against the lords of Xibalba, the underworld. They outwitted every trial, from the House of Bats to their own burning, and rose into the sky as the sun and the moon." },
      { id: "maize-people", md: "stories/maya/maize-people.md", title: "The People of Maize", summary: "The gods of the Popol Vuh tried to make people from mud and then from wood, and failed. At last they ground white and yellow maize and made the first four men from it, people who could speak, remember and give thanks." },
      { id: "world-tree", title: "The World Tree", summary: "The ancient Maya pictured a great ceiba tree at the centre of the world, its roots in the underworld and its branches in the heavens, with a tree at each of the four directions." },
      { id: "rabbit-moon", title: "The Rabbit in the Moon", summary: "The Maya moon goddess is often painted holding a rabbit, and across Mesoamerica people saw a rabbit, not a face, in the full moon." },
      { id: "popol-creation", md: "stories/maya/popol-creation.md", title: "The Creation of the World", summary: "The gods create the earth, plants and animals, then attempt to make people who will praise them." },
      { id: "ixchel", md: "stories/maya/ixchel.md", title: "Ix Chel, Goddess of the Moon and Medicine", summary: "Ix Chel, associated with the moon, childbirth and healing, is a powerful and complex goddess in Maya belief." },
    ]},
  { id: "maori", name: "Māori", mark: "∿", blurb: "The stories of Aotearoa New Zealand: the sky and the earth pushed apart, and the deeds of Māui.",
    stories: [
      { id: "rangi-papa", md: "stories/maori/rangi-papa.md", title: "Rangi and Papa", summary: "The sky father Ranginui and the earth mother Papatūānuku lay so close that their children lived in the dark. Tāne pushed them apart with his feet, and light came into the world." },
      { id: "maui-fish", md: "stories/maori/maui-fish.md", title: "Māui Fishes Up the North Island", summary: "With a hook made from his grandmother's jawbone, Māui hauled up a giant fish that became the North Island, Te Ika-a-Māui, the fish of Māui." },
      { id: "maui-sun", title: "Māui Slows the Sun", summary: "The days were too short, so Māui and his brothers snared the sun with ropes and beat it until it agreed to cross the sky more slowly." },
      { id: "mahuika", title: "Māui and the Fire Goddess", summary: "Māui put out every fire and went to his ancestress Mahuika for more. She gave him her burning fingernails one by one, then flung the last into the trees, which is why fire can still be rubbed from their wood." },
      { id: "hine-nui", title: "Māui and Hine-nui-te-pō", summary: "Māui tried to win everlasting life by crawling through the body of Hine-nui-te-pō, the great woman of the night. A fantail laughed, she woke, and Māui died; since then, all people die." }
    ]},
  { id: "polynesian", name: "Polynesian", mark: "△", blurb: "Voyagers who found the islands of the vast Pacific triangle, from Hawaiʻi to Rapa Nui, and the gods who sailed with them.",
    stories: [
      { id: "pele", title: "Pele, Goddess of the Volcano", summary: "Pele came to Hawaiʻi by canoe and dug fire pits down the island chain, chased by her sister the sea, until she made her home in the crater of Kīlauea, where she is still honoured." },
      { id: "hiiaka", title: "Hiʻiaka's Journey", summary: "Pele sent her youngest sister Hiʻiaka across the islands to bring back Lohiʻau, the chief she had met in a dream. Hiʻiaka fought monsters and healed the sick on the way, but Pele grew jealous at the delay and burned her sister's beloved lehua forest. Hula dancers still honour Hiʻiaka." },
      { id: "hina-moon", title: "Hina Goes to the Moon", summary: "Tired of endless work, Hina left for the moon. Across Polynesia people say she can still be seen there, beating out tapa cloth." },
      { id: "tagaloa", title: "Tagaloa Makes the Islands", summary: "In Samoan tradition, Tagaloa looked down from the heavens on endless sea. He sent a bird to look for land and threw down rocks that became the islands." },
      { id: "wayfinding", title: "Finding the Way by the Stars", summary: "Polynesian navigators crossed thousands of miles of open ocean by reading the stars, the swells and the birds, and many island peoples trace their ancestors to Hawaiki, the homeland across the sea." }
    ]}
);

/* ---------- World atlas, batch 3: Korea and Arabia ---------- */
REGIONS.push(
  { id: "korean", name: "Korean", mark: "한", blurb: "A bear who became a woman, a seventh daughter who walked into the underworld, and a tiger scared off by a persimmon.",
    stories: [
      { id: "dangun", md: "stories/korean/dangun.md", title: "Dangun and the Founding of Gojoseon", summary: "The heavenly prince Hwanung and the bear-woman Ungnyeo give birth to Dangun, founder of Gojoseon." },
      { id: "sun-moon", md: "stories/korean/sun-moon.md", title: "The Brother and Sister Who Became the Sun and Moon", summary: "A brother and sister escape a tiger that ate their mother and rise to become the sun and moon." },
      { id: "heungbu-nolbu", md: "stories/korean/heungbu-nolbu.md", title: "Heungbu and Nolbu", summary: "The kind younger brother is rewarded with gourds of treasure while the greedy older brother receives punishment." },
      { id: "kongjwi-patjwi", md: "stories/korean/kongjwi-patjwi.md", title: "Kongjwi and Patjwi", summary: "The kind Kongjwi is aided by supernatural helpers, marries after a lost shoe, and is later restored after being killed by her stepsister." },
      { id: "woodcutter-fairy", md: "stories/korean/woodcutter-fairy.md", title: "The Woodcutter and the Fairy", summary: "A woodcutter hides a fairy’s winged robe and marries her; she eventually returns to heaven with their children." },
      { id: "princess-bari", md: "stories/korean/princess-bari.md", title: "Princess Bari", summary: "The abandoned seventh daughter journeys to the underworld for the water of life and becomes the guide of souls." },
      { id: "jumong", md: "stories/korean/jumong.md", title: "Jumong, Founder of Goguryeo", summary: "Born from an egg to a heavenly father and a river-god’s daughter, the archer Jumong flees Buyeo and founds Goguryeo." },
      { id: "cheoyong", md: "stories/korean/cheoyong.md", title: "Cheoyong", summary: "The son of the dragon king of the East Sea becomes a courtier of Silla and drives away a plague spirit through dance." },
      { id: "tiger-persimmon", md: "stories/korean/tiger-persimmon.md", title: "The Tiger and the Persimmon", summary: "A tiger is frightened by a crying baby who stops when offered a persimmon, then by a thief and a cow, and flees in confusion." },
      { id: "green-frog", md: "stories/korean/green-frog.md", title: "The Green Frog", summary: "A frog always does the opposite of what his mother asks; after her death he weeps on the hillside, explaining why frogs croak there." }
    ]},
  { id: "southeast-asia", name: "Southeast Asia", mark: "❀", blurb: "Islands raised by a quarrelling sky and sea, a hundred children hatched from eggs, a sword returned to a turtle, and a giant still holding the mountains apart.",
    stories: [
      { id: "malakas-maganda", md: "stories/southeast-asia/malakas-maganda.md", title: "Malakas and Maganda", summary: "In this Tagalog creation story, a tired bird pecks open a bamboo stalk and out step the first man and woman, the Strong and the Beautiful." },
      { id: "mariang-makiling", md: "stories/southeast-asia/mariang-makiling.md", title: "Maria Makiling", summary: "The spirit of a mountain in Laguna gives ginger that turns to gold, lends plates for weddings, and withdraws when people grow greedy." },
      { id: "daragang-magayon", md: "stories/southeast-asia/daragang-magayon.md", title: "Daragang Magayon", summary: "The warrior a Bicolano chieftain's daughter loves is killed rescuing her father, she dies at his side, and from their grave rises Mount Mayon, its peak still wrapped in cloud." },
      { id: "bernardo-carpio", md: "stories/southeast-asia/bernardo-carpio.md", title: "Bernardo Carpio", summary: "A Filipino strongman trapped between two boulders in the Montalban gorge holds them apart, and every earthquake is him pushing to get free." },
      { id: "timun-mas", md: "stories/southeast-asia/timun-mas.md", title: "Timun Mas", summary: "A Javanese girl born from a golden cucumber flees the green giant who wants her back, throwing seeds, needles, salt and shrimp paste behind her." },
      { id: "dewi-sri", md: "stories/southeast-asia/dewi-sri.md", title: "Dewi Sri", summary: "A heavenly maiden born from a naga's tears dies young and is buried on earth; from her body grow coconut, spices and the first rice." },
      { id: "malin-kundang", md: "stories/southeast-asia/malin-kundang.md", title: "Malin Kundang", summary: "A poor boy from West Sumatra comes home rich and denies his old mother on the beach, and her curse turns him to stone." },
      { id: "puteri-gunung-ledang", md: "stories/southeast-asia/puteri-gunung-ledang.md", title: "Puteri Gunung Ledang", summary: "The Sultan of Melaka courts the princess of the mountain, and she answers with seven impossible gifts, the last a cup of his own son's blood." },
      { id: "lac-long-quan-au-co", md: "stories/southeast-asia/lac-long-quan-au-co.md", title: "Lạc Long Quân and Âu Cơ", summary: "A dragon lord and a mountain fairy have a hundred sons from a hundred eggs, then part, half to the sea and half to the mountains: the ancestors of the Vietnamese." },
      { id: "returned-sword", md: "stories/southeast-asia/returned-sword.md", title: "The Returned Sword", summary: "Lê Lợi wins Vietnam's freedom with a magic sword, then gives it back to a golden turtle in the lake now called Hoàn Kiếm." },
      { id: "thach-sanh", md: "stories/southeast-asia/thach-sanh.md", title: "Thạch Sanh", summary: "A kind woodcutter slays a python and a giant eagle and rescues a princess, while his false sworn brother keeps taking the credit." },
      { id: "son-tinh-thuy-tinh", md: "stories/southeast-asia/son-tinh-thuy-tinh.md", title: "Sơn Tinh and Thủy Tinh", summary: "The mountain god and the water god race to win a Hùng king's daughter; the loser still sends the floods every year." },
      { id: "preah-thong-neang-neak", md: "stories/southeast-asia/preah-thong-neang-neak.md", title: "Preah Thong and Neang Neak", summary: "A prince from across the sea marries the daughter of the Naga king, whose father draws back the water to give them a kingdom: the founding of Cambodia." },
      { id: "manohra", md: "stories/southeast-asia/manohra.md", title: "Manohra", summary: "A Thai prince marries a captured bird-maiden; when she flies home to escape danger, he follows her alone to the mountain of the kinnari." },
      { id: "mahagiri-nats", md: "stories/southeast-asia/mahagiri-nats.md", title: "The Mahagiri Nats of Mount Popa", summary: "A Burmese blacksmith too strong for his king's comfort is burned beneath a tree, his sister follows him into the fire, and both become spirits of Mount Popa." },
      { id: "kinabalu", md: "stories/southeast-asia/kinabalu.md", title: "The Widow of Mount Kinabalu", summary: "In Borneo the dead climb Aki Nabalu to rest, and on its summit stands a woman turned to stone, still watching the sea for her husband's ship." },
      { id: "nang-noppamas", md: "stories/southeast-asia/nang-noppamas.md", title: "Nang Noppamas and the First Krathong", summary: "A Sukhothai court lady folds banana leaves into a lotus and floats it with a candle under the full moon, beginning the Thai festival of Loy Krathong." },
      { id: "shwedagon", md: "stories/southeast-asia/shwedagon.md", title: "The Founding of the Shwedagon", summary: "Two merchant brothers receive eight hairs from the Buddha and carry them home, where a king enshrines them on a hill that becomes the golden pagoda." },
    ]},
  { id: "arabian", name: "Arabian Nights", mark: "ع", blurb: "Scheherazade's thousand and one nights: Sinbad's voyages, Ali Baba's cave, the City of Brass, and the most generous chief of the desert.",
    stories: [
      { id: "nights-frame", md: "stories/arabian/nights-frame.md", title: "Scheherazade's Frame Tale", summary: "Scheherazade tells stories each night to delay her execution and ultimately wins the king’s trust." },
      { id: "sinbad-whale", md: "stories/arabian/sinbad-whale.md", title: "Sinbad's Whale Island", summary: "Sinbad and his companions land on what they believe is an island, only to discover it is a sleeping whale." },
      { id: "sinbad-roc", md: "stories/arabian/sinbad-roc.md", title: "Sinbad and the Roc", summary: "Sinbad is carried aloft by the giant bird Roc and later escapes with diamonds from its valley." },
      { id: "ali-baba", md: "stories/arabian/ali-baba.md", title: "Ali Baba and the Forty Thieves", summary: "Ali Baba discovers the secret of the thieves’ cave and, with the help of the clever Morgiana, defeats them." },
      { id: "city-of-brass", md: "stories/arabian/city-of-brass.md", title: "The City of Brass", summary: "A prince and his companions journey to the legendary City of Brass and find it a warning against pride." },
      { id: "hatim-tai", md: "stories/arabian/hatim-tai.md", title: "Hatim Tai and His Generosity", summary: "The legendary Arab chieftain Hatim Tai is remembered for his boundless generosity." }
    ]}
);

/* The Myths tab groups regions by part of the world. "Coming" lists the next peoples to add. */
const CONTINENTS = [
  { id: "africa", name: "Africa", blurb: "The world's oldest storytelling: orishas and tricksters, epic kings and the first painters.", regions: ["yoruba", "akan", "fon", "egyptian", "zulu", "ethiopian", "mande", "san", "african-creatures"], coming: ["Kongo", "Maasai", "Malagasy", "Amazigh"] },
  { id: "atlantic", name: "Across the Atlantic", blurb: "West and Central African faiths carried to the Caribbean and the Americas, and kept alive there.", regions: ["haitian", "haitian-tales", "santeria", "candomble", "louisiana", "caribbean", "gullah"], coming: ["Puerto Rican and Cuban folk tales"] },
  { id: "middle-east", name: "The Middle East", blurb: "Clay tablets, kings of Persia and the oldest written stories.", regions: ["mesopotamian", "persian", "arabian"], coming: ["Canaanite"] },
  { id: "europe", name: "Europe and the North", blurb: "Olympus, the Eddas, the Otherworld and the birch forests.", regions: ["greek", "roman", "norse", "celtic", "slavic"], coming: ["Finnish Kalevala", "Welsh Mabinogion", "Scottish kelpies and selkies"] },
  { id: "asia", name: "Asia", blurb: "Epics, dragons, moon goddesses and the gods of Japan.", regions: ["indian", "chinese", "japanese", "korean", "southeast-asia"], coming: [] },
  { id: "americas", name: "The Americas", blurb: "Feathered serpents, hero twins and the raven who stole the sun.", regions: ["aztec", "maya"], coming: ["Inca", "Amazonian", "Northwest Coast"] },
  { id: "oceania", name: "Oceania", blurb: "Island voyagers, Māui's fishhook and the sky over the desert.", regions: ["maori", "polynesian"], coming: ["the sky stories of Aboriginal Australia, from sources communities share"] },
  { id: "everywhere", name: "Told everywhere", blurb: "Fables and frame tales that travelled across many lands.", regions: ["folk"], coming: [] }
];

/* Same story, different world: the same shapes turning up across the map. */
const ECHOES = [
  { id: "underworld", title: "The Journey to the Underworld", mark: "⇣", md: "echoes/underworld.md", blurb: "A living hero or god crosses into the land of the dead, and comes back changed, or comes back alone.",
    items: [
      { region: "mesopotamian", name: "Inanna's descent", text: "The queen of heaven gives up a garment or a jewel at each of seven gates, and comes before her sister Ereshkigal with nothing." },
      { region: "greek", name: "Orpheus", text: "His song wins Eurydice back from Hades, on one condition: he must not look back. He looks." },
      { region: "egyptian", name: "Ra in the Duat", text: "Each night the sun sails through the underworld, past its gates and monsters, to rise again at dawn." },
      { region: "maya", name: "The Hero Twins", text: "Hunahpu and Xbalanque survive the houses of Xibalba and rise as the sun and the moon." },
      { region: "japanese", name: "Izanagi in Yomi", text: "He follows his dead wife Izanami, sees what she has become, and seals the way behind him with a boulder." }
    ]},
  { id: "stolen-fire", title: "The Stolen Fire", mark: "♨", md: "echoes/stolen-fire.md", blurb: "The first fire is rarely given. A trickster or a hero takes it from the ones who kept it, and people can cook and keep warm at last.",
    items: [
      { region: "greek", name: "Prometheus", text: "The Titan hides an ember in a fennel stalk and carries it down to mortals, and is chained to a rock for it." },
      { region: "san", name: "|Kaggen and the ostrich", text: "The mantis tricks the ostrich into lifting the wing it hid the fire under, and runs off with the flame." },
      { region: "americas", name: "Grandmother Spider", text: "In the Cherokee telling, Possum and Buzzard are burned trying; Grandmother Spider brings a coal home in a little clay pot." },
      { region: "maori", name: "Māui and Mahuika", text: "Māui begs fire from his ancestress's fingernails until she flings the last flame into the trees." },
      { region: "indian", name: "Mātariśvan and Agni", text: "In the Rigveda, Mātariśvan fetches the hidden fire, itself the god Agni, and brings it back to the world." }
    ]},
  { id: "flood", md: "echoes/flood.md", title: "The Great Flood", mark: "≈", blurb: "Across the world, the gods drown an old world so that a new one can begin.",
    items: [
      { region: "mesopotamian", name: "Atrahasis and Utnapishtim", text: "A god warns one wise man to build a boat; birds are sent out to find dry land." },
      { region: "greek", name: "Deucalion and Pyrrha", text: "They ride out Zeus's flood in a chest, then make new people by throwing stones over their shoulders." },
      { region: "indian", name: "Manu and the fish", text: "A small fish Manu saves grows huge and tows his boat to a mountaintop." },
      { region: "chinese", name: "Yu the Great", text: "Yu tames the flood over thirteen years by digging channels to the sea instead of building dams." },
      { region: "yoruba", name: "Olokun's flood", text: "The sea orisha floods the newly made land until the waters are turned back." },
      { region: "maya", name: "The Popol Vuh", text: "The Maya gods wash away the people of wood, who had no hearts and no memory." }
    ]},
  { id: "trickster", md: "echoes/trickster.md", title: "The Trickster", mark: "☋", blurb: "Small, greedy and clever, the trickster breaks the rules and changes the world by accident.",
    items: [
      { region: "akan", name: "Anansi", text: "The spider who tricked the sky god out of every story." },
      { region: "yoruba", name: "Eshu", text: "The messenger whose two-coloured hat sets friends quarrelling." },
      { region: "haitian-tales", name: "Ti Malice", text: "Always one meal ahead of his friend Bouki." },
      { region: "norse", name: "Loki", text: "Shape-changer, gift-maker and, at the end, the gods' enemy." },
      { region: "greek", name: "Hermes", text: "On the day he was born he stole Apollo's cattle and walked them backwards." },
      { region: "chinese", name: "Sun Wukong", text: "The Monkey King who ate the peaches of immortality." },
      { region: "san", name: "|Kaggen", text: "The mantis who made the eland and threw his shoe up to be the moon." },
      { region: "americas", name: "Raven and Coyote", text: "Raven steals the sun from a box; Coyote scatters the stars." }
    ]},
  { id: "worldtree", md: "echoes/worldtree.md", title: "The World Tree", mark: "⚘", blurb: "A great tree at the centre of everything, its roots below the world and its branches in heaven.",
    items: [
      { region: "norse", name: "Yggdrasil", text: "The ash that holds the nine worlds, with a dragon at its roots and an eagle at its top." },
      { region: "slavic", name: "Perun's oak", text: "The thunder god sits in the branches; the serpent Veles waits in the roots." },
      { region: "mesopotamian", name: "The huluppu tree", text: "Inanna's tree by the Euphrates, with a serpent in its roots and a bird in its crown." },
      { region: "haitian", name: "The mapou", text: "The great silk-cotton tree, home of the lwa, where offerings are left at its roots." },
      { region: "indian", name: "The upside-down fig", text: "In the Gita, an eternal tree with its roots above and its branches below." },
      { region: "maya", name: "The ceiba", text: "For the Maya, the green ceiba stands at the centre of the world, joining underworld, earth and sky." }
    ]},
  { id: "first-humans", md: "echoes/first-humans.md", title: "The First People", mark: "♁", blurb: "Clay, mud, dust or a god's own breath: almost every people has a story of how the first humans were made.",
    items: [
      { region: "middle-east", name: "Adam from the dust", text: "In Genesis, God shapes the first man from the ground and breathes life into him." },
      { region: "greek", name: "Prometheus's clay", text: "In later Greek tellings Prometheus models people from clay and Athena gives them life." },
      { region: "chinese", name: "Nüwa's yellow earth", text: "The goddess shapes the first people by hand, then flicks mud from a rope to make the rest." },
      { region: "yoruba", name: "Obatala's clay", text: "Obatala moulds human bodies for Olodumare; the ones he made after too much palm wine are still his to protect." },
      { region: "maori", name: "Children of Rangi and Papa", text: "People descend from the gods born between Sky Father and Earth Mother once they are pushed apart." }
    ]},
  { id: "monster-slayer", md: "echoes/monster-slayer.md", title: "The Hero and the Monster", mark: "⚔", blurb: "Something huge and hungry threatens the world, and one hero goes out to meet it.",
    items: [
      { region: "mesopotamian", name: "Gilgamesh and Humbaba", text: "Gilgamesh and Enkidu kill the guardian of the cedar forest, and Enkidu later pays for it." },
      { region: "greek", name: "Perseus and Heracles", text: "Medusa's head, the Nemean lion and the many-headed Hydra." },
      { region: "indian", name: "Rama and Ravana", text: "The Ramayana's long war ends when Rama kills the ten-headed demon king." },
      { region: "japanese", name: "Susanoo and Orochi", text: "The storm god gets the eight-headed serpent drunk and finds a sword in its tail." },
      { region: "europe", name: "Beowulf", text: "Grendel, Grendel's mother, and at last a dragon that costs the old king his life." }
    ]},
  { id: "dragons", title: "Dragons and Serpents", mark: "∾", blurb: "A great serpent coils round the waters, the gold or the world itself. Sometimes a hero kills it; sometimes it holds everything up.",
    items: [
      { region: "norse", name: "Fafnir", text: "A man turned dragon by cursed gold, killed by Sigurd from a pit with the sword Gram." },
      { region: "mesopotamian", name: "Tiamat", text: "The sea-dragon of the Enuma Elish; Marduk splits her body to make heaven and earth." },
      { region: "indian", name: "Vritra", text: "The serpent who holds back the waters, until Indra's thunderbolt sets the rivers free." },
      { region: "japanese", name: "Yamata no Orochi", text: "Eight heads, eight vats of sake, and a sword in one of its tails." },
      { region: "greek", name: "Ladon", text: "The sleepless dragon of the golden apples, now the constellation Draco." },
      { region: "fon", name: "Aido-Hwedo", text: "The rainbow serpent who carried the creator, and now lies coiled beneath the earth to hold it up." },
      { region: "egyptian", name: "Apep", text: "The serpent Ra fights every night on his voyage through the underworld." },
      { region: "slavic", name: "Zmey Gorynych", text: "The many-headed dragon the bogatyr Dobrynya fights to free its captives." }
    ]},
  { id: "end-of-world", md: "echoes/end-of-world.md", title: "The End of the World", mark: "☄", blurb: "Some peoples see the world ending once, some see it ending again and again, and most see something new after.",
    items: [
      { region: "norse", name: "Ragnarök", text: "Wolves swallow the sun and moon, the gods fall, and a green world rises from the sea." },
      { region: "indian", name: "The end of a kalpa", text: "The universe dissolves at the close of each great cycle, and a new one begins." },
      { region: "middle-east", name: "Revelation", text: "A last judgement, and a new heaven and a new earth." },
      { region: "aztec", name: "The Fifth Sun", text: "Four earlier suns ended by jaguars, wind, fire and flood; this one is due to end in earthquakes." }
    ]}
];
