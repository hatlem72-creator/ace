/* Issue #6: "Wrong Foot Forward!" (New York, January 1973). PORTRAIT 9:16 panels, Issue #5 / Logo format.
   cap = narration (sourced, paraphrased), say = comic dialogue, quote = exact, attributed words, sfx.
   joke: true = invented gag, tagged "Joke!" on the page.
   Sources: Ace Frehley, No Regrets (2011, excerpts via Ultimate Classic Rock and Kiss Timeline); Paul Stanley, Face the Music (2014, via Kiss Timeline);
   Gene Simmons on Billy Corgan's The Magnificent Others (via Guitar World, Guitar.com, Louder); Gene Simmons and Paul Stanley in an '80s TV feature (via UCR);
   Bob Kulick to Metal-Rules.com (via BW&BK).
   The rocker (one outfit for the whole story): silver aviators, faded denim-blue bandana, worn brown suede fringe jacket, yellow SpaceX tee,
   faded flared jeans, one red + one green high-top (the real ones were red and orange). Band mates are invented, distinct-looking guys (no likenesses, no makeup):
   bassist = tall, bearded, black leather jacket, white platform boots · singer = curly hair, red satin shirt, star sunglasses · drummer = moustache, cat-face tee.
   The other auditioning guitarist is an invented short-haired blond guy in a turtleneck. */
