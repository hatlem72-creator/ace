/* Issue #8: "Awk!" (Kiss Meets the Phantom of the Park, Magic Mountain, California, May–June 1978). PORTRAIT 9:16 panels, Issue #6/#7 format.
   cap = narration (sourced, paraphrased), say = comic dialogue, quote = exact, attributed words, sfx. joke: true = invented gag, tagged "Joke!".
   Sources: Ace Frehley, No Regrets (2011, via Kiss Timeline); Paul Stanley, Face the Music (2014, via Kiss Timeline); Ace Frehley at Musicians Institute, 2014 (via Blabbermouth);
   Ace Frehley and Peter Criss to Ken Sharp (Louder/Classic Rock, 2023); Ace Frehley (via Ultimate Classic Rock).
   The rocker (one outfit for the whole story): silver aviators, orange face scarf, turquoise quilted space jacket with silver lightning-bolt shoulder pads, hot-pink mesh tank,
   shiny black vinyl flares, black nail polish on bare hands, RED sneaker on his right foot, GREEN on his left.
   BIZZ (invented makeup, no likenesses): bassist = gold face, black dollar sign over one eye · singer = curly hair, red sequins, small pink heart on the cheek · drummer = tiger-stripe cat face.
   The writer, producer, assistant, stuntman, vampire, grips and the old stand-in drummer are invented characters. */
