// ─────────────────────────────────────────────────────────────────────────────
// SUPER BOWL BINGO — everything you'll want to dial in lives in this file.
//
// How a card gets built: every card has 24 squares + a FREE center.
//   CARD_MIX says how many squares come from each pool.
//   Words in {curly braces} get swapped for that team's names (see TEAMS).
//   A square whose {word} has no value yet (e.g. {anthem} before it's announced,
//   or {opp} before the matchup is set) is simply left off the cards.
//   Squares that share a "group" never land on the same card
//   (so nobody gets "Gatorade is orange" AND "Gatorade is blue").
//   "hint" is the plain-English explanation people see in Explain mode.
// ─────────────────────────────────────────────────────────────────────────────

export const EVENT = {
  name: 'Super Bowl LXI',
  kickoff: '2027-02-14T18:30:00-05:00', // confirm the exact kickoff time closer to the game
  stadium: 'SoFi Stadium',
  network: 'ESPN/ABC',
  halftime: 'Jay-Z',        // announced Oct 26, 2026
  anthem: null,             // fill in when announced, e.g. 'Chris Stapleton'
  // Set this to the two teams once they're decided, e.g. ['SF', 'BUF'].
  // Until then, the game shows all of the contenders in TEAMS (preview mode).
  matchup: null,
  // Bump this when you change squares after people already have cards.
  // Anyone holding an older card gets a "new squares are out" note and can redraw.
  edition: 1,
};

// How many squares of each kind go on a card (must add up to 24).
export const CARD_MIX = { team: 11, player: 6, scene: 3, halftime: 2, ads: 2 };

// Contenders as of Nov 29, 2026 (ESPN standings + Super Bowl odds).
// Names came from ESPN's 2026 depth charts — re-check injuries the week of the game.
// oppNick/oppQb/oppK get filled in automatically from the other team once matchup is set.
export const TEAMS = {
  SF:  { city: 'San Francisco', nick: '49ers',    color: '#AA0000', alt: '#B3995D', qb: 'Brock Purdy',      rb: 'Christian McCaffrey', wr: 'Mike Evans',        te: 'George Kittle',    coach: 'Kyle Shanahan', k: 'Eddy Pineiro',     edge: 'Nick Bosa' },
  BUF: { city: 'Buffalo',       nick: 'Bills',    color: '#00338D', alt: '#C60C30', qb: 'Josh Allen',       rb: 'James Cook',          wr: 'DJ Moore',          te: 'Dalton Kincaid',   coach: 'Joe Brady',     k: 'Tyler Bass',       edge: 'Greg Rousseau' },
  CHI: { city: 'Chicago',       nick: 'Bears',    color: '#0B162A', alt: '#C83803', qb: 'Caleb Williams',   rb: "D'Andre Swift",       wr: 'Luther Burden III', te: 'Colston Loveland', coach: 'Ben Johnson',   k: 'Cairo Santos',     edge: 'Montez Sweat' },
  KC:  { city: 'Kansas City',   nick: 'Chiefs',   color: '#E31837', alt: '#FFB81C', qb: 'Patrick Mahomes',  rb: 'Kenneth Walker III',  wr: 'Rashee Rice',       te: 'Travis Kelce',     coach: 'Andy Reid',     k: 'Justin Tucker',    edge: 'George Karlaftis',
         extras: [
           { text: 'Taylor Swift is shown on the broadcast', pool: 'scene' },
           { text: 'Travis Kelce yells at Andy Reid', pool: 'scene' },
         ] },
  JAX: { city: 'Jacksonville',  nick: 'Jaguars',  color: '#006778', alt: '#D7A22A', qb: 'Trevor Lawrence',  rb: 'Bhayshul Tuten',      wr: 'Jakobi Meyers',     te: 'Brenton Strange',  coach: 'Liam Coen',     k: 'Cam Little',       edge: 'Travon Walker' },
  CIN: { city: 'Cincinnati',    nick: 'Bengals',  color: '#FB4F14', alt: '#000000', qb: 'Joe Burrow',       rb: 'Chase Brown',         wr: "Ja'Marr Chase",     te: 'Mike Gesicki',     coach: 'Zac Taylor',    k: 'Evan McPherson',   edge: 'Boye Mafe',
         extras: [
           { text: 'Camera shows Joe Burrow\'s outfit from the walk-in', pool: 'scene' },
         ] },
  LAR: { city: 'Los Angeles',   nick: 'Rams',     color: '#003594', alt: '#FFA300', qb: 'Matthew Stafford', rb: 'Blake Corum',         wr: 'Puka Nacua',        te: 'Tyler Higbee',     coach: 'Sean McVay',    k: 'Brandon McManus',  edge: 'Myles Garrett',
         extras: [
           { text: 'Announcers mention the Rams playing in their home stadium', pool: 'scene' },
         ] },
  SEA: { city: 'Seattle',       nick: 'Seahawks', color: '#002244', alt: '#69BE28', qb: 'Sam Darnold',      rb: 'Zach Charbonnet',     wr: 'Jaxon Smith-Njigba', te: 'AJ Barner',       coach: 'Mike Macdonald', k: 'Jason Myers',     edge: 'DeMarcus Lawrence' },
};

