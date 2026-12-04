// Season settings. Update these when a new season or competition starts.
// To find the values: open the club's BasketballConnect fixture page, open the
// browser's developer tools (Network tab), and look for the
// "round/matches?competitionId=" request.
window.LIONS_CONFIG = {
  seasonLabel: '2026/27 Season',
  // Welcome card for first-time visitors (top of Game day). Both lines are optional.
  welcome: { title: 'Welcome to Lions Den', intro: 'Every Central Districts Lions game, score and venue in one place.' },
  apiBase: 'https://api-basketball.squadi.com',
  // Each competition: the numeric id used by the matches endpoint, a short label,
  // and every Lions team in it. Team names must contain clubMatch.
  competitions: [
    {
      id: 2890, label: 'Juniors',
      sourceUrl: 'https://registration.basketballconnect.com/livescoreSeasonFixture?organisationKey=647be66c-51a1-440c-a213-05532c020016&yearId=9&competitionUniqueKey=8cf25d3b-1b2d-41c0-a4c7-c87389aeafda&divisionId=All',
      teamIds: [
        156633, 156634, 156635, 156636, 156637, 156638, 156639, 156640, 156641, 156642,
        156643, 156644, 156645, 156646, 156647, 156648, 156649, 156650, 156651, 156652,
        156653, 156654, 156655, 156656, 156657, 156658, 156659, 156660, 156661, 156662,
        156663, 156664, 156665, 156666, 156667, 156668, 156669, 156670, 156671, 156672,
        156673
      ]
    },
    {
      id: 2892, label: 'YDL', gameMins: 80, // U21 men, U23 women
      sourceUrl: 'https://registration.basketballconnect.com/livescoreSeasonFixture?organisationKey=647be66c-51a1-440c-a213-05532c020016&yearId=9&competitionUniqueKey=308f128f-4983-49de-b670-13fd3bd60f66&divisionId=All',
      teamIds: [156952, 156953, 156954, 156955, 156956, 156957, 156974]
    },
    {
      id: 2891, label: 'SDL', gameMins: 80, // senior men and women, plus reserves
      sourceUrl: 'https://registration.basketballconnect.com/livescoreSeasonFixture?organisationKey=647be66c-51a1-440c-a213-05532c020016&yearId=9&competitionUniqueKey=964e1208-fbb0-424f-9445-8fe1d504f2a6&divisionId=All',
      teamIds: [156881, 156882, 156883, 156884, 156885]
    }
  ],
  clubMatch: 'Central Districts Lions',
  // Tournaments and carnivals, one entry each. The season above is always listed too, and a
  // switcher in the header picks which one the site shows. It opens on: a live event, else a
  // tournament on today, else the season (a tournament starting within a week gets a card on Game day).
  // To add one: open its BasketballConnect fixture page and copy the link into sourceUrl. `id` is the
  // number in the "round/matches?competitionId=" request (or ask Claude). `start` and `end` are the
  // first and last day (Adelaide time). Team names at carnivals are typed in by each club, so they
  // vary ("CDBC 12.1B", "CD Lions U12B Div 4"): list our teams by id in teamIds, and give each a short
  // name in teamNames (age and boys/girls come from the division).
  events: [
    {
      slug: 'woodville-xmas-2026', name: 'Woodville St Clair Christmas Carnival', short: 'Christmas Carnival',
      start: '2026-12-10', end: '2026-12-13', gameMins: 45, // two 18-minute halves
      lights: 'snow', // Christmas lights + snow in the header while this event is selected
      id: 3041,
      sourceUrl: 'https://registration.basketballconnect.com/livescoreSeasonFixture?organisationKey=aa2ceaef-6586-4b24-b518-53e7ea4c9fba&yearId=9&competitionUniqueKey=1edec02b-b204-4442-9b58-564f13c92098&divisionId=All',
      teamNames: {
        166009: 'Lions 1',        // U10 Boys B/2 · Central Districts Lions U10B1
        166073: 'Lions 2',        // U10 Boys D/4 · Central District Lions 2
        166080: 'Lions 1',        // U10 Girls A/1 · U10G Central Districts Lions 1
        166086: 'Lions 2',        // U10 Girls C/3 · Central Districts Lions U10G Team 2
        166107: 'Lions 1',        // U12 Boys B/2 · CDBC 12.1B
        165924: 'Lions 2',        // U12 Boys C/3 · Central District Lions 2
        165935: 'Lions Div 3',    // U12 Boys F/6 · CD Lions U12 Div3
        165986: 'Lions',          // U12 Boys G/7 · U12 Boys Lions (check: name has no club)
        166112: 'Lions Div 4',    // U12 Boys H/8 · CD Lions U12B Div 4
        165866: 'Lions',          // U12 Girls A/1 · Central Districts Lions - U12G
        165917: 'Lions 3',        // U14 Boys C/3 · U14B Central Districts Lions 3
        165953: 'Lions 4',        // U14 Boys F/6 · Central Districts Lions U14Boys -4
        166014: 'Lions 5',        // U14 Boys G/7 · Lions 5 (check: name has no club)
        166024: 'Lions 2',        // U14 Girls A/1 · U14 Girls Central District Basketball Club 2
        166046: 'Lions 1',        // U16 Boys A/1 · CDBC Lions 16.1 Boys
        165991: 'Lions (Andy)',   // U16 Boys B/2 · CDBC-16 Boys- Andy
        165992: 'Lions 3',        // U16 Boys B/2 · U16B Central Districts Lions 3
        165907: 'Lions (Daryl)',  // U16 Boys F/6 · Centrals U16B - Daryl
        166068: 'Lions 2',        // U16 Girls A/1 · CDBC LIONS 16.2 GIRLS
        166027: 'Lions 3',        // U18 Boys B/2 · CDBC Lions U18B3
        166032: 'Lions'           // U21 Men A/1 · CDBC U21M
      }
      // Not ours: Punjab Lions (U16 Boys, U18 Boys, U21 Men) are a different club.
    }
  ],
  // Game changes shown on Game day until each game's start time. BasketballConnect already
  // flags postponed games, so those show by themselves; venue moves are not flagged, so list
  // them here. id = the BasketballConnect match id. type: 'moved', 'postponed', 'cancelled' or 'forfeit'.
  // note (optional) is shown next to it. Old entries can stay: they stop showing once the game starts.
  gameChanges: [
    { id: 1354540, type: 'moved' }, // 27 Nov U18 Boys Lions 3 v South Adelaide Panthers 4 (no referees)
    { id: 1354425, type: 'moved' }, // 27 Nov U16 Girls Lions 1 v Sturt Sabres 1
    { id: 1354424, type: 'moved' }, // 27 Nov U18 Girls Lions 1 v Sturt Sabres 1
    { id: 1355120, type: 'forfeit' }, // 28 Nov 8:30am U12 Boys Lions 6 v Woodville Warriors 6, Starplex Ct 4 (late forfeit)
    { id: 1354618, type: 'moved' } // 4 Dec U18 Boys Panthers 1 v Lions 1 (took the abandoned Lions 2 slot)
  ],
  // Sponsors. Logos live in the sponsors/ folder. Leave url empty for a logo with no link. Remove an entry (or set it to null) to hide that spot.
  sponsors: {
    list: {
      mazda: { name: 'Barossa Mazda', logo: 'sponsors/barossa-mazda.png', url: 'https://www.barossamazda.com.au/', dark: true },
      idathletic: { name: 'ID Athletic', logo: 'sponsors/id-athletic.png', url: 'https://idathletic.com/' },
      walker: { name: 'Walker', logo: 'sponsors/walker-horiz.png', url: 'https://walkercorp.com.au/' },
      jones: { name: 'Jones Radiology', logo: 'sponsors/jones-radiology.png', url: 'https://www.jonesradiology.com.au/' },
      raywhite: { name: 'Ray White Barossa Valley | Two Wells', logo: 'sponsors/ray-white.png', url: 'https://www.raywhite.com/office/twowells1.sa' },
      beyondbank: { name: 'Beyond Bank', logo: 'sponsors/beyond-bank.png', url: 'https://www.beyondbank.com.au/' },
      // Club sponsors. bg = tile colour for logos on a dark background; fill = let the logo use the whole tile.
      ministry: { name: 'Ministry of Beer', logo: 'sponsors/ministry-of-beer.png', url: 'https://ministryofbeer.com.au/' },
      bvr: { name: 'Barossa Vehicle Rental', logo: 'sponsors/barossa-vehicle-rental.png', url: 'https://www.barossavehiclerental.com.au/', bg: '#000' },
      lyndoch: { name: 'Lyndoch Hotel', logo: 'sponsors/lyndoch-hotel.png', url: 'https://lyndochhotel.com.au/', bg: '#000' },
      vintagechef: { name: 'Vintage Chef Co', logo: 'sponsors/vintage-chef-co-v2.png', url: 'https://www.vintagechefco.com.au/', bg: '#221f20', fill: true },
      steinborner: { name: 'Steinborner Mitsubishi', logo: 'sponsors/steinborner-mitsubishi.png', url: 'https://www.steinbornermitsubishi.com.au/' },
      empowering: { name: 'Empowering Horizons', logo: 'sponsors/empowering-horizons.png', url: 'https://empoweringhorizons.com.au/' },
      injuryhub: {
        name: 'The Injury Hub', logo: 'sponsors/injury-hub.png', url: 'https://theinjuryhub.com.au/',
        blurb: 'Physio, rehab and classes in Willaston. Sprains, strains and niggles sorted.', cta: 'Book online'
      }
    },
    naming: ['idathletic', 'walker'], // Naming Rights Partners: top of the sponsor wall, one full-width row each
    namingInStrip: false,           // true also shows them in the strip under the header on every page
    presenting: 'mazda',            // "Game day presented by" strip under the header (Game day page)
    // Club sponsors on the wall, 3 per row, in this order (dark logos kept apart). Adding the presenting sponsor ('mazda') shows it full width instead.
    wall: ['bvr', 'ministry', 'lyndoch', 'steinborner', 'vintagechef', 'empowering'],
    major: ['injuryhub', 'jones', 'raywhite', 'beyondbank'], // Major sponsors: two per row on the wall, under the naming rights partners
    wallSlots: 6,                   // Club sponsors: 3 x 2 spots on the wall; wall sponsors fill them first, the rest say "Your logo here"
    feed: 'injuryhub',              // sponsor card between the days on the Game day page
    teams: {                        // team sponsors, by team name as shown on the team page
      'U14 Boys Lions 1': 'injuryhub'
    }
  },
  // Where the live foul tracker's data lives (the Linode scraper). Leave empty to hide the fouls card.
  foulsBase: 'https://fouls.adamforb.es',
  // Game alerts (web push) service on the Linode. Leave empty to hide the alerts switch.
  pushBase: 'https://fouls.adamforb.es/push',
  // Team stat tracker (coaches tap team stats live). Runs on the Hoops Live club portal; each team has a PIN.
  // Served on this domain (Cloudflare routes /track* to the portal) so it opens inside the home-screen app.
  // To undo: set back to 'https://portal.adamforb.es'.
  trackerBase: 'https://lions.adamforb.es',
  trackerClub: 'lions',
  timeZone: 'Australia/Adelaide',
  // Normal game length in minutes, tip-off to final siren. A competition can set its own gameMins.
  // A game still LIVE on BasketballConnect an hour after that shows as UNFINALISED (yellow dot) and
  // moves from "Live now" to "Waiting on result" on Game day until BasketballConnect ends it.
  gameMins: 60,
  // How often to refresh while any Lions game is live (milliseconds).
  liveRefreshMs: 60000
};

// Dev site (lions-dev / settlers-dev on Cloudflare Pages, and *.pages.dev previews).
// Reads fouls from the homelab dev scraper and turns off push alerts, so test builds
// never touch the prod scraper or alert real families. Prod (GitHub Pages) is unaffected.
(function () {
  var h = location.hostname;
  if (!/-dev\.adamforb\.es$|-dev\.pages\.dev$|^localhost$|^127\.0\.0\.1$/.test(h)) return;
  var c = window.LIONS_CONFIG;
  c.env = 'dev';
  c.foulsBase = 'https://devfouls.adamforb.es';
  c.pushBase = '';
})();