const AF = "Ace Frehley, No Regrets (2011)";
const AFMI = "Ace Frehley, Musicians Institute talk (2014)";
const AFKS = "Ace Frehley, to Ken Sharp (Classic Rock)";
const PS = "Paul Stanley, Face the Music (2014)";
const TILT_DN = {k0: "scale(1.14) translateY(5.5%)", k1: "scale(1.14) translateY(-5.5%)", dur: 12};
const TILT_UP = {k0: "scale(1.14) translateY(-5.5%)", k1: "scale(1.14) translateY(5.5%)", dur: 12};
const STORY = {
  panels: [
    { img: "p01-script", kb: "still", alt: "In a trailer, the masked rocker in a turquoise quilted space jacket, hot-pink mesh tank and black vinyl flares sits with his red and green sneakers on the table, flipping a film script as pages whirl into the air, a green parrot perched on a coffee cup.",
      bits: [ {t: "cap", pos: "tl", text: "Spring 1978. BIZZ are making a movie. The rocker gets the script."},
              {t: "quote", pos: "bl", text: "…I didn’t have a single line of dialogue. Not one!", who: AF},
              {t: "cap", pos: "br", mini: true, joke: true, text: "[Page 47: still nothing. Page 48: parrot.]"} ] },
    { img: "p02-awk", cam: {k0: "scale(1.2)", k1: "scale(1)", o: "50% 40%", dur: 9}, rattle: true, alt: "Worm's-eye extreme close-up: the masked rocker flaps his elbows like wings and squawks down at a nerdy writer in big glasses, who recoils as his pencil snaps.",
      bits: [ {t: "cap", pos: "tl", mini: true, text: "Every time his character speaks, the script just says “Awk!”, like a parrot."},
              {t: "quote", pos: "bl", text: "I’d mimic the squawk of a parrot until the other person gave up and walked away.", who: AF},
              {t: "sfx", x: 30, y: 30, mx: 30, my: 30, rot: -10, size: 1.3, text: "AWK!"},
              {t: "cap", pos: "tr", mini: true, joke: true, text: "[The writers took notes.]"} ] },
    { img: "p03-park", cam: TILT_DN, alt: "Aerial dusk view over a California amusement park: giant looping roller coasters and a sky tower over dry hills, film trucks, lights and a crew in the parking lot, the tiny costumed band walking in.",
      bits: [ {t: "cap", pos: "tl", text: "Magic Mountain, California. Hanna-Barbera, the cartoon people, are shooting it as a TV movie."},
              {t: "quote", pos: "bc", text: "He sold it to us as A Hard Day’s Night meets Star Wars…", who: PS + ", on manager Bill Aucoin"} ] },
    { img: "p04-moped", cam: {k0: "scale(1.18) translateX(4%)", k1: "scale(1.18) translateX(-4%)", dur: 9}, buzz: 40, alt: "Dutch-tilted low shot at night: the masked rocker races a little red moped between the lit-up rides, sparks flying from the footrest, while a security guard drops his flashlight.",
      bits: [ {t: "cap", pos: "tl", mini: true, text: "The park closes at 6. After that, it’s his."},
              {t: "quote", pos: "tr", text: "I bought a moped and used to drive around all those asphalt trails between the rides.", who: AFMI},
              {t: "sfx", x: 70, y: 80, mx: 70, my: 80, rot: 8, size: 1.1, text: "VRRRAP!"} ] },
    { img: "p05-crash", kb: "still", rattle: true, alt: "Bird's-eye view: the masked rocker flies upside down out of a cotton candy cart in an explosion of pink fluff and popcorn, his red and green sneakers in the air, the moped skidding away.",
      bits: [ {t: "sfx", x: 50, y: 22, mx: 50, my: 22, rot: -6, size: 1.4, text: "KA-FLUMPH!"},
              {t: "quote", pos: "bl", text: "I crashed a few times, but luckily, I had that costume on with all the padding, and I didn’t get hurt.", who: AFMI},
              {t: "cap", pos: "br", mini: true, joke: true, text: "[The cotton candy did not survive.]"} ] },
    { img: "p06-makeup", cam: TILT_UP, alt: "Over the rocker's shoulder in a crowded makeup trailer at dawn: in the bulb-ringed mirror, makeup artists cake gold paint on the bassist, the cat-faced drummer cracks a beer and the singer dozes in curlers.",
      bits: [ {t: "cap", pos: "tl", mini: true, text: "Every morning: up early, drive to the park, hours in the makeup chair."},
              {t: "quote", pos: "bl", text: "…they would cake it on, putting on three or more layers, so if you wanted to rest you couldn’t.", who: "Peter Criss, to Ken Sharp (Classic Rock)"},
              {t: "cap", pos: "br", mini: true, joke: true, text: "[Gold paint: by the bucket.]"} ] },
    { img: "p07-wait", kb: "still", alt: "Worm's-eye view in a small trailer: the masked rocker stands arms crossed with steam blasting from his ears while a nervous production assistant with a clipboard peeks in at the door.",
      bits: [ {t: "cap", pos: "tl", mini: true, text: "He’s in full costume by the call time. Then: a knock on the door."},
              {t: "quote", pos: "bl", text: "Excuse me, Mr. Frehley. We’re going to be doing close-ups on Gene Simmons all morning, and we won’t need you until after lunch.", who: "The knock on the door, as Ace remembers it"},
              {t: "cap", pos: "br", mini: true, joke: true, text: "[It happened twice. Twice is a lot.]"} ] },
    { img: "p08-office", cam: {k0: "scale(1.22) rotate(-2deg)", k1: "scale(1) rotate(0deg)", dur: 8}, rattle: true, alt: "Extreme Dutch tilt: the masked rocker bursts through a production office door that flies off its hinges, while a bald producer in a Hawaiian shirt tumbles off his chair amid flying papers and coffee.",
      bits: [ {t: "sfx", x: 24, y: 18, mx: 24, my: 18, rot: -14, size: 1.3, text: "KRAK!"},
              {t: "quote", pos: "bl", text: "If you want me here at 9 o’clock in makeup, you better make sure you got your shooting schedule right…", who: AFMI},
              {t: "cap", pos: "tr", mini: true, joke: true, text: "[Door: also not on the schedule.]"} ] },
    { img: "p09-mercedes", cam: TILT_DN, alt: "Low rear angle: the masked rocker vaults into a silver Mercedes convertible that peels out of the park in a cloud of dust, a director with a megaphone chasing it and a crew guy dropping a film reel.",
      bits: [ {t: "quote", pos: "bl", text: "I lost it — I jumped into my Mercedes and took off.", who: AFMI},
              {t: "sfx", x: 30, y: 62, mx: 30, my: 62, rot: 6, size: 1.2, text: "SKREEEE!"},
              {t: "say", pos: "br", tail: "t", joke: true, text: "Somebody get his… oh, he took the car."} ] },
    { img: "p10-double", kb: "still", rattle: true, alt: "In a cobwebbed haunted-house set, a huge muscular stuntman squeezed into the rocker's turquoise jacket, scarf and wig, wearing two white sneakers, is slammed into a cracking wall by a caped vampire, while a crew member peeks through his fingers.",
      bits: [ {t: "cap", pos: "tl", mini: true, text: "The haunted-house scene still has to be shot. Enter the stunt double."},
              {t: "quote", pos: "tr", text: "…if you freeze frame it, it’s obvious that it’s not me.", who: AFKS},
              {t: "cap", pos: "bl", mini: true, joke: true, text: "[Two white sneakers. Dead giveaway.]"},
              {t: "sfx", x: 72, y: 62, mx: 72, my: 62, rot: 10, size: 1.0, text: "WHAM!"} ] },
    { img: "p11-box", cam: {k0: "scale(1)", k1: "scale(1.16)", o: "50% 30%", dur: 10}, alt: "Wide low angle on a cheesy sci-fi set: the bassist, singer and drummer point dramatically at a glowing chest floating in mid-air, held up by thick, very visible wires pulled by two sweating grips on ladders.",
      bits: [ {t: "cap", pos: "tl", mini: true, text: "Meanwhile, the band uses its “powers” to levitate a box."},
              {t: "quote", pos: "bl", text: "We assumed the wires would be rendered invisible by special effects people. Not so.", who: PS},
              {t: "cap", pos: "br", mini: true, joke: true, text: "[Special effect: Steve and Dave.]"} ] },
    { img: "p12-cat", kb: "still", pulse: true, alt: "Over the singer's shoulder on the park stage at night: he turns in shock to see a grumpy old man in a crooked wig and smeared cat paint blowing a pink bubble at the drums, while the masked rocker plays guitar under fireworks.",
      bits: [ {t: "cap", pos: "tl", mini: true, text: "The big concert scene. The drummer has also taken off."},
              {t: "quote", pos: "br", text: "…I turned around and saw some random old man in cat makeup and a wig playing the drums and chewing gum.", who: PS},
              {t: "sfx", x: 52, y: 14, mx: 52, my: 14, rot: -8, size: 0.9, text: "POP!"} ] },
    { img: "p13-screening", cam: TILT_UP, alt: "View from the screen back into a dark theatre: the audience laughs and spills popcorn, the singer slumps low hiding his face, the bassist fumes, and the masked rocker cackles with a popcorn bucket held high.",
      bits: [ {t: "cap", pos: "tl", mini: true, text: "The premiere screening, Sunset Boulevard."},
              {t: "quote", pos: "tr", text: "People openly laughed. I slunk down in my seat.", who: PS},
              {t: "say", pos: "bl", tail: "t", joke: true, text: "Freeze frame! FREEZE FRAME!"} ] },
    { img: "p14-sunset", cam: {k0: "scale(1.15)", k1: "scale(1)", o: "50% 70%", dur: 10}, alt: "Low wide sunset shot: the masked rocker sits on his dented red moped under a roller coaster silhouette, fist raised, a green parrot on his shoulder.",
      bits: [ {t: "cap", pos: "tl", mini: true, text: "The band hated it. Ace never did."},
              {t: "quote", pos: "bl", text: "I think it’s hysterical, and I think it’s campy and I think it’s a silly rock ’n’ roll movie.", who: AFMI},
              {t: "say", pos: "br", tail: "t", joke: true, text: "AWK!"} ] }
  ]
};
