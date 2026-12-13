window.CONFIG = {
  presenter: "VFC · Vittla Friends Circle",
  season: "VPL Season 1",
  league: "Vittla Premier League",
  title: "VPL Season 1",
  groupPhoto: "img/group.jpg",   // photo on the first page (delete this line to hide it)
  budget: 1000,         // points each team starts with
  bidStep: 10,          // bids must go up in steps of this many points
  unsoldStep: 5,        // second round (unsold players come back): bids go up in steps of this
  minPerTeam: 7,        // every team must reach at least this many players
  maxPerTeam: 7,        // no team can buy more than this
  // Auction sets, in order. Players are shown with their set name (the list order in PLAYERS is the auction order).
  sets: [
    { name: "Utility", pos: "Utility" },
    { name: "Hitters", pos: "Hitter" },
    { name: "Libero", pos: "Libero" }
  ],
  // Position limits: the most players of a position one team can buy. Add or change lines as needed.
  posLimit: { Setter: 1 },
  teams: [
    { name: "Rahul Shenoy", owner: "Rahul Shenoy", color: "#E24B4A" },
    { name: "Nagesh Basavanagudi", owner: "Nagesh Basavanagudi", color: "#378ADD" },
    { name: "Nagaraj", owner: "Nagaraj", color: "#1D9E75" },
    { name: "Naveen Kumar", owner: "Naveen Kumar", color: "#D4537E" }
  ],
  // Rules shown on the first page. Edit, add or remove lines.
  rules: [
    "Each team starts with 1000 points.",
    "Each player has his own base price. Bids go up in steps of 10.",
    "Each team must have exactly 7 players.",
    "Each team gets one star player and one setter before the auction.",
    "A team can’t bid more than its remaining points, and must keep enough to complete its squad.",
    "Unsold players come back in a second round at half their base price (rounded), with bids in steps of 5.",
    "The highest bid wins the player.",
    "The auctioneer’s decision is final."
  ]
};;;;

// PRE-ASSIGNED PLAYERS (star players and setters, marked star: true or pre: true): after the owners decide, write the team name or the owner name in team: "..."
// Example:  team: "Team 1"   or   team: "Nagesh Basavanagudi".
// The player joins that team free (no points deducted) and is not auctioned. To charge points, add price: 50 on his line.
// While team is "" the player is simply skipped in the auction.
// One line per player. Put the photo in the img folder and match the file name.
window.PLAYERS = [
  { name: "Akash", pos: "Utility", base: 150, img: "img/akash.jpg" },
  { name: "Uttej", pos: "Libero", base: 80, img: "img/uttej.jpg" },
  { name: "Karthik", pos: "Hitter", base: 60, img: "img/karthik.jpg" },
  { name: "Harshith", pos: "Hitter", base: 50, img: "img/harshith.jpg" },
  { name: "Hariprasad", pos: "Utility", base: 150, img: "img/hariprasad.jpg" , team: "Rahul Shenoy", price: 0 },
  { name: "Samid", pos: "Hitter", base: 70, img: "img/samid.jpg" },
  { name: "Mahanth", pos: "Hitter", base: 80, img: "img/mahanth.jpg" },
  { name: "Sudarshan", pos: "Utility", base: 150, img: "img/sudarshan.jpg" },
  { name: "Ganesh", pos: "Libero", base: 80, img: "img/ganesh.jpg" , team: "Rahul Shenoy", price: 0 },
  { name: "Rithesh", pos: "Hitter", base: 50, img: "img/rithesh.jpeg" },
  { name: "Sharath", pos: "Libero", base: 80, img: "img/sharath.jpg" },
  { name: "Ashraf", pos: "Utility", base: 150, img: "img/ashraf.jpg" },
  { name: "Adarsh", pos: "Libero", base: 80, img: "img/adarsh.jpg" },
  { name: "Shishir", pos: "Hitter", base: 100, img: "img/shishir.jpg" },
  { name: "Manoj", pos: "Hitter", base: 50, img: "img/manoj.jpeg" },
  { name: "Jayaram", pos: "Libero", base: 40, img: "img/jayaram.jpeg" },
  { name: "Roshan", pos: "Hitter", base: 40, img: "img/roshan.jpg" },
  { name: "Sudarshan", pos: "Libero", base: 40, img: "img/sudarshan-suba.jpg" },
  { name: "Adhithya", pos: "Libero", base: 50, img: "img/adhithya.jpg" },
  { name: "Shravan", pos: "Libero", base: 30, img: "img/shravan.jpg" },
  { name: "Harish V R", pos: "Setter", base: 10, pre: true, team: "", img: "img/harish-v-r.jpg" },
  { name: "Dayananda", pos: "Setter", base: 10, pre: true, team: "", img: "img/dayananda.jpg" },
  { name: "Mahesh", pos: "Setter", base: 10, pre: true, team: "", img: "img/mahesh.jpg" },
  { name: "Prakash", pos: "Setter", base: 10, pre: true, team: "", img: "img/prakash.jpg" },
  { name: "Vishanth", pos: "Hitter", base: 10, star: true, team: "", img: "img/vishanth.jpg" },
  { name: "Rahul", pos: "Hitter", base: 10, star: true, team: "", img: "img/rahul.jpg" },
  { name: "Pratheesh", pos: "Hitter", base: 10, star: true, team: "", img: "img/pratheesh.jpg" },
  { name: "Naufal", pos: "Hitter", base: 10, star: true, team: "", img: "img/naufal.jpg" }
];
