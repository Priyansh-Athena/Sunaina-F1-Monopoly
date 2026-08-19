const GROUP_COLORS = {
  start: '#f5cd67', red: '#d96857', orange: '#ee9b4f', yellow: '#f3cb57',
  green: '#79a86d', teal: '#4bb6ac', blue: '#4e9cc5', purple: '#9b78a8',
  team: '#43494b', event: '#efc967', radio: '#6fa5bf', fine: '#dc715f',
  supplier: '#79a86d', shop: '#ad88b5', pit: '#15958f', penalty: '#d96857'
};

const spaces = [
  {name:'Season Start', type:'start', group:'start', icon:'flag'},
  {name:'Bahrain GP', type:'circuit', group:'orange', price:28, fee:8, icon:'track1'},
  {name:'Team Radio', type:'radio', group:'radio', icon:'radio'},
  {name:'Saudi GP', type:'circuit', group:'orange', price:30, fee:9, icon:'track2'},
  {name:'FIA Fine', type:'fine', group:'fine', amount:12, icon:'fine'},
  {name:'Apex Works', type:'team', group:'team', price:34, fee:10, synergy:'aero', icon:'helmet'},
  {name:'Monaco GP', type:'circuit', group:'yellow', price:36, fee:11, icon:'track3'},
  {name:'Race Event', type:'event', group:'event', icon:'bolt'},
  {name:'Stewards\' Penalty', type:'penalty', group:'penalty', icon:'grid'},
  {name:'Silverstone', type:'circuit', group:'green', price:38, fee:12, icon:'track4'},
  {name:'Tyre Partner', type:'supplier', group:'supplier', price:32, fee:9, discount:'tyres', icon:'tyre'},
  {name:'Spa GP', type:'circuit', group:'green', price:40, fee:13, icon:'track5'},
  {name:'Component Store', type:'shop', group:'shop', icon:'wrench'},
  {name:'Monza GP', type:'circuit', group:'teal', price:42, fee:14, icon:'track6'},
  {name:'Team Radio', type:'radio', group:'radio', icon:'radio'},
  {name:'Velocity GP', type:'team', group:'team', price:40, fee:12, synergy:'hybrid', icon:'helmet'},
  {name:'Pit Stop Bonus', type:'pit', group:'pit', icon:'pit'},
  {name:'Suzuka GP', type:'circuit', group:'teal', price:44, fee:15, icon:'track7'},
  {name:'Fuel Partner', type:'supplier', group:'supplier', price:34, fee:10, discount:'power', icon:'fuel'},
  {name:'Singapore GP', type:'circuit', group:'blue', price:46, fee:16, icon:'track8'},
  {name:'Race Event', type:'event', group:'event', icon:'bolt'},
  {name:'Austin GP', type:'circuit', group:'blue', price:48, fee:17, icon:'track9'},
  {name:'Nova Racing', type:'team', group:'team', price:46, fee:14, synergy:'chassis', icon:'helmet'},
  {name:'Mexico GP', type:'circuit', group:'purple', price:50, fee:18, icon:'track10'},
  {name:'Grid Drop', type:'penalty', group:'penalty', icon:'grid'},
  {name:'São Paulo GP', type:'circuit', group:'purple', price:52, fee:19, icon:'track11'},
  {name:'Team Radio', type:'radio', group:'radio', icon:'radio'},
  {name:'Las Vegas GP', type:'circuit', group:'red', price:54, fee:20, icon:'track12'},
  {name:'Strategy Lab', type:'team', group:'team', price:50, fee:16, synergy:'strategy', icon:'helmet'},
  {name:'Qatar GP', type:'circuit', group:'red', price:56, fee:21, icon:'track13'},
  {name:'Race Event', type:'event', group:'event', icon:'bolt'},
  {name:'Abu Dhabi GP', type:'circuit', group:'red', price:58, fee:22, icon:'track14'},
];

const CATEGORY_ORDER = ['chassis','power','transmission','suspension','aero','cooling','braking','wheels','electronics','cockpit'];
const CATEGORY_META = {
  chassis:{label:'Chassis', short:'Chassis'},
  power:{label:'Power Unit', short:'Power'},
  transmission:{label:'Transmission', short:'Gearbox'},
  suspension:{label:'Suspension & Steering', short:'Suspension'},
  aero:{label:'Aerodynamics', short:'Aero'},
  cooling:{label:'Cooling Systems', short:'Cooling'},
  braking:{label:'Braking System', short:'Brakes'},
  wheels:{label:'Wheels & Tyres', short:'Wheels'},
  electronics:{label:'Electronics & Telemetry', short:'Electronics'},
  cockpit:{label:'Cockpit & Control', short:'Cockpit'},
};

