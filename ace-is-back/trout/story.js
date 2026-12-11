/* Issue #7: "The Trout Player!" (NBC's Tomorrow show, New York, taped 30 Oct 1979, aired Halloween night). PORTRAIT 9:16 panels, Issue #6 format.
   cap = narration (sourced, paraphrased), say = comic dialogue, quote = exact, attributed words, sfx.
   joke: true = invented gag, tagged "Joke!" on the page.
   Sources: Ace Frehley, No Regrets (2011, via Ultimate Classic Rock, Louder and Kiss Timeline); Peter Criss, Makeup to Breakup (2012, via Kiss Timeline and UCR);
   Gene Simmons in KISS: Behind the Mask (via Kiss Timeline); Paul Stanley, 2012 (via UCR, Louder).
   The rocker (one outfit for the whole story): silver aviators, lilac face scarf, silver lamé bomber jacket with a big pointed collar, black tee with an orange ringed planet,
   studded black wristbands, purple velvet flares, black nail polish on bare hands, one red + one green high-top.
   BIZZ (invented makeup, no likenesses): bassist = very tall, gold face paint with a black dollar sign over one eye, black-and-gold armour, gold boots ·
   singer = big curly hair, red sequined jumpsuit, pink moon on the cheek · drummer = orange tiger-stripe tabby cat face paint, cat-ear headband, leopard satin.
   The host is an invented silver-haired talk-show host in a brown three-piece suit, not a likeness of Tom Snyder. */
