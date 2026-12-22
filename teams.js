// Team lists for the break board. [abbreviation, full name, tile color, text color]
window.ANDERVIC_TEAMS = {
  NFL: [
    ["ARI","Arizona Cardinals","#97233F","#fff"],["ATL","Atlanta Falcons","#A71930","#fff"],
    ["BAL","Baltimore Ravens","#241773","#fff"],["BUF","Buffalo Bills","#00338D","#fff"],
    ["CAR","Carolina Panthers","#0085CA","#fff"],["CHI","Chicago Bears","#0B162A","#C83803"],
    ["CIN","Cincinnati Bengals","#FB4F14","#000"],["CLE","Cleveland Browns","#311D00","#FF3C00"],
    ["DAL","Dallas Cowboys","#003594","#fff"],["DEN","Denver Broncos","#FB4F14","#002244"],
    ["DET","Detroit Lions","#0076B6","#fff"],["GB","Green Bay Packers","#203731","#FFB612"],
    ["HOU","Houston Texans","#03202F","#fff"],["IND","Indianapolis Colts","#002C5F","#fff"],
    ["JAX","Jacksonville Jaguars","#006778","#D7A22A"],["KC","Kansas City Chiefs","#E31837","#FFB81C"],
    ["LV","Las Vegas Raiders","#000000","#A5ACAF"],["LAC","Los Angeles Chargers","#0080C6","#FFC20E"],
    ["LAR","Los Angeles Rams","#003594","#FFA300"],["MIA","Miami Dolphins","#008E97","#fff"],
    ["MIN","Minnesota Vikings","#4F2683","#FFC62F"],["NE","New England Patriots","#002244","#fff"],
    ["NO","New Orleans Saints","#D3BC8D","#101820"],["NYG","New York Giants","#0B2265","#fff"],
    ["NYJ","New York Jets","#125740","#fff"],["PHI","Philadelphia Eagles","#004C54","#fff"],
    ["PIT","Pittsburgh Steelers","#FFB612","#101820"],["SF","San Francisco 49ers","#AA0000","#B3995D"],
    ["SEA","Seattle Seahawks","#002244","#69BE28"],["TB","Tampa Bay Buccaneers","#D50A0A","#fff"],
    ["TEN","Tennessee Titans","#4B92DB","#0C2340"],["WAS","Washington Commanders","#5A1414","#FFB612"]
  ],
  MLB: [
    ["ARI","Arizona Diamondbacks","#A71930","#E3D4AD"],["ATL","Atlanta Braves","#CE1141","#fff"],
    ["BAL","Baltimore Orioles","#DF4601","#000"],["BOS","Boston Red Sox","#BD3039","#fff"],
    ["CHC","Chicago Cubs","#0E3386","#fff"],["CWS","Chicago White Sox","#27251F","#C4CED4"],
    ["CIN","Cincinnati Reds","#C6011F","#fff"],["CLE","Cleveland Guardians","#00385D","#E50022"],
    ["COL","Colorado Rockies","#333366","#C4CED4"],["DET","Detroit Tigers","#0C2340","#FA4616"],
    ["HOU","Houston Astros","#EB6E1F","#002D62"],["KC","Kansas City Royals","#004687","#BD9B60"],
    ["LAA","Los Angeles Angels","#BA0021","#fff"],["LAD","Los Angeles Dodgers","#005A9C","#fff"],
    ["MIA","Miami Marlins","#00A3E0","#000"],["MIL","Milwaukee Brewers","#12284B","#FFC52F"],
    ["MIN","Minnesota Twins","#002B5C","#fff"],["NYM","New York Mets","#002D72","#FF5910"],
    ["NYY","New York Yankees","#0C2340","#fff"],["ATH","Athletics","#003831","#EFB21E"],
    ["PHI","Philadelphia Phillies","#E81828","#fff"],["PIT","Pittsburgh Pirates","#FDB827","#27251F"],
    ["SD","San Diego Padres","#2F241D","#FFC425"],["SF","San Francisco Giants","#FD5A1E","#27251F"],
    ["SEA","Seattle Mariners","#0C2C56","#005C5C"],["STL","St. Louis Cardinals","#C41E3A","#fff"],
    ["TB","Tampa Bay Rays","#092C5C","#8FBCE6"],["TEX","Texas Rangers","#003278","#fff"],
    ["TOR","Toronto Blue Jays","#134A8E","#fff"],["WSH","Washington Nationals","#AB0003","#fff"]
  ],
  NBA: [
    ["ATL","Atlanta Hawks","#E03A3E","#fff"],["BOS","Boston Celtics","#007A33","#fff"],
    ["BKN","Brooklyn Nets","#000000","#fff"],["CHA","Charlotte Hornets","#1D1160","#00788C"],
    ["CHI","Chicago Bulls","#CE1141","#000"],["CLE","Cleveland Cavaliers","#860038","#FDBB30"],
    ["DAL","Dallas Mavericks","#00538C","#fff"],["DEN","Denver Nuggets","#0E2240","#FEC524"],
    ["DET","Detroit Pistons","#C8102E","#fff"],["GSW","Golden State Warriors","#1D428A","#FFC72C"],
    ["HOU","Houston Rockets","#CE1141","#fff"],["IND","Indiana Pacers","#002D62","#FDBB30"],
    ["LAC","LA Clippers","#C8102E","#fff"],["LAL","Los Angeles Lakers","#552583","#FDB927"],
    ["MEM","Memphis Grizzlies","#5D76A9","#12173F"],["MIA","Miami Heat","#98002E","#F9A01B"],
    ["MIL","Milwaukee Bucks","#00471B","#EEE1C6"],["MIN","Minnesota Timberwolves","#0C2340","#78BE20"],
    ["NOP","New Orleans Pelicans","#0C2340","#C8102E"],["NYK","New York Knicks","#006BB6","#F58426"],
    ["OKC","Oklahoma City Thunder","#007AC1","#fff"],["ORL","Orlando Magic","#0077C0","#fff"],
    ["PHI","Philadelphia 76ers","#006BB6","#fff"],["PHX","Phoenix Suns","#1D1160","#E56020"],
    ["POR","Portland Trail Blazers","#E03A3E","#000"],["SAC","Sacramento Kings","#5A2D81","#fff"],
    ["SAS","San Antonio Spurs","#000000","#C4CED4"],["TOR","Toronto Raptors","#CE1141","#fff"],
    ["UTA","Utah Jazz","#002B5C","#F9A01B"],["WAS","Washington Wizards","#002B5C","#E31837"]
  ]
};