// Full unique part catalog from the provided PDF. Steering wheel is shared between
// Suspension & Steering and Cockpit & Control, so it appears in both category views
// but is only purchased once.
const components = [
  {id:'monocoque', name:'Monocoque', categories:['chassis'], tag:'chassis', cost:20, perf:12, desc:'The main structure where the driver sits.', icon:'monocoque', variants:['Aluminum Monocoque','Carbon Fiber Monocoque','Hybrid Composite Monocoque']},
  {id:'crash', name:'Crash Structures', categories:['chassis'], tag:'chassis', cost:12, perf:6, desc:'Front, rear and side crash zones that absorb impact.', icon:'crash', variants:['Aluminum Honeycomb','Carbon Fiber Energy Absorbers','Kevlar-Reinforced Crash Cones']},

  {id:'ice', name:'Internal Combustion Engine', categories:['power'], tag:'hybrid', cost:28, perf:18, desc:'The core combustion engine of the power unit.', icon:'engine', variants:['1.5L Turbocharged','3.5L Naturally Aspirated V10','3.0L V10','2.4L V8','1.6L Turbo-Hybrid V6']},
  {id:'turbo', name:'Turbocharger', categories:['power'], tag:'hybrid', cost:15, perf:10, desc:'Compresses air into the engine for more power.', icon:'turbo', variants:['Single Turbo','Twin Turbo','Hybrid-Era Turbo w/ MGU-H']},
  {id:'mguk', name:'MGU-K', categories:['power'], tag:'hybrid', cost:18, perf:12, desc:'Regenerates energy from braking and redeploys it.', icon:'mgu', variants:['KERS','MGU-K Hybrid']},
  {id:'battery', name:'Energy Store (Battery)', categories:['power'], tag:'hybrid', cost:16, perf:10, desc:'Stores recovered electrical energy for later use.', icon:'battery', variants:['Li-Ion','Supercapacitor']},
  {id:'control', name:'Control Electronics', categories:['power'], tag:'hybrid', cost:14, perf:9, desc:'Manages the entire power-unit system.', icon:'electronics', variants:['Basic ECUs','Custom Team ECUs','Standardized ECUs','Hybrid-Era Power Management']},

  {id:'gearbox', name:'Gearbox', categories:['transmission'], tag:'strategy', cost:18, perf:11, desc:'Transfers power through the car using multiple ratios.', icon:'gearbox', variants:['Manual H-pattern','Semi-Automatic Paddle Shift','Sequential Manual','8-Speed Seamless-Shift']},
  {id:'driveshaft', name:'Driveshafts', categories:['transmission'], tag:'strategy', cost:11, perf:7, desc:'Transmit power from the gearbox to the rear wheels.', icon:'driveshaft', variants:['Steel Driveshafts','Titanium Driveshafts','Carbon Fiber Driveshafts']},
  {id:'clutch', name:'Clutch', categories:['transmission'], tag:'strategy', cost:10, perf:6, desc:'Helps the car launch and transfer torque.', icon:'clutch', variants:['Conventional Multi-Plate Clutch','Carbon-Carbon Multi-Plate Clutch','Electro-Hydraulic Launch Clutch']},

  {id:'frontsusp', name:'Front Suspension', categories:['suspension'], tag:'chassis', cost:14, perf:9, desc:'Controls front-wheel movement and grip.', icon:'suspension', variants:['Double Wishbone','Pushrod-Actuated','Pullrod-Actuated']},
  {id:'rearsusp', name:'Rear Suspension', categories:['suspension'], tag:'chassis', cost:14, perf:9, desc:'Supports load and keeps traction at the rear.', icon:'rearsusp', variants:['Double Wishbone','Pushrod Rear','Pullrod Rear']},
  {id:'steeringwheel', name:'Steering Wheel', categories:['suspension','cockpit'], tag:'strategy', cost:10, perf:5, desc:'The driver control center for gears, modes and feedback.', icon:'steeringwheel', variants:['Basic Analog Wheel','Multi-Function Digital Wheel','Advanced Display Wheel']},
  {id:'powersteering', name:'Power Steering System', categories:['suspension'], tag:'chassis', cost:10, perf:6, desc:'Assists the driver in turning the car.', icon:'steering', variants:['Manual Steering','Hydraulic Power Steering','Electro-Hydraulic Steering']},

  {id:'frontwing', name:'Front Wing', categories:['aero'], tag:'aero', cost:13, perf:9, desc:'Controls airflow and front downforce.', icon:'frontwing', variants:['Simple Two-Element Wings','Multi-Element Wings','Highly Sculpted Modular Wings']},
  {id:'rearwing', name:'Rear Wing', categories:['aero'], tag:'aero', cost:15, perf:10, desc:'Creates rear downforce and can include DRS.', icon:'rearwing', variants:['Single-Plane Wing','Double-Element Rear Wing','DRS']},
  {id:'floor', name:'Floor', categories:['aero'], tag:'aero', cost:17, perf:12, desc:'Generates ground effect for stability and downforce.', icon:'floor', variants:['Flat Floor','Venturi-Style Ground-Effect Floor']},
  {id:'diffuser', name:'Diffuser', categories:['aero'], tag:'aero', cost:12, perf:8, desc:'Helps airflow exit smoothly from under the car.', icon:'diffuser', variants:['Basic Diffuser','Blown Diffuser','Modern Multi-Vane Diffuser']},
  {id:'sidepods', name:'Sidepods', categories:['aero'], tag:'aero', cost:13, perf:8, desc:'Manage airflow around the sides and cooling package.', icon:'sidepods', variants:['Large Boxy Sidepods','Tight “Coke Bottle” Design','Zero-Pod / Narrow Concept']},
  {id:'beamwing', name:'Rear Beam Wing', categories:['aero'], tag:'aero', cost:9, perf:5, desc:'Secondary rear wing for additional downforce.', icon:'beamwing', variants:['Single Beam','Twin Beam']},
  {id:'enginecover', name:'Engine Cover / Shark Fin', categories:['aero'], tag:'aero', cost:9, perf:5, desc:'Improves air direction and stability.', icon:'enginecover', variants:['Classic Engine Cover','Shark Fin Engine Cover']},

  {id:'radiators', name:'Radiators', categories:['cooling'], tag:'hybrid', cost:12, perf:7, desc:'Cool the engine and hybrid systems.', icon:'radiator', variants:['Water-to-Air Radiators','Oil Coolers','Hybrid System Cooling']},

  {id:'brakes', name:'Braking System', categories:['braking'], tag:'chassis', cost:14, perf:9, desc:'Slows the car and manages braking performance.', icon:'brakes', variants:['Steel Brake Discs','Carbon-Carbon Discs','Carbon-Ceramic Hybrids','Brake-by-Wire']},

  {id:'tyres', name:'Tyres', categories:['wheels'], tag:'tyres', cost:14, perf:9, desc:'Grip, durability and wet-weather strategy.', icon:'tyre', variants:['C1 — hardest','C2 — harder','C3 — hard','C4 — medium','C5 — soft','C6 — ultrasoft','Intermediates','Wets']},
  {id:'wheels', name:'Wheels', categories:['wheels'], tag:'tyres', cost:10, perf:6, desc:'Lightweight wheel structures that support the tyres.', icon:'wheels', variants:['Magnesium Alloy','Carbon Fiber Composite']},

  {id:'ecu', name:'ECU', categories:['electronics'], tag:'strategy', cost:14, perf:9, desc:'Electronic control unit — the brain of the car.', icon:'ecu', variants:['Analog ECUs','Programmable ECUs','Standard FIA ECU']},
  {id:'telemetry', name:'Telemetry System', categories:['electronics'], tag:'strategy', cost:12, perf:8, desc:'Sends real-time car data to the team.', icon:'telemetry', variants:['Basic Radio Telemetry','Digital Wireless Telemetry','Advanced Cloud / AI-Assisted Telemetry']},

  {id:'seat', name:'Driver Seat', categories:['cockpit'], tag:'strategy', cost:8, perf:4, desc:'Custom-molded seat inside the safety cell.', icon:'seat', variants:['Aluminum or Fiberglass','Carbon Fiber Custom-Molded']},
  {id:'pedals', name:'Pedals', categories:['cockpit'], tag:'strategy', cost:8, perf:4, desc:'Throttle and brake controls for the driver.', icon:'pedals', variants:['Three-Pedal Setup','Two-Pedal (Throttle & Brake only)','Drive-by-Wire Throttle']},
];

const raceEvents = [
  {title:'Engine Upgrade', text:'Your engineers find free efficiency. Gain 12 credits.', delta:12, icon:'engine'},
  {title:'Practice Crash', text:'Repairs cost 10 credits and your next roll is skipped.', delta:-10, skip:1, icon:'wrench'},
  {title:'Perfect Qualifying', text:'Sponsor exposure pays 14 credits.', delta:14, icon:'flag'},
  {title:'Rain Arrives', text:'A tyre-partner deal protects your budget in the rain.', conditional:'tyres', icon:'rain'},
  {title:'Reliability Issue', text:'Telemetry can catch the fault early. Installed telemetry turns a loss into a small gain.', conditionalComponent:'telemetry', success:5, fail:-8, icon:'telemetry'},
  {title:'Brake Temperature Spike', text:'A completed braking system prevents a costly repair.', conditionalComponent:'brakes', success:6, fail:-7, icon:'brakes'},
  {title:'Fastest Lap', text:'Performance bonus: gain 9 credits.', delta:9, icon:'bolt'},
];
const radioEvents = [
  {title:'Box, box!', text:'Smooth pit work saves 6 credits.', delta:6, icon:'radio'},
  {title:'Tyres are good', text:'Your stint runs long. Gain 5 credits.', delta:5, icon:'tyre'},
  {title:'Track limits', text:'Minor warning and 4-credit penalty.', delta:-4, icon:'grid'},
  {title:'Undercut works', text:'Strategy pays off. Gain 7 credits.', delta:7, icon:'flag'},
  {title:'Data looks clean', text:'If telemetry is installed, the team finds extra performance value.', conditionalComponent:'telemetry', success:7, fail:0, icon:'telemetry'},
];

const PLAYER_COLORS = ['#15958f','#d96857','#4e9cc5','#9b78a8'];
const DEFAULT_NAMES = ['Priyansh','Rival','Driver 3','Driver 4'];

function createPlayer(name, index){
  const clean = (name || DEFAULT_NAMES[index] || `Driver ${index+1}`).trim();
  return {
    name: clean || `Driver ${index+1}`,
    initials: (clean || `D${index+1}`).charAt(0).toUpperCase(),
    credits:120, position:0, lap:1, completedLaps:0, properties:[], components:[], skip:0, finished:false,
    color: PLAYER_COLORS[index] || PLAYER_COLORS[0]
  };
}

let players = DEFAULT_NAMES.slice(0,2).map((name,i)=>createPlayer(name,i));
let gameStarted = false;
let setupPlayerCount = 2;
let setupNames = DEFAULT_NAMES.slice();
let setupLapCount = 3;
let targetLaps = 3;

let currentPlayer = 0;
let turnCount = 1;
let waitingForAction = false;
let moveLocked = false;
let finalRoundActive = false;
let chequeredBy = null;
let gameEnded = false;
let logs = [];
let sfx = true;
let music = true;
let activeShopCategory = 'chassis';
let activeGarageCategory = 'chassis';

const board = document.getElementById('board');
const playersPanel = document.getElementById('playersPanel');
const actionEyebrow = document.getElementById('actionEyebrow');
const actionTitle = document.getElementById('actionTitle');
const actionText = document.getElementById('actionText');
const actionButtons = document.getElementById('actionButtons');
const diceFace = document.getElementById('diceFace');
const turnLabel = document.getElementById('turnLabel');
const lapLabel = document.getElementById('lapLabel');
const progressFill = document.getElementById('progressFill');
const logList = document.getElementById('logList');
const modalOverlay = document.getElementById('modalOverlay');
const modalContent = document.getElementById('modalContent');
const miniCarVisual = document.getElementById('miniCarVisual');
const miniGarageTitle = document.getElementById('miniGarageTitle');
const miniBuildCount = document.getElementById('miniBuildCount');
const miniSystems = document.getElementById('miniSystems');
const miniPerformance = document.getElementById('miniPerformance');
const startScreen = document.getElementById('startScreen');
const playerCountControl = document.getElementById('playerCountControl');
const playerNameFields = document.getElementById('playerNameFields');
const startGameBtn = document.getElementById('startGameBtn');
const setupCancelBtn = document.getElementById('setupCancelBtn');
const lapCountInput = document.getElementById('lapCountInput');
const lapMinusBtn = document.getElementById('lapMinusBtn');
const lapPlusBtn = document.getElementById('lapPlusBtn');
const endScreen = document.getElementById('endScreen');
const endScreenContent = document.getElementById('endScreenContent');