const AF = "Ace Frehley, No Regrets (2011)";
const PC = "Peter Criss, Makeup to Breakup (2012)";
const TS_AF = "Tom Snyder, as Ace remembers it";
const TS_PC = "Tom Snyder, as Peter Criss remembers it";
const ACE_PC = "Ace, as Peter Criss remembers it";
const TILT_DN = {k0: "scale(1.14) translateY(5.5%)", k1: "scale(1.14) translateY(-5.5%)", dur: 12};
const TILT_UP = {k0: "scale(1.14) translateY(-5.5%)", k1: "scale(1.14) translateY(5.5%)", dur: 12};
const STORY = {
  panels: [
    { img: "t01-limo", kb: "still", alt: "Night, inside a black limousine with the Manhattan skyline streaking past: the masked rocker in a silver lamé bomber, black planet tee, purple velvet flares and one red and one green sneaker sprawls alone on the back seat, reaching for a vodka bottle in the door pocket.",
      bits: [ {t: "cap", pos: "tl", text: "October 1979. The band is booked on NBC’s <i>Tomorrow</i> show. Thirty minutes of talk, no songs."},
              {t: "quote", pos: "tc", text: "I was nervous as hell about going on network TV – live! – in front of millions of people.", who: AF},
              {t: "cap", pos: "bl", mini: true, text: "So he starts on the Stoli in the back of the limo."},
              {t: "quote", pos: "br", text: "…I wasn’t really a vodka drinker.", who: AF} ] },
    { img: "t02-dressing", cam: TILT_DN, alt: "High angle into a cramped dressing room: the curly-haired singer blasts his hair with hairspray at a bulb-ringed mirror, the gold-faced bassist pulls a monster face at his reflection, and the masked rocker pours champagne into a water glass held out by the cat-faced drummer.",
      bits: [ {t: "cap", pos: "tl", mini: true, text: "In the dressing room: water glasses full of champagne."},
              {t: "quote", pos: "tc", text: "Hey, Cat, you want a little champagnio?", who: ACE_PC},
              {t: "cap", pos: "bl", mini: true, text: "Across the room, at least five cans of hairspray, says Peter, and a bassist making monster noises at the mirror."},
              {t: "quote", pos: "br", text: "Gene’s going away.", who: "Ace and Peter’s nickname for the makeover, per " + PC} ] },
    { img: "t03-set", cam: TILT_UP, alt: "Wide crane shot over the studio cameras onto a late-night talk show set with a night skyline backdrop: the host smokes on one side, the bassist and singer sit upright on the left, the masked rocker and the drummer slouch and giggle on the right.",
      bits: [ {t: "cap", pos: "tl", text: "NBC, Rockefeller Center, New York. No studio audience. Just a host, a teddy bear and four guys in costume."},
              {t: "cap", pos: "bc", mini: true, text: "The band sits in two camps: the serious two on one side, the fun two on the other."} ] },
    { img: "t04-bass", kb: "still", alt: "Low-angle close-up of the silver-haired host frowning at a card, cigarette smoke curling, with a thought cloud above him of a largemouth bass fish wearing a bass guitar.",
      bits: [ {t: "cap", pos: "tl", text: "The host introduces Gene as the bass player. Pronounced like the fish."},
              {t: "quote", pos: "bc", text: "As in, small-mouthed, large-mouthed, striped or Chilean sea…", who: AF} ] },
    { img: "t05-trout", cam: {k0: "scale(1.2)", k1: "scale(1)", o: "50% 35%", dur: 9}, rattle: true, alt: "Dutch-tilted extreme close-up: the masked rocker lunges toward us laughing hysterically, pointing at himself, while a cartoon trout leaps behind him and the cat-faced drummer cracks up.",
      bits: [ {t: "cap", pos: "tl", mini: true, text: "Eighteen seconds in, it’s Ace’s turn."},
              {t: "quote", pos: "tc", text: "I’m not the lead guitarist, I’m the trout player!", who: AF},
              {t: "sfx", x: 70, y: 78, mx: 70, my: 78, rot: -9, size: 1.1, text: "HAW HAW HAW!"} ] },
    { img: "t06-glare", kb: "still", alt: "Extreme close-up: the gold-faced bassist narrows his eyes in a death stare, a sweat drop on his brow and a tiny flame at his lips, while the singer beside him holds a strained grin.",
      bits: [ {t: "cap", pos: "tl", text: "Gene and Paul usually do the talking. Paul laughs through gritted teeth. Gene sends death stares."},
              {t: "cap", pos: "br", mini: true, joke: true, text: "[If looks could breathe fire…]"} ] },
    { img: "t07-plumber", kb: "still", alt: "Over the host's shoulder: he gestures with his cigarette at the masked rocker's silver costume, and the rocker spreads his arms in a deadpan shrug, a pipe wrench and a plunger floating in a thought bubble beside him.",
      bits: [ {t: "quote", pos: "tl", text: "You’re supposed to be some sort of spaceman, right?", who: TS_AF},
              {t: "quote", pos: "br", text: "No, actually I’m a plumber!", who: AF} ] },
    { img: "t08-crew", kb: "still", alt: "Reverse angle from behind the masked rocker's chair: a camera operator, a boom operator, the floor manager and a makeup woman are all doubled over laughing in the dark studio, each in their own way.",
      bits: [ {t: "quote", pos: "tl", text: "Oh, well I’ve got a piece of pipe backstage I’d like to have you work on.", who: TS_AF},
              {t: "quote", pos: "tr", text: "Tell me about it!", who: AF},
              {t: "cap", pos: "bc", mini: true, text: "No live audience, but just about everyone there, the crew included, doubles over."} ] },
    { img: "t09-bear", kb: "still", alt: "Top-down close-up on the coffee table: the masked rocker's bare hands with black nail polish slide his studded wristbands onto the host's little teddy bear, now wearing a foil space helmet.",
      bits: [ {t: "cap", pos: "tl", mini: true, text: "Ace grabs the host’s teddy bear and starts customising it with his wristbands."},
              {t: "quote", pos: "tc", text: "What are you doing to that teddy bear?", who: TS_PC},
              {t: "quote", pos: "bl", text: "It’s a space bear now!", who: ACE_PC},
              {t: "cap", pos: "br", mini: true, joke: true, text: "[Helmet: one cigarette pack.]"} ] },
    { img: "t10-guns", cam: {k0: "scale(1)", k1: "scale(1.16)", o: "50% 40%", dur: 10}, alt: "Low-angle two-shot: the cat-faced drummer leans forward making a finger gun while the gold-faced bassist leans in from the side, eyes wide, to cut him off; the masked rocker grins behind them.",
      bits: [ {t: "cap", pos: "tl", mini: true, text: "Asked about hobbies, Peter says he collects guns."},
              {t: "quote", pos: "tc", text: "Toy guns.", who: "Gene, as Peter Criss remembers it"},
              {t: "quote", pos: "bl", text: "No, I collect guns. I shoot them at a range, I’d never shoot an animal.", who: PC},
              {t: "cap", pos: "br", mini: true, text: "Peter mentions gangsters. Gene again: “In the movies.”"} ] },
    { img: "t11-mother", cam: TILT_DN, alt: "Dutch-tilted shot from behind the host: the gold-faced bassist fumes with steam from his ears, the drummer points at him laughing, the masked rocker wears a napkin like a nun's veil and the singer rubs his forehead.",
      bits: [ {t: "quote", pos: "tl", text: "So you’re the guy who keeps it all straight?", who: TS_PC},
              {t: "quote", pos: "tr", text: "He’s the mother.", who: PC},
              {t: "quote", pos: "bl", text: "He’s the mother superior.", who: ACE_PC},
              {t: "cap", pos: "br", mini: true, joke: true, text: "[Napkin veil: our idea.]"} ] },
    { img: "t12-what", kb: "still", alt: "Close profile two-shot: the masked rocker turns to the gold-faced bassist with bare palms raised in an innocent shrug, while the bassist crosses his arms; the space bear sits between them.",
      bits: [ {t: "quote", pos: "tl", text: "What?", who: AF},
              {t: "quote", pos: "bc", text: "…like a child who’s misbehaving at a family function and wants his dad to loosen up and join in the fun.", who: AF} ] },
    { img: "t13-4am", cam: {k0: "scale(1.18)", k1: "scale(1)", o: "60% 30%", dur: 9}, alt: "Extreme close-up: the grinning host leans in with his cigarette while the masked rocker leans back, raising one bare hand with black nail polish like a stop sign.",
      bits: [ {t: "quote", pos: "tl", text: "Tell me what you were doing at four this morning.", who: TS_PC},
              {t: "quote", pos: "br", text: "No. I don’t want to be arrested.", who: ACE_PC} ] },
    { img: "t14-couch", cam: TILT_UP, alt: "High angle into the dressing room after the show: the masked rocker is passed out on the couch hugging the space bear, his red and green sneakers over the armrest, while the host shakes the laughing drummer's hand, the singer pulls off a boot and the bassist counts cash in the corner.",
      bits: [ {t: "cap", pos: "tl", mini: true, text: "Afterwards, the host comes to the dressing room. In Peter’s version, Ace is out cold on the couch."},
              {t: "quote", pos: "tc", text: "Great show, guys. Everybody on the staff is still laughing.", who: TS_PC},
              {t: "quote", pos: "bl", text: "And tell Ace when he wakes up that I love him. He was great.", who: TS_PC},
              {t: "sfx", x: 30, y: 72, mx: 30, my: 72, rot: -6, size: 0.8, text: "ZZZ…"} ] }
  ]
};