// ── THE SQUARES ──────────────────────────────────────────────────────────────
// pool: team   = things your team does on the field
//       player = your team's named players and coach (plus a couple about the other team)
//       scene  = sideline, crowd, broadcast, Gatorade, coin toss
//       halftime = anthem + halftime show
//       ads    = commercials (dial these in as brands announce their spots)
export const SQUARES = [
  // ── TEAM ──
  { pool: 'team', text: '{team} convert a 3rd down', hint: 'They get a first down on their 3rd try instead of punting.' },
  { pool: 'team', text: '{team} make a tackle for a loss', hint: 'The ball carrier gets tackled behind where the play started.' },
  { pool: 'team', text: '{team} sack the QB', hint: 'They tackle the other quarterback before he can throw.' },
  { pool: 'team', text: '{team} kick an extra point', hint: 'The short kick after a touchdown, worth 1 point.' },
  { pool: 'team', text: '{team} kickoff goes for a touchback', hint: 'Their kickoff goes into the end zone and nobody runs it back.' },
  { pool: 'team', text: '{team} call a timeout', hint: 'The clock stops because the coach asked for a break.' },
  { pool: 'team', text: '{team} punt it inside the 10', hint: 'Their punt pins the other team close to their own end zone.' },
  { pool: 'team', text: '{team} have a 15+ yd run', group: 'bigrun', hint: 'One running play that gains 15 or more yards.' },
  { pool: 'team', text: '{team} have a 25+ yd run', group: 'bigrun', hint: 'One running play that gains 25 or more yards.' },
  { pool: 'team', text: '{team} have a 25+ yd pass play', group: 'bigpass', hint: 'One completed pass that gains 25 or more yards.' },
  { pool: 'team', text: '{team} have a 40+ yd pass play', group: 'bigpass', hint: 'One completed pass that gains 40 or more yards.' },
  { pool: 'team', text: '{team} score a rushing TD', hint: 'A touchdown where someone runs it in (not a catch).' },
  { pool: 'team', text: '{team} score a passing TD', hint: 'A touchdown on a catch.' },
  { pool: 'team', text: '{team} make a field goal', hint: 'A kick through the uprights during a play, worth 3 points.' },
  { pool: 'team', text: '{team} knock down a pass', hint: 'A defender bats or tips away a throw.' },
  { pool: 'team', text: '{team} recover a fumble', hint: 'Somebody drops the ball and the {team} come up with it.' },
  { pool: 'team', text: '{team} intercept a pass', hint: 'A {team} defender catches the other quarterback\'s throw.' },
  { pool: 'team', text: '{team} score on their opening drive', hint: 'They score (TD or field goal) the very first time they have the ball.' },
  { pool: 'team', text: '{team} lead at halftime', group: 'halfscore' },
  { pool: 'team', text: '{team} go up by 2 touchdowns', group: 'halfscore', hint: 'They lead by 14 or more points at any moment.' },
  { pool: 'team', text: '{team} force a 3-and-out', hint: 'Their defense stops the other team in 3 plays, so they have to punt.' },
  { pool: 'team', text: '{team} make a goal-line stand', hint: 'Their defense stops the other team right at the goal line.' },
  { pool: 'team', text: '{team} go for it on 4th down', hint: 'Instead of punting or kicking, they try one more play.' },
  { pool: 'team', text: '{team} score a 2-point conversion', hint: 'After a TD, they run or pass it in again instead of kicking.' },
  { pool: 'team', text: '{team} throw the red challenge flag', group: 'challenge', hint: 'The coach throws a red flag to ask for a replay review.' },
  { pool: 'team', text: '{team} win a replay challenge', group: 'challenge', hint: 'The ref reviews the replay and changes the call their way.' },
  { pool: 'team', text: 'Pass interference called on the {team}', hint: 'A {team} defender gets flagged for grabbing a receiver.' },
  { pool: 'team', text: '{team} run a trick play', hint: 'A reverse, flea-flicker, or someone besides the QB throws a pass.' },
  { pool: 'team', text: '{team} catch it at the sideline, both feet in', hint: 'A tiptoe catch right at the edge of the field.' },
  { pool: 'team', text: '{team} make a diving catch' },
  { pool: 'team', text: '{team} make a one-handed catch' },
  { pool: 'team', text: '{team} return a kick or punt for a TD', hint: 'They catch a kick and run it all the way back for a touchdown. Rare!' },
  { pool: 'team', text: '{team} return an interception for a TD', hint: 'A "pick-six": they catch the other QB\'s pass and run it in.' },
  { pool: 'team', text: '{team} get a safety', hint: 'They tackle the other team in their own end zone, worth 2 points. Rare!' },
  { pool: 'team', text: '{team} block a punt or kick' },
  { pool: 'team', text: '{team} recover an onside kick', hint: 'A short, sneaky kickoff they get back themselves.' },
  { pool: 'team', text: 'Creative TD celebration by the {team}' },
  { pool: 'team', text: '{team} complete 4 passes in a row' },
  { pool: 'team', text: '{team} get a first down on a penalty', hint: 'The ref\'s flag gives them a fresh set of downs.' },
  { pool: 'team', text: '{team} score 30+ points' },
  { pool: 'team', text: '{team} win the Super Bowl', hint: 'The big one.' },

  // ── PLAYER (named) ──
  { pool: 'player', text: '{qb} throws a TD pass' },
  { pool: 'player', text: '{qb} runs for a first down', hint: 'The quarterback keeps it himself and gets a first down.' },
  { pool: 'player', text: '{qb} throws for 250+ yds', hint: 'Add up all his completed passes for the game.' },
  { pool: 'player', text: '{qb} runs out of bounds', hint: 'The quarterback scrambles and steps out instead of getting tackled.' },
  { pool: 'player', text: '{qb} throws it away out of bounds', hint: 'Nobody is open, so he throws it into the stands on purpose.' },
  { pool: 'player', text: '{qb} rushes for a TD' },
  { pool: 'player', text: '{qb} spikes the ball', hint: 'He throws it straight into the ground to stop the clock.' },
  { pool: 'player', text: '{rb} runs for 75+ yds', group: 'rbyds' },
  { pool: 'player', text: '{rb} runs for 100+ yds', group: 'rbyds' },
  { pool: 'player', text: '{rb} breaks 2 tackles on one play' },
  { pool: 'player', text: '{rb} scores a TD' },
  { pool: 'player', text: '{rb} catches a pass for 10+ yds' },
  { pool: 'player', text: '{wr} catches a TD' },
  { pool: 'player', text: '{wr} has 100+ receiving yds' },
  { pool: 'player', text: '{wr} makes a catch over a defender' },
  { pool: 'player', text: '{te} catches a TD', hint: 'The tight end is the big guy who blocks and catches.' },
  { pool: 'player', text: '{te} catches a pass and breaks a tackle' },
  { pool: 'player', text: '{k} makes a 40+ yd field goal', group: 'kicker' },
  { pool: 'player', text: '{k} misses a kick', group: 'kicker' },
  { pool: 'player', text: '{edge} gets a sack' },
  { pool: 'player', text: '2 close-ups of {coach}', hint: 'Count every time the camera zooms in on the head coach.' },
  { pool: 'player', text: '{coach} argues with a ref on camera' },
  { pool: 'player', text: '{qb} is in a commercial' },
  { pool: 'player', text: 'Stats graphic for {qb} on screen' },
  { pool: 'player', text: '{oppQb} throws an interception', hint: 'The other team\'s quarterback throws it to your team.' },
  { pool: 'player', text: '{oppK} misses a kick' },

  // ── SCENE (broadcast, crowd, sideline) ──
  { pool: 'scene', text: 'The Gatorade bath is orange', group: 'gatorade', hint: 'The winning coach gets a cooler dumped on him at the end. What color?' },
  { pool: 'scene', text: 'The Gatorade bath is yellow or green', group: 'gatorade', hint: 'The winning coach gets a cooler dumped on him at the end. What color?' },
  { pool: 'scene', text: 'The Gatorade bath is blue', group: 'gatorade', hint: 'The winning coach gets a cooler dumped on him at the end. What color?' },
  { pool: 'scene', text: 'The Gatorade bath is purple', group: 'gatorade', hint: 'The winning coach gets a cooler dumped on him at the end. What color?' },
  { pool: 'scene', text: 'The Gatorade bath is clear or red', group: 'gatorade', hint: 'The winning coach gets a cooler dumped on him at the end. What color?' },
  { pool: 'scene', text: '{team} win the coin toss', group: 'coin' },
  { pool: 'scene', text: 'The coin toss is heads', group: 'coin' },
  { pool: 'scene', text: 'You see a player or coach say a curse word' },
  { pool: 'scene', text: 'Aerial shot of {stadium}' },
  { pool: 'scene', text: 'Close-up of Roger Goodell', hint: 'The NFL commissioner. Gray hair, suit, usually in a suite.' },
  { pool: 'scene', text: 'Fan wearing a jersey of a team that\'s not playing' },
  { pool: 'scene', text: 'A celebrity is shown in a suite' },
  { pool: 'scene', text: 'The ref\'s mic has technical difficulties' },
  { pool: 'scene', text: 'Someone on the sideline gets run over' },
  { pool: 'scene', text: 'There\'s a shoving match' },
  { pool: 'scene', text: 'A player\'s family is shown in the stands' },
  { pool: 'scene', text: 'Replay review takes forever (2+ min)' },
  { pool: 'scene', text: 'A player loses his helmet during a play' },
  { pool: 'scene', text: 'Fans do the wave' },
  { pool: 'scene', text: 'Announcers mention it\'s Valentine\'s Day' },

  // ── HALFTIME + ANTHEM, then ADS ──
  { pool: 'halftime', text: '{anthem} sings the anthem in under 2 min', group: 'anthemtime' },
  { pool: 'halftime', text: '{anthem} sings the anthem in over 2 min', group: 'anthemtime' },
  { pool: 'halftime', text: 'A player cries during the anthem' },
  { pool: 'halftime', text: 'Military flyover during the anthem' },
  { pool: 'halftime', text: '{halftime} performs "Empire State of Mind"' },
  { pool: 'halftime', text: '{halftime} brings out a surprise guest' },
  { pool: 'halftime', text: 'Beyoncé shows up at halftime' },
  { pool: 'halftime', text: 'Alicia Keys shows up at halftime' },
  { pool: 'halftime', text: '{halftime} performs a song you don\'t know', group: 'knowsong' },
  { pool: 'halftime', text: '{halftime} performs a song you know every word to', group: 'knowsong' },
  { pool: 'halftime', text: 'Fire or fireworks in the halftime show' },
  { pool: 'ads', text: 'Budweiser Clydesdales commercial' },
  { pool: 'ads', text: 'Doritos commercial that makes you laugh' },
  { pool: 'ads', text: 'M&M\'s commercial' },
  { pool: 'ads', text: 'A commercial with a dog' },
  { pool: 'ads', text: 'A commercial that makes you sad' },
  { pool: 'ads', text: 'A movie trailer' },
  { pool: 'ads', text: 'An AI company commercial' },
  { pool: 'ads', text: 'An NFL player in a commercial (not playing today)' },
  { pool: 'ads', text: 'A commercial for a {network} show' },
  { pool: 'ads', text: 'First commercial after halftime is a beer ad' },
  { pool: 'ads', text: 'A celebrity-and-a-car commercial' },
];