function gridPosition(i){
  if(i <= 8) return {row:9, col:9-i};
  if(i <= 16) return {row:17-i, col:1};
  if(i <= 24) return {row:1, col:i-15};
  return {row:i-23, col:9};
}

function icon(name, seed=0){
  const common = 'viewBox="0 0 64 64" fill="none" stroke="#17343d" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
  if(name.startsWith('track')){
    const n = Number(name.replace('track','')) || seed || 1;
    const paths = [
      'M13 38 C7 18, 25 8, 34 17 S54 14, 51 31 S33 49, 20 45 S17 29, 29 29',
      'M13 18 C22 9, 42 11, 47 22 S44 47, 27 49 S10 39, 17 32 S38 34, 42 25',
      'M14 44 C26 50, 49 48, 49 35 S41 11, 24 14 S11 29, 21 33 S39 29, 40 20',
      'M15 15 C8 27, 12 48, 28 49 S54 40, 47 27 S25 10, 19 24 S30 40, 42 36',
      'M11 30 C14 12, 36 12, 45 19 S57 42, 40 48 S15 48, 18 36 S35 34, 36 23',
      'M12 46 C6 32, 15 16, 27 19 S37 10, 49 17 S54 42, 41 47 S23 38, 28 28',
      'M16 13 C29 8, 49 17, 45 31 S33 50, 18 45 S9 25, 22 25 S43 40, 48 45',
    ];
    return `<svg ${common}><path d="${paths[(n-1)%paths.length]}"/><circle cx="16" cy="16" r="3" fill="#f5cd67" stroke="#17343d"/></svg>`;
  }
  const icons = {
    flag:`<svg ${common}><path d="M18 53V10"/><path d="M20 12h26l-5 8 5 8H20z"/><path d="M20 12l8 8-8 8M28 12l8 8-8 8M36 12l8 8-8 8"/></svg>`,
    radio:`<svg ${common}><rect x="14" y="20" width="36" height="30" rx="8"/><path d="M20 20l20-9"/><circle cx="25" cy="35" r="6"/><path d="M39 31h6M39 38h6"/></svg>`,
    fine:`<svg ${common}><path d="M17 10h30v44H17z"/><path d="M24 22h16M24 31h16M24 40h10"/><path d="M39 42l8 8"/></svg>`,
    helmet:`<svg ${common}><path d="M13 39c0-17 10-27 24-27 11 0 18 7 18 19v11H36l-7-10H16"/><path d="M14 39v8h17"/><path d="M36 42v8h11"/><path d="M31 23h18"/></svg>`,
    bolt:`<svg ${common}><path d="M36 7L15 36h16l-3 21 21-31H34z"/></svg>`,
    grid:`<svg ${common}><path d="M16 10v45"/><path d="M18 13h30v26H18"/><path d="M18 13l10 8 10-8 10 8M18 29l10-8 10 8 10-8M28 21v18M38 13v26"/></svg>`,
    tyre:`<svg ${common}><circle cx="32" cy="32" r="21"/><circle cx="32" cy="32" r="11"/><path d="M18 16l7 8M13 28l10 4M18 48l7-8M46 16l-7 8M51 28l-10 4M46 48l-7-8"/></svg>`,
    wrench:`<svg ${common}><path d="M41 12c-5 1-9 5-9 10 0 2 1 4 2 6L15 47l6 6 19-19c2 1 4 2 6 2 6 0 10-4 11-9l-9 3-6-6 3-9c-1-1-3-2-4-3z"/></svg>`,
    fuel:`<svg ${common}><path d="M17 13h23v39H17z"/><path d="M21 18h15v12H21zM40 21l7 4v18c0 5 7 5 7 0V27l-6-6"/><path d="M16 52h27"/></svg>`,
    pit:`<svg ${common}><circle cx="20" cy="46" r="7"/><circle cx="45" cy="46" r="7"/><path d="M11 44l6-15h24l8 8h7v9h-4M27 29l6-10h9"/><path d="M25 46h13"/></svg>`,
    rain:`<svg ${common}><path d="M17 39h30c8 0 9-13 1-15-1-8-13-11-18-4-7-4-15 1-14 8-8 2-7 11 1 11z"/><path d="M22 47l-3 7M33 47l-3 7M44 47l-3 7"/></svg>`,
    telemetry:`<svg ${common}><rect x="10" y="13" width="44" height="34" rx="4"/><path d="M16 37l8-9 7 7 8-14 9 10"/><path d="M25 53h14"/></svg>`,
    engine:`<svg ${common}><path d="M12 29h9l6-9h20l5 9v19H17l-5-7z"/><path d="M25 20v-7h12v7M22 31h8v8h-8M37 29h9M8 34h4M52 34h4"/></svg>`,
    turbo:`<svg ${common}><circle cx="32" cy="32" r="20"/><circle cx="32" cy="32" r="5"/><path d="M32 12c6 7 7 13 0 20M52 32c-7 6-13 7-20 0M32 52c-6-7-7-13 0-20M12 32c7-6 13-7 20 0"/></svg>`,
    mgu:`<svg ${common}><circle cx="32" cy="32" r="20"/><path d="M20 32h8l-4 9 20-17h-8l4-8-20 16z"/></svg>`,
    battery:`<svg ${common}><rect x="15" y="17" width="34" height="34" rx="4"/><path d="M25 12h14v5M33 23v20M23 33h20"/></svg>`,
    electronics:`<svg ${common}><rect x="12" y="15" width="40" height="34" rx="5"/><path d="M20 23h8v8h-8zM36 23h8v8h-8zM20 37h24M9 22h3M9 32h3M9 42h3M52 22h3M52 32h3M52 42h3"/></svg>`,
    gearbox:`<svg ${common}><circle cx="24" cy="32" r="11"/><circle cx="41" cy="26" r="8"/><circle cx="42" cy="44" r="7"/><path d="M24 16v5M24 43v5M8 32h5M35 32h5M37 18l2 3M48 31l-3 2M36 40l2 2"/></svg>`,
    driveshaft:`<svg ${common}><circle cx="14" cy="32" r="8"/><circle cx="50" cy="32" r="8"/><path d="M22 32h20M27 25l10 14M37 25L27 39"/></svg>`,
    clutch:`<svg ${common}><circle cx="32" cy="32" r="21"/><circle cx="32" cy="32" r="13"/><circle cx="32" cy="32" r="5"/><path d="M32 11v8M32 45v8M11 32h8M45 32h8"/></svg>`,
    suspension:`<svg ${common}><path d="M13 18h38M13 46h38M20 18l11 14-11 14M44 18L33 32l11 14"/><circle cx="14" cy="32" r="5"/><circle cx="50" cy="32" r="5"/></svg>`,
    rearsusp:`<svg ${common}><path d="M12 20h40M15 45h34M20 20l8 12-8 13M44 20l-8 12 8 13"/><circle cx="18" cy="50" r="5"/><circle cx="46" cy="50" r="5"/></svg>`,
    steeringwheel:`<svg ${common}><circle cx="32" cy="32" r="22"/><path d="M18 29h28M32 29v20M19 29l-5-9M45 29l5-9"/><circle cx="32" cy="32" r="7"/></svg>`,
    steering:`<svg ${common}><path d="M12 20h40M32 20v14M19 46l13-12 13 12"/><circle cx="19" cy="48" r="5"/><circle cx="45" cy="48" r="5"/></svg>`,
    frontwing:`<svg ${common}><path d="M9 42h46M15 42l7-19h20l7 19M17 32h30M22 23l-4-8M42 23l4-8"/></svg>`,
    rearwing:`<svg ${common}><path d="M11 19h42v10H11zM17 29v23M47 29v23M12 49h40"/><path d="M25 35h14"/></svg>`,
    floor:`<svg ${common}><path d="M10 45h44l-7-26H17z"/><path d="M19 36h26M24 27h16"/></svg>`,
    diffuser:`<svg ${common}><path d="M11 45h42l-7-24H18z"/><path d="M21 42l4-18M32 42V22M43 42l-4-18"/></svg>`,
    sidepods:`<svg ${common}><path d="M12 24h13l7 8-7 8H12zM52 24H39l-7 8 7 8h13z"/><path d="M25 32h14"/></svg>`,
    beamwing:`<svg ${common}><path d="M11 24h42M14 34h36M18 24v18M46 24v18"/></svg>`,
    enginecover:`<svg ${common}><path d="M12 44l8-23h18l14 23z"/><path d="M31 21l9-10 3 33"/></svg>`,
    radiator:`<svg ${common}><rect x="13" y="16" width="38" height="32" rx="4"/><path d="M20 20v24M27 20v24M34 20v24M41 20v24M48 20v24"/></svg>`,
    brakes:`<svg ${common}><circle cx="32" cy="32" r="21"/><circle cx="32" cy="32" r="10"/><path d="M47 20h8v24h-8"/><path d="M32 11v8M32 45v8"/></svg>`,
    wheels:`<svg ${common}><circle cx="32" cy="32" r="21"/><circle cx="32" cy="32" r="7"/><path d="M32 25V11M37 28l12-8M39 34l13 5M35 38l6 13M29 38l-6 13M25 34l-13 5M27 28l-12-8"/></svg>`,
    ecu:`<svg ${common}><rect x="13" y="14" width="38" height="36" rx="5"/><path d="M21 23h22M21 31h12M21 39h18M9 20h4M9 31h4M9 42h4M51 20h4M51 31h4M51 42h4"/></svg>`,
    seat:`<svg ${common}><path d="M23 12v24c0 8 5 14 13 14h11"/><path d="M23 28h17l7 20M21 13h14"/></svg>`,
    pedals:`<svg ${common}><path d="M20 15v31M44 15v31"/><rect x="13" y="37" width="14" height="15" rx="3"/><rect x="37" y="33" width="14" height="19" rx="3"/></svg>`,
    crash:`<svg ${common}><path d="M32 9l19 8v13c0 12-7 20-19 25-12-5-19-13-19-25V17z"/><path d="M23 31l6 6 13-14"/></svg>`,
    monocoque:`<svg ${common}><path d="M12 42l7-22h28l6 22-11 7H22z"/><path d="M25 20l4 15h8l3-15M23 36h18"/></svg>`,
  };
  return icons[name] || icons.bolt;
}

