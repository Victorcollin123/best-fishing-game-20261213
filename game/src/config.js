// The Gilded Creel — data tables. Everything the screens advertise lives here.
export const SPECIES = [
 // name, rarity(0 common..4 legendary), minKg, maxKg, coins/kg, water index, colour, fight
 ["Glass Minnow",0,.05,.3,18,0,"#bfe8ff",.2],["Reed Perch",0,.2,1.2,26,0,"#7fc46a",.35],
 ["Mud Bream",0,.3,1.8,24,0,"#b08a4f",.3],["Silver Dace",0,.1,.6,30,0,"#d9e6ee",.4],
 ["Pond Carp",0,.8,4.5,22,0,"#c98f3d",.45],["Canal Pikelet",1,.6,3.2,44,0,"#5f9e6e",.6],
 ["Lantern Eel",2,.4,2.4,95,0,"#ffe08a",.7],["Old Mother Carp",3,6,14,120,0,"#e0a83c",.9],
 ["Harbour Mullet",0,.4,2.0,28,1,"#9fb6c4",.4],["Brine Bass",1,.7,4.0,52,1,"#6fa8c9",.65],
 ["Copper Snapper",1,.5,3.0,58,1,"#d97b4f",.6],["Tide Runner",2,.8,3.6,110,1,"#4fd6c4",.85],
 ["Wreck Cod",2,2,9,88,1,"#8a7a5a",.75],["Pearl Ray",3,3,12,150,1,"#f2e6ff",.95],
 ["Kelp Dragonfish",4,1.5,6,320,1,"#39e08a",1.2],["Storm Marlin",4,18,60,210,1,"#3d6fe0",1.4],
 ["Frost Trout",1,.3,1.6,64,2,"#a8d8f0",.55],["Ember Salmon",2,.9,4.8,105,2,"#ff8a5c",.8],
 ["Glacier Char",2,.5,2.8,98,2,"#7ac4e8",.7],["Aurora Koi",3,.6,3.4,190,2,"#ff9ad5",.85],
 ["Winter Sturgeon",3,8,30,140,2,"#6a7a8a",1.1],["Moonfall Trout",4,.8,3.0,360,2,"#c9b8ff",1.15],
 ["Dune Catfish",1,1,6,48,3,"#d9b36a",.65],["Oasis Tilapia",0,.3,1.4,32,3,"#e8a87a",.35],
 ["Mirage Tetra",2,.05,.4,160,3,"#7af0e0",.5],["Sun Idol Fish",3,.7,3.2,210,3,"#ffd23d",.9],
 ["Sand Serpent Eel",4,4,16,260,3,"#e0c48a",1.3],["Amber Lungfish",3,2,8,175,3,"#c47a2d",1.0],
 ["Emberfin Barb",1,.2,1.0,66,4,"#ff6a4d",.5],["Ashen Koi",2,.5,2.6,120,4,"#9a9aa8",.7],
 ["Magma Grouper",3,3,11,185,4,"#e04d2d",1.05],["Obsidian Sharklet",3,2,9,200,4,"#3a3a4a",1.1],
 ["Phoenix Carp",4,1,5,420,4,"#ffb03d",1.25],["Cinder Leviathan",4,25,80,300,4,"#8a2d1d",1.6],
 ["Starlight Angler",3,.4,2.2,230,5,"#8ad6ff",.95],["Void Lanternfish",4,.3,1.8,480,5,"#b88aff",1.1],
].map((s,i)=>({id:i,name:s[0],rarity:s[1],min:s[2],max:s[3],price:s[4],water:s[5],colour:s[6],fight:s[7]}));
export const RARITY=["Common","Fine","Rare","Epic","Legendary"];
export const RARITY_COL=["#c8d4da","#6fe08a","#4db8ff","#c97aff","#ffd23d"];
export const WATERS=[
 {name:"Willowmere Pond",unlock:0,sky:["#8fd0f0","#dff3e0"],deep:"#1d6a7a",shallow:"#3fa8a0",accent:"#7fc46a",desc:"Calm reeds, honest carp."},
 {name:"Gullharbour Bay",unlock:150,sky:["#7ab8e8","#ffe0b8"],deep:"#144a7a",shallow:"#2d84b8",accent:"#ffb03d",desc:"Salt, gulls and snapper."},
 {name:"Frostfall Tarn",unlock:450,sky:["#a8c8f0","#f0e8ff"],deep:"#244a8a",shallow:"#5a9ad6",accent:"#a8e0ff",desc:"Cold water, bright trout."},
 {name:"Sirocco Oasis",unlock:900,sky:["#ffb87a","#ffe8c8"],deep:"#7a5a2d",shallow:"#c49a4d",accent:"#ffd23d",desc:"A mirage that bites back."},
 {name:"Cinder Caldera",unlock:1600,sky:["#5a3a4a","#ff9a6a"],deep:"#4a1d2d",shallow:"#a84d2d",accent:"#ff6a4d",desc:"Fish that swim in embers."},
 {name:"The Starless Deep",unlock:2800,sky:["#141a3a","#3a2d6a"],deep:"#0d1230",shallow:"#2d3a7a",accent:"#b88aff",desc:"Lanterns below, stars above."},
];
export const RODS=[
 {name:"Willow Wand",cost:0,power:1,luck:0},{name:"Split-Cane Rod",cost:120,power:1.25,luck:.04},
 {name:"Harbour Carbon",cost:350,power:1.5,luck:.08},{name:"Frostglass Rod",cost:800,power:1.8,luck:.13},
 {name:"Emberline Rod",cost:1500,power:2.15,luck:.18},{name:"Starforge Rod",cost:3000,power:2.6,luck:.25},
];
export const BAITS=[
 {name:"Bread Crumb",cost:2,luck:0},{name:"Worm Tin",cost:6,luck:.05},{name:"Shrimp Paste",cost:14,luck:.11},
 {name:"Glow Grub",cost:30,luck:.18},{name:"Golden Midge",cost:65,luck:.28},
];
export const WEATHERS=[
 {name:"Bright & Calm",icon:"☀",bite:1.0,luck:0},{name:"Soft Rain",icon:"☂",bite:1.35,luck:.05},
 {name:"Golden Hour",icon:"◐",bite:1.15,luck:.1},{name:"Mist & Still",icon:"≋",bite:.85,luck:.14},
 {name:"Chop & Gusts",icon:"≈",bite:.8,luck:.08},{name:"Starlit Night",icon:"★",bite:.95,luck:.2},
];
export const QUESTS=[
 {id:"q1",text:"Land 5 fish today",goal:5,kind:"catch",reward:60},
 {id:"q2",text:"Land a Rare or better",goal:1,kind:"rare",reward:90},
 {id:"q3",text:"Earn 300 coins in a day",goal:300,kind:"earn",reward:80},
 {id:"q4",text:"Discover 3 new species",goal:3,kind:"new",reward:120},
 {id:"q5",text:"Land a fish over 5 kg",goal:1,kind:"big",reward:110},
 {id:"q6",text:"Fill the creel (12 fish)",goal:12,kind:"catch",reward:160},
];
export const RIVALS=[
 ["Mara the Patient",0],["Old Tom Gull",0],["Sister Wren",0],["Captain Brack",0],["The Twins Ludo & Lark",0],
];
export const MODES=[
 {id:"campaign",name:"Seven-Day Season",desc:"7 days · coin target 2,500 · unlock all six waters"},
 {id:"daily",name:"Daily Seed",desc:"Today's shared water · one long day · same fish for everyone"},
 {id:"endless",name:"Endless Creel",desc:"No day limit · chase the full 36-species collection"},
 {id:"trophy",name:"Trophy Hour",desc:"One day · biggest single fish wins the board"},
];
export const DAY_SECONDS=150;