const AF = "Ace Frehley, No Regrets (2011)";
const GS = "Gene Simmons, on Billy Corgan’s The Magnificent Others";
const TILT_DN = {k0: "scale(1.14) translateY(5.5%)", k1: "scale(1.14) translateY(-5.5%)", dur: 12};
const TILT_UP = {k0: "scale(1.14) translateY(-5.5%)", k1: "scale(1.14) translateY(5.5%)", dur: 12};
const STORY = {
  panels: [
    { img: "a01-ad", kb: "still", alt: "High angle over a cluttered Bronx bedroom: the masked rocker in a brown suede fringe jacket, yellow SpaceX tee, faded flares and one red and one green sneaker sprawls on an unmade bed with a sunburst guitar, holding up a newspaper and circling a small ad with a marker.",
      bits: [ {t: "cap", pos: "tl", mini: true, text: "New York, winter 1972–73. A free ad in the Village Voice:"},
              {t: "quote", pos: "tc", text: "Lead guitarist wanted with flash and ability. Album out shortly. No time wasters, please.", who: "The band’s ad, placed by Paul Stanley"},
              {t: "quote", pos: "bl", text: "…I have flash, and I sure as hell have ability.", who: AF} ] },
    { img: "a02-phone", cam: TILT_DN, alt: "Dutch-tilted shot in a mustard-wallpapered 1970s kitchen: the masked rocker leans on the fridge talking into a yellow wall phone, the coiled cord tangled around him, gesturing grandly at himself, one green sneaker up on a chair.",
      bits: [ {t: "cap", pos: "tl", text: "He calls the number. Paul Stanley asks him a lot of questions. He says he’s “a little like Keith Richards”."},
              {t: "say", pos: "br", tail: "t", joke: true, text: "Tall, thin, long hair. You can’t miss me."},
              {t: "cap", pos: "bl", mini: true, joke: true, text: "(So was every guitarist in New York.)"} ] },
    { img: "a03-mom", kb: "still", alt: "Low three-quarter view on a slushy Manhattan street: the masked rocker strides away from Mom’s wood-panelled station wagon carrying a black guitar case in one hand and a small black amp in the other, while an invented mom in a headscarf and cat-eye glasses leans out of the driver’s window and waves goodbye.",
      bits: [ {t: "cap", pos: "tl", text: "Audition day. He can’t take his amp on the subway, and he can’t afford a cab. So Mom drives."},
              {t: "say", pos: "bl", tail: "t", joke: true, text: "Good luck, son!"} ] },
    { img: "a04-sneakers", cam: {k0: "scale(1.2)", k1: "scale(1)", o: "50% 60%", dur: 9}, alt: "Extreme close-up at ground level: two feet step out of a car onto a wet New York sidewalk, one in a solid red high-top sneaker and one in a solid green one, frayed flared jeans above, the colours reflected in a puddle.",
      bits: [ {t: "cap", pos: "tl", text: "In the rush out of the house, he grabbed two different sneakers."},
              {t: "cap", pos: "tl", mini: true, joke: true, text: "(The real ones were red and orange. Ours are red and green. Please don’t write in.)"},
              {t: "quote", pos: "bc", text: "I wasn’t worried, though. I thought I looked kind of cool.", who: AF} ] },
    { img: "a05-beer", kb: "still", alt: "Low angle in a dingy lobby at the foot of a steep staircase: the masked rocker throws his head back and chugs a tall can of beer under the edge of his bandana, his amp and guitar case at his feet, sweat drops flying.",
      bits: [ {t: "cap", pos: "tl", text: "10 East 23rd Street, above the Live Bait bar. The jitters hit, so he downs a 16-ounce beer in the lobby."},
              {t: "sfx", x: 72, y: 30, mx: 72, my: 30, rot: 10, size: 1.2, text: "GLUG!"},
              {t: "say", pos: "br", tail: "t", joke: true, text: "Liquid courage. Now… stairs."} ] },
    { img: "a06-loft", cam: TILT_UP, alt: "Wide high-angle view of a windowless rehearsal loft lined with egg cartons: a bearded bassist in leather, a curly-haired singer in a red satin shirt, a drummer in a cat-face tee and a short-haired blond guitarist in a turtleneck play, cockroaches scuttle, and the masked rocker peeks in at the door.",
      bits: [ {t: "cap", pos: "tl", mini: true, text: "Upstairs, the band is auditioning another guitarist, a very good one named Bob Kulick."},
              {t: "quote", pos: "bc", text: "We were in a rat-infested loft… with egg crates that we stuck on the wall that still had some cracked eggs.", who: GS} ] },
    { img: "a07-plugin", kb: "still", buzz: 40, alt: "Low over-the-shoulder angle from behind an amp: the masked rocker casually jams his guitar cable into the amp, which blasts out a burst of sound, while the band and the blond guitarist behind him spin round mid-conversation.",
      bits: [ {t: "sfx", x: 50, y: 50, mx: 50, my: 50, rot: -8, size: 1.05, text: "SKRAWWNG!"},
              {t: "cap", pos: "tl", mini: true, text: "The new guy walks in, plugs in and starts playing. While the band is still talking to Bob."},
              {t: "quote", pos: "bc", text: "He walked right past us, didn’t say a word or anything.", who: "Gene Simmons, in an ’80s TV feature"} ] },
    { img: "a08-knockout", kb: "still", rattle: true, mmid: true, alt: "Extreme low angle in the egg-carton loft: a gigantic, very tall bearded bassist in a black leather jacket with a gold chain and a dollar-sign pendant towers menacingly, glaring and jabbing a finger down, while the much smaller masked rocker leans back away from him, one hand raised, intimidated.",
      bits: [ {t: "quote", pos: "tl", text: "Buddy, you better sit down before I knock you out. What are you doing? We’re talking.", who: GS},
              {t: "quote", pos: "br", text: "Ah, okay.", who: "Ace, as Gene remembers it"} ] },
    { img: "a09-form", kb: "still", alt: "On a stained mattress among crushed beer cans, the masked rocker leans back on one elbow and pushes away a clipboard with a job application that the curly-haired singer holds out with a raised eyebrow.",
      bits: [ {t: "cap", pos: "tl", mini: true, text: "Someone hands him a job application. He won’t fill it in."},
              {t: "quote", pos: "tc", text: "If they wanted to know more about me, they could ask.", who: AF},
              {t: "cap", pos: "br", mini: true, joke: true, text: "[Shoe size: both.]"} ] },
    { img: "a10-stare", cam: {k0: "scale(1)", k1: "scale(1.18)", o: "50% 78%", dur: 10}, alt: "High angle: the masked rocker stands holding his guitar while the bassist, the singer and the drummer bend over and squint at his feet, the drummer pointing at his one red and one green sneaker.",
      bits: [ {t: "quote", pos: "tl", text: "Boy, he’s a weird guy. He’s got one orange sneaker, one red sneaker. Just pigeon-toed and all.", who: GS},
              {t: "say", pos: "br", tail: "t", joke: true, text: "Is that… a look?"} ] },
    { img: "a11-deuce", cam: {k0: "scale(1.25)", k1: "scale(1)", o: "50% 30%", dur: 9}, pulse: true, alt: "Explosive low angle: the masked rocker rips into a solo on a sunburst guitar, head thrown back and hair flying, the amp exploding with light behind him while the bassist and drummer play along, grinning.",
      bits: [ {t: "cap", pos: "tl", text: "His turn. The band plays him an original song, “Deuce”. He throws every cool lick he can think of into the solo."},
              {t: "sfx", x: 52, y: 58, mx: 52, my: 58, rot: 7, size: 1.0, text: "WHEEE-OWWW!"},
              {t: "quote", pos: "bl", text: "And then he dug in.", who: GS} ] },
    { img: "a12-wow", kb: "still", alt: "Extreme close-up: the bearded bassist and the curly-haired singer turn to each other with jaws dropped and eyes wide, a cigarette falling from the bassist's lips and star sunglasses slipping, while the masked rocker plays on below them.",
      bits: [ {t: "quote", pos: "tc", text: "Paul and I looked at each other, ‘Wow!’", who: GS},
              {t: "quote", pos: "bc", text: "I was absolutely stunned. Ace had swagger, that’s for sure.", who: "Paul Stanley, Face the Music (2014)"} ] },
    { img: "a13-job", cam: TILT_DN, alt: "Warm medium-wide shot in the loft: the drummer hands the masked rocker a beer, the singer laughs, the bassist grins with his arms crossed and two young women on the mattress give a thumbs up, everyone glancing at his mismatched sneakers.",
      bits: [ {t: "cap", pos: "tl", text: "Mid-January. After watching him play a club gig, the band calls him back to the loft. They talk, they jam, and they offer him the job."},
              {t: "quote", pos: "tc", text: "We all knew very quickly that this was it.", who: "Paul Stanley, Face the Music (2014)"},
              {t: "say", pos: "bl", tail: "t", joke: true, text: "Welcome aboard! Rule one: matching sneakers."},
              {t: "say", pos: "br", tail: "t", joke: true, text: "Yeah… no."} ] }
  ]
};