function componentsForCategory(category){
  return components.filter(c => c.categories.includes(category));
}
function categoryProgress(player, category){
  const list = componentsForCategory(category);
  const installed = list.filter(c => player.components.includes(c.id)).length;
  return {installed, total:list.length, complete:installed===list.length, any:installed>0};
}
function completedSystems(player){
  return CATEGORY_ORDER.filter(cat => categoryProgress(player,cat).complete).length;
}
function systemColor(player, category){
  const s = categoryProgress(player, category);
  if(s.complete) return '#15958f';
  if(s.any) return '#f5cd67';
  return '#d8d4c8';
}

function carSvg(player){
  const c = cat => systemColor(player,cat);
  return `<svg viewBox="0 0 600 230" fill="none" stroke="#17343d" stroke-width="6" stroke-linejoin="round" aria-hidden="true">
    <path d="M45 151h72l41-47h144l52-34h82l33 34h69l37 48-35 27H88z" fill="${c('chassis')}"/>
    <path d="M198 104l30-54h96l31 54" fill="${c('power')}"/>
    <path d="M405 79h98v20h-79z" fill="${c('aero')}"/>
    <path d="M48 151H14v19h97" fill="${c('aero')}"/>
    <path d="M120 162h370l18 17H92z" fill="${c('aero')}"/>
    <rect x="325" y="124" width="59" height="39" rx="8" fill="${c('electronics')}"/>
    <rect x="257" y="130" width="55" height="34" rx="7" fill="${c('transmission')}"/>
    <rect x="208" y="118" width="35" height="42" rx="6" fill="${c('cooling')}"/>
    <path d="M137 150l34 31M464 148l-30 33" stroke="${c('suspension')}" stroke-width="14"/>
    <circle cx="147" cy="178" r="39" fill="${c('wheels')}"/><circle cx="147" cy="178" r="17" fill="#f7efdf"/>
    <circle cx="463" cy="178" r="39" fill="${c('wheels')}"/><circle cx="463" cy="178" r="17" fill="#f7efdf"/>
    <circle cx="147" cy="178" r="8" fill="${c('braking')}"/><circle cx="463" cy="178" r="8" fill="${c('braking')}"/>
    <path d="M269 89h44l16 28h-68z" fill="${c('cockpit')}"/>
  </svg>`;
}

function renderBoard(){
  [...board.querySelectorAll('.space')].forEach(n=>n.remove());
  spaces.forEach((s,i)=>{
    const pos = gridPosition(i);
    const el = document.createElement('div');
    el.className = `space ${[0,8,16,24].includes(i)?'corner':''} ${['event','radio','fine','penalty','shop','pit','start'].includes(s.type)?'special':''}`;
    el.style.gridRow = pos.row;
    el.style.gridColumn = pos.col;
    el.style.setProperty('--group', GROUP_COLORS[s.group] || '#ccc');
    el.dataset.index = i;
    el.innerHTML = `<div class="band"></div><div class="icon-wrap">${icon(s.icon, i)}</div><div class="space-name">${s.name}</div>${s.price?`<div class="space-price">${s.price} cr</div>`:''}`;
    el.addEventListener('click', ()=>inspectSpace(i));
    board.appendChild(el);
  });
  renderTokensAndOwnership();
}

function renderTokensAndOwnership(){
  document.querySelectorAll('.token').forEach(t=>t.remove());
  document.querySelectorAll('.space').forEach((el,i)=>{
    el.classList.remove('owned','current-space');
    el.style.removeProperty('--owner-color');
    const owner = players.findIndex(p=>p.properties.includes(i));
    if(owner>=0){ el.classList.add('owned'); el.style.setProperty('--owner-color', players[owner].color); }
    if(players[currentPlayer].position === i) el.classList.add('current-space');
  });
  players.forEach((p,pi)=>{
    const spaceEl = document.querySelector(`.space[data-index="${p.position}"]`);
    if(spaceEl){
      const token = document.createElement('div');
      token.className=`token p${pi}`;
      token.textContent=p.initials;
      token.style.background=p.color;
      token.title=p.name;
      spaceEl.appendChild(token);
    }
  });
}

function renderPlayers(){
  playersPanel.style.setProperty('--player-count', players.length);
  playersPanel.innerHTML = players.map((p,i)=>{
    const score=scorePlayer(p).total;
    const lapNow=Math.min(targetLaps, p.completedLaps+1);
    const status=p.finished?'chequered flag':`${i===currentPlayer?'current driver':`P${i+1} • waiting`} • Lap ${lapNow}/${targetLaps}`;
    return `
    <div class="player-card ${i===currentPlayer?'active':''} ${p.finished?'finished':''}" style="--player-color:${p.color}">
      <div class="player-top">
        <div class="avatar">${p.initials}</div>
        <div class="player-copy"><div class="player-name">${p.name}</div><div class="player-status">${status}</div></div>
      </div>
      <div class="player-stats">
        <div class="player-stat"><span>Credits</span><strong>${p.credits}</strong></div>
        <div class="player-stat"><span>Assets</span><strong>${p.properties.length}</strong></div>
        <div class="player-stat"><span>Parts</span><strong>${p.components.length}/${components.length}</strong></div>
        <div class="player-stat"><span>Score</span><strong>${score}</strong></div>
      </div>
    </div>`;
  }).join('');
}

function renderSummary(){
  const p = players[currentPlayer];
  const perf = componentPerformance(p);
  const cost = componentCost(p);
  const efficiency = cost ? (perf/cost).toFixed(2) : '—';
  document.getElementById('carVisual').innerHTML = carSvg(p);
  document.getElementById('buildCount').textContent = `${p.components.length} / ${components.length}`;
  document.getElementById('buildPerformance').textContent = perf;
  document.getElementById('buildEfficiency').textContent = efficiency;
  turnLabel.textContent = finalRoundActive ? 'FINAL ROUND' : `Turn ${turnCount}`;
  const currentLap=Math.min(targetLaps, p.completedLaps+1);
  lapLabel.textContent = p.finished ? 'Finished' : `Lap ${currentLap} / ${targetLaps}`;
  const raceProgress=Math.min(1,(p.completedLaps + (p.position/spaces.length))/targetLaps);
  progressFill.style.width = `${raceProgress*100}%`;
  document.getElementById('seasonCounter').textContent = `${targetLaps} LAPS`;
}