// Extra spots added on top of a league board (college conferences, etc.).
// Each line can be "Name" or "SHORT | Name". Returns [key, name, bg, fg, short, aliases].
window.ANDERVIC_EXTRA_KNOWN = {
  "acc":                   ["ACC", "#013CA6", "#ffffff", []],
  "sec":                   ["SEC", "#004B8D", "#FFD046", []],
  "notre dame":            ["ND",  "#0C2340", "#C99700", ["Notre Dame Fighting Irish", "Fighting Irish"]],
  "big ten":               ["B1G", "#0088CE", "#ffffff", ["Big 10", "B1G"]],
  "big 10":                ["B1G", "#0088CE", "#ffffff", ["Big Ten", "B1G"]],
  "big 12":                ["B12", "#C41230", "#ffffff", ["Big Twelve", "Big XII"]],
  "pac-12":                ["P12", "#004B91", "#ffffff", ["Pac 12", "Pac12"]],
  "all other conferences": ["OTH", "#2a2f3d", "#F2CF6B", ["All Other", "All Others", "Other Conferences", "All Other Conference"]],
  "all other":             ["OTH", "#2a2f3d", "#F2CF6B", ["All Other Conferences", "All Others", "Other Conferences"]]
};
window.ANDERVIC_EXTRA = function (line) {
  let short = "", name = String(line).trim();
  if (name.includes("|")) { const parts = name.split("|"); short = parts[0].trim(); name = parts.slice(1).join("|").trim(); }
  const k = window.ANDERVIC_EXTRA_KNOWN[name.toLowerCase()];
  if (!short) short = k ? k[0] : (name.length <= 4 ? name.toUpperCase() : name.split(/\s+/).map((w) => w[0]).join("").toUpperCase().slice(0, 4));
  return ["X:" + name, name, k ? k[1] : "#1b2233", k ? k[2] : "#F2CF6B", short, k ? k[3] : []];
};
window.ANDERVIC_COLLEGE_SET = ["ACC", "SEC", "Notre Dame", "Big Ten", "Big 12", "All Other Conferences"];
