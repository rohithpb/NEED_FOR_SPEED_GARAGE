/**
 * Car Collection Data Architecture
 * Data-driven repository for the cinematic automotive showcase.
 * Featuring the verified Land Rover Defender OCTA (P635) and Lamborghini Urus Performante.
 */

export const carCollection = [
  {
    id: "defender-octa",
    name: "DEFENDER OCTA",
    modelCode: "P635",
    subtitle: "HIGH-PERFORMANCE LUXURY OFF-ROAD SUV",
    category: "High-Performance Luxury Off-Road SUV",
    seatingCapacity: "5 Seater",
    description:
      "The most extreme, powerful, and luxurious Defender ever forged. Crowned by a BMW-derived 4.4-litre Twin-Turbo Mild Hybrid V8 generating 626 hp and revolutionary 6D Dynamics hydraulic interlinked air suspension, the Defender OCTA redefines all-terrain dominance with supercar acceleration and unmatched wading resilience.",
    video: "/images/defender/defender-360.mp4",
    videoWebm: "/images/defender/defender-360.webm",
    image: "/images/defender/poster.png",
    accentColor: "#ff1379",
    availability: "ACTIVE SHOWCASE",
    rotationDegrees: 360,
    aspectRatio: "16/9",

    // Key Performance Metrics for quick HUD telemetry
    metrics: [
      { label: "HORSEPOWER", value: "626 HP", sub: "635 PS" },
      { label: "0–100 KM/H", value: "~4.0s", sub: "ACCELERATION" },
      { label: "PEAK TORQUE", value: "750 Nm", sub: "1,800–5,855 RPM" },
      { label: "TOP SPEED", value: "210 km/h", sub: "MAX VELOCITY" },
    ],

    // Categorized Full Specifications
    specCategories: [
      {
        id: "powertrain",
        name: "ENGINE & PERFORMANCE",
        specs: [
          { label: "ENGINE TYPE", value: "4.4L Twin-Turbo Mild Hybrid V8 (MHEV, BMW-sourced)", verified: true },
          { label: "DISPLACEMENT", value: "4,395 cc", verified: true },
          { label: "MAX POWER", value: "626 hp (635 PS) @ 5,855 – 7,000 rpm", verified: true },
          { label: "MAX TORQUE", value: "750 Nm @ 1,800 – 5,855 rpm", verified: true },
          { label: "TRANSMISSION", value: "8-Speed Automatic with Paddle Shifters", verified: true },
          { label: "DRIVETRAIN", value: "Intelligent AWD with Electronic Active Differential", verified: true },
          { label: "ACCELERATION (0–100)", value: "~4.0 seconds", verified: true },
          { label: "TOP SPEED", value: "210 km/h", verified: true },
        ]
      },
      {
        id: "chassis",
        name: "DYNAMICS & OFF-ROAD",
        specs: [
          { label: "SUSPENSION", value: "6D Dynamics hydraulic interlinked air suspension", verified: true },
          { label: "TERRAIN SYSTEM", value: "Terrain Response 2 with dedicated OCTA / Dynamic modes", verified: true },
          { label: "GROUND CLEARANCE", value: "Up to 323 mm (with 6D Dynamics)", verified: true },
          { label: "WATER WADING DEPTH", value: "Up to 1,000 mm", verified: true },
          { label: "WHEELS & TYRES", value: "20\" alloy wheels with custom 275/60 R20 all-terrain tyres", verified: true },
        ]
      },
      {
        id: "dimensions",
        name: "DIMENSIONS & CABIN",
        specs: [
          { label: "EXTERIOR (L × W × H)", value: "5,003 mm × 2,105 mm × 1,995 mm", verified: true },
          { label: "WHEELBASE", value: "3,023 mm", verified: true },
          { label: "SEATING CAPACITY", value: "5 Seater", verified: true },
          { label: "INFOTAINMENT", value: "13.1\" HD Pivi Pro with Wireless Apple CarPlay & Android Auto", verified: true },
          { label: "AUDIO SYSTEM", value: "Meridian™ Surround Sound System", verified: true },
          { label: "SEATING TECH", value: "Body & Soul Seats with Semi-Aniline Leather & Kvadrat™ Trim", verified: true },
          { label: "DRIVER AIDS", value: "3D Surround Camera, ClearSight Mirror, Adaptive Cruise", verified: true },
        ]
      }
    ],

    specifications: [
      { label: "VEHICLE", value: "Land Rover Defender OCTA (P635)", verified: true },
      { label: "CATEGORY", value: "High-Performance Luxury Off-Road SUV", verified: true },
      { label: "BODY STYLE", value: "SUV (5 Seater)", verified: true },
      { label: "ENGINE", value: "4.4L Twin-Turbo Mild Hybrid V8 (4,395 cc)", verified: true },
      { label: "POWER", value: "626 hp (635 PS) @ 5,855–7,000 rpm", verified: true },
      { label: "TORQUE", value: "750 Nm @ 1,800–5,855 rpm", verified: true },
      { label: "DRIVETRAIN", value: "Intelligent AWD with Electronic Active Diff", verified: true },
      { label: "TOP SPEED", value: "210 km/h (~4.0s 0–100 km/h)", verified: true },
    ],

    technicalHighlights: [
      "BMW-Sourced 4.4L Twin-Turbo V8 (626 HP)",
      "Revolutionary 6D Dynamics Air Suspension",
      "Dedicated OCTA Mode & 323 mm Ground Clearance",
      "1,000 mm Maximum Water Wading Capability",
      "Body and Soul Immersive Sound & Tactile Seats",
      "Custom 275/60 R20 Off-Road All-Terrain Package"
    ]
  },
  {
    id: "urus",
    name: "LAMBORGHINI URUS",
    modelCode: "666 PS / V8",
    subtitle: "HIGH-PERFORMANCE LUXURY SUPER SUV",
    category: "High-Performance Luxury Super SUV",
    seatingCapacity: "5 Seater",
    description:
      "The benchmark of High-Performance Luxury Super SUVs. Powered by a 4.0-litre Twin-Turbocharged V8 generating 657 hp (666 PS) and 850 Nm of torque, the Lamborghini Urus merges super sports car dynamics with full-time all-wheel drive, active torque vectoring, rear-wheel steering, and adaptive air suspension with electronic active roll stabilization.",
    video: "/images/urus/urus-360.mp4",
    videoWebm: "/images/urus/urus-360.webm",
    image: "/images/urus/poster.png",
    accentColor: "#22c55e",
    availability: "ACTIVE SHOWCASE",
    rotationDegrees: 360,
    aspectRatio: "16/9",

    // Key Performance Metrics for quick HUD telemetry
    metrics: [
      { label: "MAX POWER", value: "657 HP", sub: "666 PS (UP TO 680+ HP)" },
      { label: "0–100 KM/H", value: "3.3–3.5s", sub: "ACCELERATION" },
      { label: "PEAK TORQUE", value: "850 Nm", sub: "2,300–4,500 RPM" },
      { label: "TOP SPEED", value: "305–312 km/h", sub: "MAX VELOCITY" },
    ],

    // Categorized Full Specifications based on verified Urus engineering data
    specCategories: [
      {
        id: "powertrain",
        name: "ENGINE & PERFORMANCE",
        specs: [
          { label: "ENGINE TYPE", value: "4.0-litre Twin-Turbocharged V8 (Plug-in Hybrid SE / Pure V8 Performante/S)", verified: true },
          { label: "DISPLACEMENT", value: "3,996 cc", verified: true },
          { label: "MAX POWER", value: "657 hp (666 PS) up to 680+ hp (in SE hybrid models)", verified: true },
          { label: "MAX TORQUE", value: "850 Nm @ 2,300 – 4,500 rpm", verified: true },
          { label: "TRANSMISSION", value: "8-Speed Automatic with Torque Converter", verified: true },
          { label: "DRIVETRAIN", value: "Four-Wheel Drive (AWD) with active torque vectoring and rear-wheel steering", verified: true },
          { label: "ACCELERATION (0–100)", value: "3.3 to 3.5 seconds", verified: true },
          { label: "TOP SPEED", value: "305 km/h to 312 km/h", verified: true },
        ]
      },
      {
        id: "chassis",
        name: "CHASSIS & BRAKING",
        specs: [
          { label: "SUSPENSION", value: "Adaptive Air Suspension with electronic active roll stabilization", verified: true },
          { label: "BRAKES", value: "Carbon-ceramic brakes (Front: 10-piston calipers, Rear: 6-piston calipers)", verified: true },
          { label: "DRIVE MODES", value: "ANIMA selector (STRADA, SPORT, CORSA, NEVE) plus TERRA, SABBIA, and EGO", verified: true },
          { label: "STEERING", value: "Rear-Wheel Steering with electromechanical active roll control", verified: true },
          { label: "DRIVETRAIN DYNAMICS", value: "AWD with active torque vectoring & central Torsen differential", verified: true },
        ]
      },
      {
        id: "dimensions",
        name: "DIMENSIONS & CAPACITY",
        specs: [
          { label: "LENGTH", value: "5,112 mm (Performante / S)", verified: true },
          { label: "WIDTH", value: "2,018 mm (2,181 mm with mirrors)", verified: true },
          { label: "HEIGHT", value: "1,638 mm", verified: true },
          { label: "WHEELBASE", value: "3,003 mm", verified: true },
          { label: "BOOT CAPACITY", value: "616 liters (expandable up to 1,596 liters)", verified: true },
          { label: "KERB WEIGHT", value: "~2,150 kg (varies by variant)", verified: true },
          { label: "SEATING CAPACITY", value: "5 Seater", verified: true },
        ]
      },
      {
        id: "interior",
        name: "INTERIOR & TECH",
        specs: [
          { label: "INFOTAINMENT", value: "Dual touchscreen setup (upper: navigation & info, lower: climate & comfort)", verified: true },
          { label: "CONNECTIVITY", value: "Wireless Apple CarPlay and Android Auto compatibility", verified: true },
          { label: "AUDIO SYSTEM", value: "Premium Bang & Olufsen 3D Advanced Sound System", verified: true },
          { label: "SEATING", value: "Alcantara or perforated leather sports seats with Q-citura stitching & crest embroidery", verified: true },
        ]
      }
    ],

    specifications: [
      { label: "VEHICLE", value: "Lamborghini Urus", verified: true },
      { label: "CATEGORY", value: "High-Performance Luxury Super SUV", verified: true },
      { label: "BODY STYLE", value: "Super SUV (5 Seater)", verified: true },
      { label: "ENGINE", value: "4.0L Twin-Turbocharged V8 (3,996 cc)", verified: true },
      { label: "POWER", value: "657 hp (666 PS) up to 680+ hp", verified: true },
      { label: "TORQUE", value: "850 Nm @ 2,300–4,500 rpm", verified: true },
      { label: "DRIVETRAIN", value: "AWD with Active Torque Vectoring & Rear-Wheel Steering", verified: true },
      { label: "TOP SPEED", value: "305–312 km/h (3.3–3.5s 0–100 km/h)", verified: true },
    ],

    technicalHighlights: [
      "4.0L Twin-Turbocharged V8 Engine (657 HP / 666 PS)",
      "Four-Wheel Drive with Active Torque Vectoring & 4-Wheel Steering",
      "Adaptive Air Suspension with Electronic Active Roll Stabilization",
      "Carbon-Ceramic Brakes (10-Piston Front / 6-Piston Rear Calipers)",
      "ANIMA Selector: STRADA, SPORT, CORSA, NEVE, TERRA, SABBIA, EGO",
      "Dual Touchscreens & Bang & Olufsen 3D Advanced Sound System"
    ]
  },
  {
    id: "mclaren-720s",
    name: "MCLAREN 720S",
    modelCode: "PREDECESSOR TO 750S",
    subtitle: "MID-ENGINE LUXURY SUPERCAR (COUPE & SPIDER)",
    category: "Mid-Engine Luxury Supercar",
    seatingCapacity: "2 Seater",
    description:
      "The benchmark mid-engine luxury supercar and predecessor to the 750S (available in Coupe and Spider/Convertible body styles). Powered by a 4.0-litre Twin-Turbocharged V8 (M840T) unleashing 710 hp (720 PS) and 770 Nm within a Monocage II carbon-fibre monocoque, the 720S rockets from 0–100 km/h in 2.9 seconds with a 341 km/h (212 mph) top velocity.",
    video: "/images/mclaren/mclaren-360.mp4",
    videoWebm: "/images/mclaren/mclaren-360.webm",
    image: "/images/mclaren/poster.png",
    accentColor: "#ff8000",
    availability: "ACTIVE SHOWCASE",
    rotationDegrees: 360,
    aspectRatio: "16/9",

    // Key Performance Metrics for quick HUD telemetry
    metrics: [
      { label: "MAX POWER", value: "710 HP", sub: "720 PS @ 7,500 RPM" },
      { label: "0–100 KM/H", value: "2.9s", sub: "ACCELERATION" },
      { label: "PEAK TORQUE", value: "770 Nm", sub: "@ 5,500 RPM" },
      { label: "TOP SPEED", value: "341 km/h", sub: "212 MPH MAX" },
    ],

    // Categorized Full Specifications exactly matching user specifications
    specCategories: [
      {
        id: "powertrain",
        name: "ENGINE & PERFORMANCE",
        specs: [
          { label: "ENGINE TYPE", value: "4.0-litre Twin-Turbocharged V8 (M840T)", verified: true },
          { label: "MAX POWER", value: "710 hp (720 PS) @ 7,500 rpm", verified: true },
          { label: "MAX TORQUE", value: "770 Nm @ 5,500 rpm", verified: true },
          { label: "TRANSMISSION", value: "7-Speed Dual-Clutch Transmission (SSG) with paddle shifters", verified: true },
          { label: "DRIVETRAIN", value: "Rear-Wheel Drive (RWD)", verified: true },
          { label: "ACCELERATION (0–100 KM/H)", value: "2.9 seconds", verified: true },
          { label: "TOP SPEED", value: "341 km/h (212 mph)", verified: true },
        ]
      },
      {
        id: "chassis",
        name: "CHASSIS, BODY & SUSPENSION",
        specs: [
          { label: "CHASSIS", value: "Monocage II carbon-fibre monocoque (extremely lightweight and rigid structure)", verified: true },
          { label: "SUSPENSION", value: "Proactive Chassis Control II (PCC II) hydraulic suspension with Comfort, Sport, and Track modes", verified: true },
          { label: "BRAKES", value: "Carbon-ceramic brakes with lightweight aluminium calipers (stopping from 200 km/h to 0 in just 4.6 seconds)", verified: true },
          { label: "AERODYNAMICS", value: "Active rear wing that doubles as an airbrake under heavy deceleration", verified: true },
          { label: "BODY STYLES", value: "Available in Coupe and Spider/Convertible body styles", verified: true },
        ]
      },
      {
        id: "dimensions",
        name: "DIMENSIONS & WEIGHT",
        specs: [
          { label: "LENGTH", value: "4,543 mm", verified: true },
          { label: "WIDTH", value: "2,161 mm (with mirrors)", verified: true },
          { label: "HEIGHT", value: "1,196 mm", verified: true },
          { label: "WHEELBASE", value: "2,670 mm", verified: true },
          { label: "DRY WEIGHT", value: "1,283 kg (Coupe)", verified: true },
          { label: "SEATING CAPACITY", value: "2 Seater", verified: true },
        ]
      },
      {
        id: "interior",
        name: "INTERIOR & TECHNOLOGY",
        specs: [
          { label: "INFOTAINMENT", value: "Central portrait touchscreen featuring McLaren Infotainment System (MIS)", verified: true },
          { label: "DRIVER DISPLAY", value: "Folding Driver Display (switches between full info and a slim track-focused screen)", verified: true },
          { label: "MATERIAL & FINISHES", value: "Premium leather, Alcantara trim, and exposed carbon-fibre accents throughout the cabin", verified: true },
          { label: "SEATING CAPACITY", value: "2 Seater with tailored sports contouring", verified: true },
        ]
      }
    ],

    specifications: [
      { label: "VEHICLE", value: "McLaren 720S (Predecessor to the 750S)", verified: true },
      { label: "CATEGORY", value: "Mid-Engine Luxury Supercar", verified: true },
      { label: "BODY STYLES", value: "Coupe & Spider/Convertible", verified: true },
      { label: "ENGINE", value: "4.0-litre Twin-Turbocharged V8 (M840T)", verified: true },
      { label: "POWER", value: "710 hp (720 PS) @ 7,500 rpm", verified: true },
      { label: "TORQUE", value: "770 Nm @ 5,500 rpm", verified: true },
      { label: "DRIVETRAIN", value: "Rear-Wheel Drive (RWD) • 7-Speed SSG", verified: true },
      { label: "TOP SPEED", value: "341 km/h (212 mph) • 2.9s 0–100 km/h", verified: true },
    ],

    technicalHighlights: [
      "4.0-litre Twin-Turbocharged V8 (M840T) — 710 HP / 720 PS",
      "Monocage II Carbon-Fibre Monocoque Structure",
      "Proactive Chassis Control II (PCC II) Hydraulic Suspension",
      "Carbon-Ceramic Brakes (200 to 0 km/h in 4.6 Seconds)",
      "Active Rear Wing Airbrake Deceleration System",
      "Folding Driver Display (Full Info & Slim Track Screen)"
    ]
  },
  {
    id: "laferrari",
    name: "FERRARI LAFERRARI",
    modelCode: "PROJECT NAME: F150",
    subtitle: "LIMITED-PRODUCTION FLAGSHIP HYBRID HYPERCAR",
    category: "Limited-Production Flagship Hybrid Hypercar",
    seatingCapacity: "2 Seater",
    description:
      "LaFerrari (Project name: F150) is Maranello's limited-production flagship hybrid hypercar, available in Coupe and Aperta/Targa top variants. Powered by the revolutionary HY-KERS hybrid system combining a 6.3-litre (6,262 cc) Naturally Aspirated 65° V12 (F140 FE) with a 120 kW electric motor derived from F1 KERS technology, it unleashes a combined maximum 950 hp (963 PS / 708 kW) @ 9,000 rpm and 900 Nm (664 lb-ft) through a 7-Speed Dual-Clutch Automatic (DCT). Built on a hand-crafted carbon-fibre monocoque (T800 and M46J), it sprints 0–100 km/h in < 3.0 seconds (approx. 2.4 - 2.6 seconds) with top speed over 350 km/h (217+ mph).",
    video: "/images/laferrari/laferrari-360.mp4",
    videoWebm: "/images/laferrari/laferrari-360.webm",
    image: "/images/laferrari/poster.png",
    accentColor: "#ff2800",
    availability: "ACTIVE SHOWCASE",
    rotationDegrees: 360,
    aspectRatio: "16/9",

    // Key Performance Metrics for quick HUD telemetry
    metrics: [
      { label: "COMBINED POWER", value: "950 HP", sub: "963 PS / 708 kW @ 9,000 RPM" },
      { label: "0–100 KM/H", value: "< 3.0s", sub: "APPROX. 2.4 - 2.6s (0–62 MPH)" },
      { label: "COMBINED TORQUE", value: "900 Nm", sub: "664 LB-FT (HY-KERS)" },
      { label: "TOP SPEED", value: ">350 km/h", sub: "OVER 217+ MPH" },
    ],

    // Categorized Full Specifications exactly matching user specifications
    specCategories: [
      {
        id: "powertrain",
        name: "ENGINE & PERFORMANCE (HY-KERS HYBRID SYSTEM)",
        specs: [
          { label: "INTERNAL COMBUSTION ENGINE", value: "6.3-litre (6,262 cc) Naturally Aspirated 65° V12 (F140 FE)", verified: true },
          { label: "ELECTRIC MOTOR", value: "120 kW electric motor derived from F1 KERS technology (adds instant torque and power)", verified: true },
          { label: "COMBINED MAXIMUM POWER", value: "950 hp (963 PS / 708 kW) @ 9,000 rpm", verified: true },
          { label: "COMBINED MAXIMUM TORQUE", value: "900 Nm (664 lb-ft)", verified: true },
          { label: "TRANSMISSION", value: "7-Speed Dual-Clutch Automatic (DCT)", verified: true },
          { label: "DRIVETRAIN", value: "Rear-Wheel Drive (RWD)", verified: true },
          { label: "ACCELERATION (0–100 KM/H / 0–62 MPH)", value: "< 3.0 seconds (approx. 2.4 - 2.6 seconds)", verified: true },
          { label: "TOP SPEED", value: "Over 350 km/h (217+ mph)", verified: true },
        ]
      },
      {
        id: "chassis",
        name: "CHASSIS, SUSPENSION & AERODYNAMICS",
        specs: [
          { label: "CHASSIS", value: "Hand-crafted carbon-fibre monocoque utilizing multiple types of F1-grade carbon fiber (T800 and M46J)", verified: true },
          { label: "SUSPENSION", value: "Independent front double wishbones and rear multi-link setup with magnetorheological damping (SCM-E Frs)", verified: true },
          { label: "BRAKES", value: "Brembo carbon-ceramic matrix brakes (Front: 398 mm, Rear: 380 mm)", verified: true },
          { label: "ACTIVE AERODYNAMICS", value: "Integrated moveable aerodynamic elements (front diffusers, underbody guide vanes, and rear wing) controlled dynamically based on vehicle telemetry", verified: true },
          { label: "BODY VARIANTS", value: "Available in Coupe and Aperta/Targa top variants", verified: true },
        ]
      },
      {
        id: "dimensions",
        name: "DIMENSIONS & WEIGHT",
        specs: [
          { label: "LENGTH", value: "4,702 mm", verified: true },
          { label: "WIDTH", value: "1,992 mm", verified: true },
          { label: "HEIGHT", value: "1,116 mm", verified: true },
          { label: "WHEELBASE", value: "2,650 mm", verified: true },
          { label: "KERB WEIGHT", value: "1,585 kg", verified: true },
          { label: "WEIGHT DISTRIBUTION", value: "41% Front / 59% Rear", verified: true },
          { label: "SEATING CAPACITY", value: "2 Seater", verified: true },
        ]
      },
      {
        id: "overview",
        name: "OVERVIEW & COCKPIT",
        specs: [
          { label: "MODEL", value: "LaFerrari (Project name: F150)", verified: true },
          { label: "VEHICLE CATEGORY", value: "Limited-Production Flagship Hybrid Hypercar (Available in Coupe and Aperta/Targa top variants)", verified: true },
          { label: "SEATING CAPACITY", value: "2 Seater", verified: true },
          { label: "COCKPIT ERGONOMICS", value: "Fixed bespoke bucket seats tailored to chassis with fully adjustable pedal box", verified: true },
          { label: "STEERING SYSTEM", value: "F1-style multi-function steering wheel with integrated Manettino drive selector", verified: true },
          { label: "MATERIALS & FINISHES", value: "Full exposed carbon-fibre structure, Italian leather & Alcantara upholstery", verified: true },
        ]
      }
    ],

    specifications: [
      { label: "MODEL", value: "LaFerrari (Project name: F150)", verified: true },
      { label: "CATEGORY", value: "Limited-Production Flagship Hybrid Hypercar", verified: true },
      { label: "BODY VARIANTS", value: "Coupe and Aperta/Targa top variants", verified: true },
      { label: "SEATING CAPACITY", value: "2 Seater", verified: true },
      { label: "ENGINE", value: "6.3-litre (6,262 cc) Naturally Aspirated 65° V12 (F140 FE)", verified: true },
      { label: "ELECTRIC MOTOR", value: "120 kW electric motor derived from F1 KERS technology", verified: true },
      { label: "COMBINED POWER", value: "950 hp (963 PS / 708 kW) @ 9,000 rpm", verified: true },
      { label: "COMBINED TORQUE", value: "900 Nm (664 lb-ft)", verified: true },
      { label: "TRANSMISSION", value: "7-Speed Dual-Clutch Automatic (DCT) • RWD", verified: true },
      { label: "ACCELERATION", value: "< 3.0 seconds (approx. 2.4 - 2.6 seconds) 0–100 km/h", verified: true },
      { label: "TOP SPEED", value: "Over 350 km/h (217+ mph)", verified: true },
      { label: "KERB WEIGHT", value: "1,585 kg (41% Front / 59% Rear)", verified: true },
    ],

    technicalHighlights: [
      "6.3-litre (6,262 cc) Naturally Aspirated 65° V12 (F140 FE)",
      "120 kW F1 KERS Electric Motor (Instant Torque & Power)",
      "Combined 950 HP (963 PS / 708 kW) @ 9,000 RPM & 900 Nm (664 lb-ft)",
      "Hand-Crafted F1 Carbon Monocoque (T800 and M46J Carbon)",
      "Brembo Carbon-Ceramic Matrix Brakes (398 mm Front / 380 mm Rear)",
      "Dynamic Active Aerodynamics: Front Diffusers, Vanes & Rear Wing"
    ]
  }
];

export const getCarById = (id) => {
  return carCollection.find((car) => car.id === id) || carCollection[0];
};

export const activeCar = carCollection[0];
export const defenderCar = carCollection[0];
export const urusCar = carCollection[1];
export const mclarenCar = carCollection[2];
export const laFerrariCar = carCollection[3];