function renderGarageSnapshot(){
  const p=players[currentPlayer];
  miniGarageTitle.textContent=`${p.name}'s car`;
  miniCarVisual.innerHTML=carSvg(p);
  miniBuildCount.textContent=`${p.components.length}/${components.length}`;
  miniSystems.textContent=`${completedSystems(p)}/10`;
  miniPerformance.textContent=componentPerformance(p);
}

function renderLog(){
  logList.innerHTML = logs.slice(-6).reverse().map(l=>`<div class="log-item"><span class="log-dot"></span><span>${l}</span></div>`).join('') || `<div class="log-item"><span class="log-dot"></span><span>Radio check complete. Ready to race.</span></div>`;
}
function log(msg){ logs.push(msg); renderLog(); }

function setAction(title, text, buttons=[], eyebrow='YOUR TURN'){
  actionEyebrow.textContent = eyebrow;
  actionTitle.textContent = title;
  actionText.textContent = text;
  actionButtons.innerHTML='';
  buttons.forEach(b=>{
    const btn = document.createElement('button');
    btn.className = b.kind==='secondary'?'secondary-btn':b.kind==='danger'?'danger-btn':'primary-btn';
    btn.textContent=b.label; btn.disabled=!!b.disabled; btn.addEventListener('click', b.onClick);
    actionButtons.appendChild(btn);
  });
}

function readyAction(){
  const p=players[currentPlayer];
  if(p.skip>0){
    p.skip--; log(`${p.name} serves a stewards' penalty and misses the turn.`); endTurn(); return;
  }
  waitingForAction=false;
  setAction('Ready on the grid?', 'Roll the die, move clockwise and react to the space you land on. Use Garage anytime to inspect your build.', [
    {label:'Roll die', onClick:rollDie},
    {label:'Garage', kind:'secondary', onClick:openGarage}
  ]);
  diceFace.textContent='●';
}

async function rollDie(){
  if(moveLocked || waitingForAction || gameEnded) return;
  moveLocked=true;
  const roll = Math.floor(Math.random()*6)+1;
  diceFace.textContent = ['⚀','⚁','⚂','⚃','⚄','⚅'][roll-1];
  setAction(`You rolled ${roll}`, 'Moving around the circuit…', [], 'LIGHTS OUT');
  const p=players[currentPlayer];
  let reachedFlag=false;
  for(let s=0;s<roll;s++){
    const prev=p.position;
    p.position=(p.position+1)%spaces.length;
    if(p.position===0 && prev!==0){
      p.completedLaps++;
      p.lap=Math.min(targetLaps,p.completedLaps+1);
      p.credits+=20;
      log(`${p.name} completes lap ${p.completedLaps}/${targetLaps} and collects 20 sponsorship credits.`);
      if(p.completedLaps>=targetLaps){
        p.finished=true;
        reachedFlag=true;
        if(!finalRoundActive){
          finalRoundActive=true;
          chequeredBy=currentPlayer;
          log(`CHEQUERED FLAG: ${p.name} reaches the ${targetLaps}-lap target. The current round will be completed before scoring.`);
        } else {
          log(`${p.name} also reaches the chequered flag before the final round closes.`);
        }
      }
    }
    renderTokensAndOwnership(); renderPlayers(); renderSummary();
    await new Promise(r=>setTimeout(r,130));
    if(reachedFlag) break;
  }
  moveLocked=false;
  if(reachedFlag){
    refreshAll();
    setAction('Chequered flag!', `${p.name} has completed ${targetLaps} lap${targetLaps===1?'':'s'}. Finish the current player round so everyone gets an equal number of turns, then the championship score is calculated.`, [{label:'Finish turn', onClick:endTurn}], 'FINAL ROUND');
    return;
  }
  resolveSpace(p.position);
}

function resolveSpace(index){
  const s=spaces[index], p=players[currentPlayer];
  log(`${p.name} lands on ${s.name}.`);
  const owner=players.findIndex(x=>x.properties.includes(index));
  if(['circuit','team','supplier'].includes(s.type)){
    if(owner===-1){
      waitingForAction=true;
      setAction(`Acquire ${s.name}?`, `${s.type==='circuit'?'Circuit':'Asset'} cost: ${s.price} credits. ${s.fee?`Opponents pay ${s.fee} when they land here.`:''}`, [
        {label:`Buy • ${s.price} cr`, disabled:p.credits<s.price, onClick:()=>buySpace(index)},
        {label:'Pass', kind:'secondary', onClick:()=>{waitingForAction=false; endTurn();}}
      ], 'SPONSORSHIP DECISION');
    } else if(owner===currentPlayer){
      setAction('Home advantage', `You already own ${s.name}. No payment due.`, [{label:'End turn', onClick:endTurn}], 'OWNED ASSET');
    } else {
      const fee=s.fee||8; transferCredits(currentPlayer,owner,fee);
      setAction('Performance fee paid', `${players[owner].name} owns ${s.name}. You pay ${fee} credits.`, [{label:'End turn', onClick:endTurn}], 'RIVAL ASSET');
    }
  } else if(s.type==='start'){
    setAction('Season start', 'Fresh sponsorship, fresh strategy. Check your Garage before committing the next credits.', [
      {label:'Garage', onClick:openGarage}, {label:'End turn', kind:'secondary', onClick:endTurn}
    ]);
  } else if(s.type==='fine'){
    p.credits=Math.max(0,p.credits-s.amount); log(`${p.name} pays ${s.amount} credits in FIA fines.`); refreshAll();
    setAction('FIA fine', `A technical infringement costs ${s.amount} credits.`, [{label:'End turn', onClick:endTurn}], 'PENALTY');
  } else if(s.type==='penalty'){
    p.skip=1; setAction('Grid drop', 'You lose your next turn while the stewards review the incident.', [{label:'End turn', onClick:endTurn}], 'STEWARDS');
  } else if(s.type==='pit'){
    p.credits+=15; log(`${p.name} earns a 15-credit pit stop bonus.`); refreshAll();
    setAction('Perfect pit stop', 'Clean execution earns 15 bonus credits. This is a good moment to inspect the car.', [
      {label:'Open Garage', onClick:openGarage}, {label:'End turn', kind:'secondary', onClick:endTurn}
    ], 'PIT LANE');
  } else if(s.type==='shop'){
    setAction('Component store', 'Choose a system category and add individual F1 parts from the full catalog.', [
      {label:'Open shop', onClick:()=>openShop(true)},
      {label:'Skip', kind:'secondary', onClick:endTurn}
    ], 'BUILD PHASE');
  } else if(s.type==='event'){
    drawEvent(raceEvents, 'RACE EVENT');
  } else if(s.type==='radio'){
    drawEvent(radioEvents, 'TEAM RADIO');
  }
  refreshAll();
}

function buySpace(index){
  const p=players[currentPlayer], s=spaces[index];
  if(p.credits < s.price) return;
  p.credits -= s.price; p.properties.push(index); waitingForAction=false;
  log(`${p.name} acquires ${s.name} for ${s.price} credits.`);
  refreshAll();
  setAction(`${s.name} acquired`, `${s.type==='team'?'Team synergy unlocked: '+s.synergy+'.':'This asset now generates performance fees.'}`, [{label:'End turn', onClick:endTurn}], 'DEAL COMPLETE');
}

function transferCredits(from,to,amount){
  const paid=Math.min(players[from].credits,amount); players[from].credits-=paid; players[to].credits+=paid;
  log(`${players[from].name} pays ${paid} credits to ${players[to].name}.`); refreshAll();
}

function drawEvent(deck, label){
  const p=players[currentPlayer], e=deck[Math.floor(Math.random()*deck.length)];
  let delta=e.delta||0;
  if(e.conditional==='tyres'){
    const ownsTyre = p.properties.some(i=>spaces[i].discount==='tyres');
    delta=ownsTyre?10:-5;
  }
  if(e.conditionalComponent){
    delta=p.components.includes(e.conditionalComponent)?e.success:e.fail;
  }
  p.credits=Math.max(0,p.credits+delta);
  if(e.skip) p.skip+=e.skip;
  log(`${label}: ${e.title}. ${delta>0?'+':''}${delta} credits${e.skip?' + skip next turn':''}.`);
  refreshAll();
  showEventModal(e, label, delta);
}

function showEventModal(e,label,delta){
  modalContent.className='modal event-card-modal';
  modalContent.innerHTML=`
    <div class="eyebrow">${label}</div>
    <div class="event-icon">${icon(e.icon)}</div>
    <h2>${e.title}</h2><p>${e.text}</p>
    <p><strong>${delta>0?'+':''}${delta} credits${e.skip?' • next turn skipped':''}</strong></p>
    <button class="primary-btn" id="eventContinue">Continue</button>`;
  openModal();
  document.getElementById('eventContinue').onclick=()=>{closeModal(); endTurn();};
}

function endTurn(){
  if(moveLocked || gameEnded) return;
  const closingRound=currentPlayer===players.length-1;
  if(finalRoundActive && closingRound){
    endGame();
    return;
  }
  currentPlayer=(currentPlayer+1)%players.length;
  if(currentPlayer===0) turnCount++;
  refreshAll();
  readyAction();
}

function componentDiscount(p, c){
  let d=0;
  p.properties.forEach(i=>{
    const s=spaces[i];
    if(s.discount==='tyres' && c.categories.includes('wheels')) d+=4;
    if(s.discount==='power' && (c.categories.includes('power') || c.categories.includes('cooling'))) d+=4;
  });
  return Math.min(d,8);
}
function componentPerformance(p){
  let total=p.components.reduce((sum,id)=>sum+(components.find(c=>c.id===id)?.perf||0),0);
  const synergies=p.properties.map(i=>spaces[i].synergy).filter(Boolean);
  p.components.forEach(id=>{
    const c=components.find(x=>x.id===id); if(c && synergies.includes(c.tag)) total+=2;
  });
  total += completedSystems(p)*5;
  return total;
}
function componentCost(p){ return p.components.reduce((sum,id)=>sum+(components.find(c=>c.id===id)?.cost||0),0); }
function propertyValue(p){ return p.properties.reduce((sum,i)=>sum+(spaces[i]?.price||0),0); }
function raceProgressValue(p){ return Math.min(1,(p.completedLaps + (p.position/spaces.length))/Math.max(1,targetLaps)); }
function scorePlayer(p){
  const performance=componentPerformance(p);
  const componentValue=componentCost(p);
  const portfolioValue=propertyValue(p);
  const netWorth=p.credits+portfolioValue+componentValue;
  const systems=completedSystems(p);
  const efficiency=componentValue?performance/componentValue:0;
  const performancePoints=performance*3;
  const efficiencyPoints=Math.round(Math.min(2,efficiency)*25);
  const progressPoints=Math.round(raceProgressValue(p)*50);
  const total=netWorth+performancePoints+efficiencyPoints+progressPoints;
  return {performance,componentValue,portfolioValue,netWorth,systems,efficiency,performancePoints,efficiencyPoints,progressPoints,total};
}

function finalStandings(){
  return players.map((p,index)=>({player:p,index,score:scorePlayer(p)})).sort((a,b)=>
    b.score.total-a.score.total ||
    b.score.performance-a.score.performance ||
    b.score.netWorth-a.score.netWorth ||
    raceProgressValue(b.player)-raceProgressValue(a.player)
  );
}

function endGame(){
  if(gameEnded) return;
  gameEnded=true;
  moveLocked=false; waitingForAction=false;
  closeModal();
  const standings=finalStandings();
  const winner=standings[0];
  const trigger=chequeredBy!==null?players[chequeredBy]:null;
  endScreenContent.innerHTML=`
    <div class="results-topbar">
      <div><div class="eyebrow">CHEQUERED FLAG • FINAL RESULTS</div><h1>Championship complete</h1></div>
      <div class="results-race-meta"><strong>${targetLaps}</strong><span>lap${targetLaps===1?'':'s'}</span><strong>${turnCount}</strong><span>round${turnCount===1?'':'s'}</span></div>
    </div>
    <div class="results-hero-grid">
      <section class="champion-card" style="--champion-color:${winner.player.color}">
        <div class="champion-copy"><div class="eyebrow">CHAMPION</div><div class="champion-name">${winner.player.name}</div><div class="champion-score">${winner.score.total}<span> pts</span></div><p>${winner.score.performance} car performance • ${winner.player.properties.length} board assets • ${winner.player.components.length} installed parts</p></div>
        <div class="champion-car">${carSvg(winner.player)}</div>
      </section>
      <section class="formula-card">
        <div class="eyebrow">HOW THE SCORE WORKS</div>
        <h3>Winning rewards the whole trade-off.</h3>
        <div class="formula-grid">
          <div><span>Net worth</span><strong>Credits + all asset values</strong></div>
          <div><span>Car</span><strong>Performance × 3</strong></div>
          <div><span>Systems</span><strong>Completed systems feed performance</strong></div>
          <div><span>Efficiency</span><strong>Performance ÷ component cost</strong></div>
          <div><span>Race progress</span><strong>Up to 50 pts</strong></div>
        </div>
        <p>${trigger?`${trigger.name} triggered the chequered flag. `:''}The round then finished so every player received the same number of turns.</p>
      </section>
    </div>
    <div class="classification-head"><div><div class="eyebrow">FINAL CLASSIFICATION</div><strong>Score breakdown</strong></div><span>Higher total wins • ties: performance → net worth → progress</span></div>
    <div class="classification-list">
      ${standings.map((entry,rank)=>{
        const p=entry.player,s=entry.score;
        return `<div class="classification-row ${rank===0?'winner-row':''}" style="--row-color:${p.color}">
          <div class="rank-badge">${rank+1}</div>
          <div class="result-driver"><span class="result-avatar" style="background:${p.color}">${p.initials}</span><div><strong>${p.name}</strong><span>${Math.round(raceProgressValue(p)*100)}% race • ${p.properties.length} assets • ${p.components.length} parts</span></div></div>
          <div class="result-metric"><span>Net worth</span><strong>${s.netWorth}</strong></div>
          <div class="result-metric"><span>Performance</span><strong>${s.performancePoints}</strong></div>
          <div class="result-metric"><span>Systems</span><strong>${s.systems}/10</strong></div>
          <div class="result-metric"><span>Efficiency</span><strong>${s.efficiencyPoints}</strong></div>
          <div class="result-metric"><span>Progress</span><strong>${s.progressPoints}</strong></div>
          <div class="result-total"><span>Total</span><strong>${s.total}</strong></div>
        </div>`;
      }).join('')}
    </div>
    <div class="results-actions">
      <button class="primary-btn" id="raceAgainBtn">Race again • same grid</button>
      <button class="secondary-btn" id="newSetupResultsBtn">Change players & laps</button>
    </div>`;
  endScreen.classList.remove('hidden');
  document.getElementById('raceAgainBtn').onclick=()=>{endScreen.classList.add('hidden'); gameStarted=true; resetGame();};
  document.getElementById('newSetupResultsBtn').onclick=()=>{endScreen.classList.add('hidden'); gameStarted=false; showPlayerSetup();};
}

function categoryTabs(active, player, mode){
  return CATEGORY_ORDER.map(cat=>{
    const progress=categoryProgress(player,cat);
    return `<button class="category-tab ${cat===active?'active':''}" data-${mode}-category="${cat}">${CATEGORY_META[cat].short}<span class="count">${progress.installed}/${progress.total}</span></button>`;
  }).join('');
}

function openShop(fromLanding=false){
  const p=players[currentPlayer];
  const list=componentsForCategory(activeShopCategory);
  modalContent.className='modal';
  modalContent.innerHTML=`
    <div class="modal-head"><div><div class="eyebrow">COMPONENT SHOP • ${p.name.toUpperCase()}</div><h2 class="modal-title">Build by system</h2></div><button class="close-btn" id="shopClose">×</button></div>
    <div class="catalog-toolbar"><div class="category-tabs">${categoryTabs(activeShopCategory,p,'shop')}</div><div class="catalog-credit"><span>Available credits</span><strong>${p.credits} cr</strong></div></div>
    <div class="shop-grid">${list.map(c=>{
      const owned=p.components.includes(c.id); const discount=componentDiscount(p,c); const price=Math.max(4,c.cost-discount);
      return `<div class="component-card ${owned?'owned':'missing'}"><div class="component-top"><div class="component-icon">${icon(c.icon)}</div><span class="status-chip ${owned?'installed':''}">${owned?'Installed':'Available'}</span></div><h3>${c.name}</h3><p>${c.desc}</p><div class="component-meta"><div><strong>${price} cr</strong><div class="tag">+${c.perf} perf${discount?` • -${discount} deal`:''}</div></div><div class="card-actions"><button class="spec-small" data-spec="${c.id}">Specs</button><button class="buy-small" data-component="${c.id}" ${owned||p.credits<price?'disabled':''}>${owned?'Owned':'Buy'}</button></div></div></div>`;
    }).join('')}</div>`;
  openModal();
  document.getElementById('shopClose').onclick=()=>{closeModal(); if(fromLanding) endTurn();};
  modalContent.querySelectorAll('[data-shop-category]').forEach(btn=>btn.addEventListener('click',()=>{activeShopCategory=btn.dataset.shopCategory;openShop(fromLanding);}));
  modalContent.querySelectorAll('[data-spec]').forEach(btn=>btn.addEventListener('click',()=>{
    const c=components.find(x=>x.id===btn.dataset.spec); openPartDetail(c,()=>openShop(fromLanding));
  }));
  modalContent.querySelectorAll('[data-component]').forEach(btn=>btn.addEventListener('click',()=>{
    const c=components.find(x=>x.id===btn.dataset.component); const price=Math.max(4,c.cost-componentDiscount(p,c));
    if(p.credits>=price&&!p.components.includes(c.id)){
      p.credits-=price; p.components.push(c.id); log(`${p.name} buys ${c.name} for ${price} credits.`); refreshAll(); openShop(fromLanding);
    }
  }));
}

function openGarage(){
  const p=players[currentPlayer], perf=componentPerformance(p), cost=componentCost(p), eff=cost?(perf/cost).toFixed(2):'—';
  const list=componentsForCategory(activeGarageCategory);
  const system=categoryProgress(p,activeGarageCategory);
  modalContent.className='modal';
  modalContent.innerHTML=`
    <div class="modal-head"><div><div class="eyebrow">${p.name.toUpperCase()} • GARAGE</div><h2 class="modal-title">Your car build</h2></div><button class="close-btn" id="garageClose">×</button></div>
    <div class="garage-summary">
      <div class="garage-car">${carSvg(p)}</div>
      <div class="garage-score-grid">
        <div class="garage-score"><span>Installed parts</span><strong>${p.components.length}/${components.length}</strong></div>
        <div class="garage-score"><span>Systems complete</span><strong>${completedSystems(p)}/10</strong></div>
        <div class="garage-score"><span>Performance</span><strong>${perf}</strong></div>
        <div class="garage-score"><span>Efficiency</span><strong>${eff}</strong></div>
        <div class="garage-score projected-score"><span>Projected championship score</span><strong>${scorePlayer(p).total} pts</strong></div>
        <div class="garage-actions"><button class="primary-btn" id="garageShop">Open shop</button><button class="secondary-btn" id="garageFitCheck">Fit-check summary</button></div>
      </div>
    </div>
    <div class="catalog-toolbar"><div class="category-tabs">${categoryTabs(activeGarageCategory,p,'garage')}</div><div class="catalog-credit"><span>${CATEGORY_META[activeGarageCategory].label}</span><strong>${system.installed}/${system.total}</strong></div></div>
    <div class="garage-parts-grid">${list.map(c=>{
      const owned=p.components.includes(c.id);
      return `<div class="component-card ${owned?'owned':'missing'}"><div class="component-top"><div class="component-icon">${icon(c.icon)}</div><span class="status-chip ${owned?'installed':''}">${owned?'Installed':'Missing'}</span></div><h3>${c.name}</h3><p>${c.desc}</p><div class="component-meta"><div><strong>${c.perf} perf</strong><div class="tag">${c.variants.length} spec${c.variants.length>1?'s':''}</div></div><button class="spec-small" data-garage-spec="${c.id}">View specs</button></div></div>`;
    }).join('')}</div>`;
  openModal();
  document.getElementById('garageClose').onclick=closeModal;
  document.getElementById('garageShop').onclick=()=>{activeShopCategory=activeGarageCategory;openShop(false);};
  document.getElementById('garageFitCheck').onclick=showAssembly;
  modalContent.querySelectorAll('[data-garage-category]').forEach(btn=>btn.addEventListener('click',()=>{activeGarageCategory=btn.dataset.garageCategory;openGarage();}));
  modalContent.querySelectorAll('[data-garage-spec]').forEach(btn=>btn.addEventListener('click',()=>{
    const c=components.find(x=>x.id===btn.dataset.garageSpec); openPartDetail(c,openGarage);
  }));
}

function openPartDetail(c, backFn){
  const p=players[currentPlayer], owned=p.components.includes(c.id);
  modalContent.className='modal part-detail';
  modalContent.innerHTML=`
    <div class="modal-head"><div><div class="eyebrow">PART SPECS • ${c.categories.map(x=>CATEGORY_META[x].label).join(' / ')}</div><h2 class="modal-title">${c.name}</h2></div><button class="close-btn" id="detailClose">×</button></div>
    <div class="part-detail-grid">
      <div class="part-detail-hero">${icon(c.icon)}</div>
      <div class="part-detail-copy"><div class="status-chip ${owned?'installed':''}" style="display:inline-block">${owned?'Installed in your car':'Not installed'}</div><p>${c.desc}</p><div class="eyebrow" style="margin-bottom:7px">VARIANTS / ERAS FROM YOUR RESEARCH</div><div class="variant-list">${c.variants.map(v=>`<div class="variant-chip">${v}</div>`).join('')}</div></div>
    </div>
    <div style="display:flex;justify-content:flex-end;gap:7px;margin-top:10px"><button class="secondary-btn" id="detailBack">Back</button></div>`;
  openModal();
  document.getElementById('detailClose').onclick=closeModal;
  document.getElementById('detailBack').onclick=backFn;
}

function openHowTo(){
  modalContent.className='modal';
  modalContent.innerHTML=`
    <div class="modal-head"><div><div class="eyebrow">HOW TO PLAY</div><h2 class="modal-title">Turn budget into lap time</h2></div><button class="close-btn" id="rulesClose">×</button></div>
    <div class="rules-grid">
      <div class="rules-steps"><div class="step-grid">
        ${[
          ['Choose drivers','Start with 2, 3 or 4 players on one PC and give every driver a name.'],
          ['Set race length','Choose 1–10 laps before the race. Three laps is the recommended default.'],
          ['Roll & move','On your turn, roll the die and move clockwise. Keyboard: R or Space.'],
          ['Acquire assets','Buy circuits, teams and suppliers to generate income, discounts and synergies.'],
          ['Pay rivals','Landing on a rival asset means paying its performance fee.'],
          ['Build by category','The shop now contains the full F1-part catalog across 10 systems.'],
          ['Use your Garage','Press G or click Garage to inspect the car, missing parts, system completion and specs.'],
          ['Exploit synergies','Team ownership boosts matching parts; suppliers discount tyre and power-related systems.'],
          ['Complete systems','Completing every part in a category gives a +5 performance system bonus.'],
          ['Reach the chequered flag','Passing Season Start completes a lap and gives +20 credits. The first driver to hit the target triggers the final round; finish that round so everyone gets equal turns.']
        ].map((x,i)=>`<div class="rule-step"><div class="rule-num">${i+1}</div><div><h3>${x[0]}</h3><p>${x[1]}</p></div></div>`).join('')}
      </div></div>
      <div class="legend-box"><div class="eyebrow" style="margin-bottom:8px">BOARD KEY</div><div class="legend-grid">
        ${[
          ['#ee9b4f','Grand Prix circuits'],['#43494b','F1 teams / constructors'],['#79a86d','Tyre / fuel partners'],['#efc967','Race events'],['#6fa5bf','Team radio'],['#dc715f','FIA fines / penalties'],['#ad88b5','Component store'],['#15958f','Pit stop bonus']
        ].map(x=>`<div class="legend-item"><span class="legend-swatch" style="background:${x[0]}"></span>${x[1]}</div>`).join('')}
      </div><div class="objective-box"><strong>Winning:</strong> final score combines net worth (credits + circuits/teams/suppliers + component value), car performance, completed systems, efficiency and race progress. This means hoarding cash alone is not enough.</div><div class="objective-box"><strong>Garage colors:</strong> grey = untouched system, yellow = partially built, teal = complete system. The catalog contains ${components.length} unique parts. The Steering Wheel is shared by two PDF categories but purchased once.</div><div class="objective-box"><strong>PC shortcuts:</strong> R / Space = roll, G = Garage, S = Shop, H = How to Play, Esc = close overlay.</div></div>
    </div>`;
  openModal(); document.getElementById('rulesClose').onclick=closeModal;
}

function showAssembly(){
  const p=players[currentPlayer], perf=componentPerformance(p), cost=componentCost(p), eff=cost?(perf/cost).toFixed(2):'—';
  const synergies=p.properties.map(i=>spaces[i].synergy).filter(Boolean);
  modalContent.className='modal';
  modalContent.innerHTML=`<div class="modal-head"><div><div class="eyebrow">GARAGE FIT CHECK</div><h2 class="modal-title">${p.name}'s assembly summary</h2></div><button class="close-btn" id="assemblyClose">×</button></div>
  <div class="assembly-grid"><div class="assembly-car">${carSvg(p)}</div><div class="score-stack">
    <div class="score-row"><span>Installed components</span><strong>${p.components.length}/${components.length}</strong></div>
    <div class="score-row"><span>Completed systems</span><strong>${completedSystems(p)}/10</strong></div>
    <div class="score-row"><span>Base + bonuses</span><strong>${perf}</strong></div>
    <div class="score-row"><span>Component investment</span><strong>${cost} cr</strong></div>
    <div class="score-row"><span>Efficiency score</span><strong>${eff}</strong></div>
    <div class="score-row"><span>Team synergies</span><strong>${synergies.length?synergies.join(', '):'none yet'}</strong></div>
    <button class="primary-btn" id="assemblyGarage">Back to Garage</button>
  </div></div>`;
  openModal(); document.getElementById('assemblyClose').onclick=closeModal; document.getElementById('assemblyGarage').onclick=openGarage;
}

function inspectSpace(i){
  const s=spaces[i], owner=players.findIndex(p=>p.properties.includes(i));
  let text='';
  if(['circuit','team','supplier'].includes(s.type)) text=`${s.price} credits to acquire • ${s.fee} performance fee${owner>=0?` • owned by ${players[owner].name}`:''}`;
  else if(s.type==='fine') text=`Pay ${s.amount} credits.`;
  else if(s.type==='event') text='Draw a Race Event card.';
  else if(s.type==='radio') text='Draw a Team Radio card.';
  else if(s.type==='shop') text='Access the full Component Shop by category.';
  else if(s.type==='pit') text='Collect a 15-credit bonus and inspect the Garage.';
  else if(s.type==='penalty') text='Lose your next turn.';
  else text='Pass or land here to begin a new lap.';
  setAction(s.name, text, waitingForAction?[]:[{label:'Back to turn', kind:'secondary', onClick:readyAction}], 'SPACE INSPECTOR');
}

function openModal(){ modalOverlay.classList.remove('hidden'); }
function closeModal(){ modalOverlay.classList.add('hidden'); }
modalOverlay.addEventListener('click',e=>{if(e.target===modalOverlay) closeModal();});

function refreshAll(){ renderTokensAndOwnership(); renderPlayers(); renderSummary(); renderGarageSnapshot(); renderLog(); }

function resetGame(){
  players.forEach((p,i)=>{
    p.initials=(p.name || `D${i+1}`).charAt(0).toUpperCase();
    p.credits=120; p.position=0; p.lap=1; p.completedLaps=0; p.properties=[]; p.components=[]; p.skip=0; p.finished=false;
  });
  currentPlayer=0; turnCount=1; waitingForAction=false; moveLocked=false; finalRoundActive=false; chequeredBy=null; gameEnded=false; logs=[];
  activeShopCategory='chassis'; activeGarageCategory='chassis';
  endScreen.classList.add('hidden');
  renderBoard(); refreshAll(); readyAction();
  log(`${players.length}-driver race started: ${targetLaps} lap${targetLaps===1?'':'s'}, 120 sponsorship credits each.`);
}

function captureSetupNames(){
  playerNameFields.querySelectorAll('input[data-player-name]').forEach(input=>{
    setupNames[Number(input.dataset.playerName)] = input.value;
  });
}

function renderPlayerSetup(){
  playerCountControl.querySelectorAll('[data-player-count]').forEach(btn=>{
    btn.classList.toggle('active', Number(btn.dataset.playerCount)===setupPlayerCount);
  });
  lapCountInput.value=setupLapCount;
  playerNameFields.innerHTML=Array.from({length:setupPlayerCount},(_,i)=>{
    const value=(setupNames[i] || DEFAULT_NAMES[i] || `Driver ${i+1}`).replace(/"/g,'&quot;');
    return `<label class="player-name-field"><span class="setup-player-dot" style="background:${PLAYER_COLORS[i]}">P${i+1}</span><input data-player-name="${i}" maxlength="18" value="${value}" aria-label="Player ${i+1} name" /></label>`;
  }).join('');
  setupCancelBtn.hidden=!gameStarted;
}

function showPlayerSetup(){
  setupPlayerCount=players.length || 2;
  setupLapCount=targetLaps || 3;
  setupNames=DEFAULT_NAMES.slice();
  players.forEach((p,i)=>setupNames[i]=p.name);
  renderPlayerSetup();
  startScreen.classList.remove('hidden');
  setTimeout(()=>playerNameFields.querySelector('input')?.focus(),0);
}

function clampLapCount(value){ return Math.max(1,Math.min(10,Number.parseInt(value,10)||3)); }

function startConfiguredGame(){
  captureSetupNames();
  setupLapCount=clampLapCount(lapCountInput.value);
  targetLaps=setupLapCount;
  players=Array.from({length:setupPlayerCount},(_,i)=>createPlayer(setupNames[i],i));
  gameStarted=true;
  startScreen.classList.add('hidden');
  resetGame();
}

playerCountControl.addEventListener('click',e=>{
  const btn=e.target.closest('[data-player-count]');
  if(!btn) return;
  captureSetupNames();
  setupPlayerCount=Number(btn.dataset.playerCount);
  renderPlayerSetup();
});
startGameBtn.addEventListener('click',startConfiguredGame);
setupCancelBtn.addEventListener('click',()=>{ if(gameStarted) startScreen.classList.add('hidden'); });
playerNameFields.addEventListener('keydown',e=>{ if(e.key==='Enter') startConfiguredGame(); });
lapCountInput.addEventListener('input',()=>{ setupLapCount=clampLapCount(lapCountInput.value); });
lapCountInput.addEventListener('blur',()=>{ setupLapCount=clampLapCount(lapCountInput.value); lapCountInput.value=setupLapCount; });
lapMinusBtn.addEventListener('click',()=>{ setupLapCount=clampLapCount((Number(lapCountInput.value)||3)-1); lapCountInput.value=setupLapCount; });
lapPlusBtn.addEventListener('click',()=>{ setupLapCount=clampLapCount((Number(lapCountInput.value)||3)+1); lapCountInput.value=setupLapCount; });

document.getElementById('howToBtn').onclick=openHowTo;
document.getElementById('quickRulesBtn').onclick=openHowTo;
document.getElementById('garageBtn').onclick=openGarage;
document.getElementById('centerGarageBtn').onclick=openGarage;
document.getElementById('miniGarageBtn').onclick=openGarage;
document.getElementById('setupHowToBtn').onclick=openHowTo;
document.getElementById('shopBtn').onclick=()=>openShop(false);
document.getElementById('newGameBtn').onclick=showPlayerSetup;
document.getElementById('clearLogBtn').onclick=()=>{logs=[];renderLog();};
document.getElementById('sfxBtn').onclick=(e)=>{sfx=!sfx;e.currentTarget.classList.toggle('active',sfx);e.currentTarget.setAttribute('aria-pressed',String(sfx));};
document.getElementById('musicBtn').onclick=(e)=>{music=!music;e.currentTarget.classList.toggle('active',music);e.currentTarget.setAttribute('aria-pressed',String(music));};

document.addEventListener('keydown',e=>{
  const tag=(document.activeElement?.tagName||'').toLowerCase();
  if(tag==='input'||tag==='textarea') return;
  if(gameEnded) return;
  if(e.key==='Escape'){ closeModal(); return; }
  if(!modalOverlay.classList.contains('hidden')) return;
  if(e.key==='g'||e.key==='G'){ openGarage(); }
  else if(e.key==='s'||e.key==='S'){ openShop(false); }
  else if(e.key==='h'||e.key==='H'){ openHowTo(); }
  else if((e.key==='r'||e.key==='R'||e.code==='Space') && !moveLocked && !waitingForAction){ e.preventDefault(); rollDie(); }
});

renderBoard();
refreshAll();
readyAction();
document.getElementById('setupCarPreview').innerHTML=carSvg(players[0]);
renderPlayerSetup();
startScreen.classList.remove('hidden');
