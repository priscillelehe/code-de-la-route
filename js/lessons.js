// The course. English notes with French terms in [[french|english]].
// Block:  id ; theme ; English title ; French title
//   @ picture    # sub-heading    - bullet    = big fact | meaning    ! exam trap
window.THEMES = {
  L:{fr:'La circulation routière', en:'Rules of the road', short:'Signs, priority, speed, overtaking', art:'sign:AB1', exam:10},
  C:{fr:'Le conducteur', en:'The driver', short:'Alcohol, fatigue, phone, reactions', art:'sign:A14', exam:6},
  R:{fr:'La route', en:'The road', short:'Motorway, weather, breakdowns', art:'sign:A4', exam:5},
  U:{fr:'Les autres usagers', en:'Other road users', short:'Pedestrians, bikes, lorries', art:'sign:A13b', exam:5},
  P:{fr:'Prendre et quitter son véhicule', en:'Parking and leaving the car', short:'Stopping, parking, doors', art:'sign:B6a1', exam:3},
  M:{fr:'La mécanique et les équipements', en:'The car and its equipment', short:'Warning lights, tyres, automatic', art:'dash:engine', exam:3},
  S:{fr:'La sécurité du passager et du véhicule', en:'Protecting the people inside', short:'Belts, child seats, airbags, aids', art:'dash:belt', exam:2},
  A:{fr:'Les premiers secours', en:'First aid', short:'Protect, alert, help', art:'sign:CE1', exam:2},
  E:{fr:"L'environnement", en:'The environment', short:'Eco-driving, Crit\'Air', art:'sign:CE15i', exam:2},
  D:{fr:'Les notions diverses', en:'Licence, papers, penalties', short:'Points, insurance, fines', art:'sign:SR3d', exam:2},
};
window.LESSON_TEXT = String.raw`
L-signs;L;Read any sign by its shape and colour;La signalisation : formes et couleurs
@ sign:A14,B14,B21b,C1a,AB4
You can understand most signs before you even look at the picture. Shape and colour tell you what kind of message it is.
- Red triangle, point up = [[danger|danger]]. Slow down and look for it.
- Red circle = [[interdiction|prohibition]]. You must NOT.
- Blue circle = [[obligation|obligation]]. You MUST.
- Blue square or rectangle = [[indication|information]].
- Yellow background = [[signalisation temporaire|temporary signs]], for roadworks. It overrides the permanent signs.
= 150 m | distance from a danger sign to the danger, outside towns
= 50 m | the same in towns
# Where does a sign start and stop?
- A prohibition starts AT the sign and ends at the next junction, unless there is an end sign, a [[zone|zone]] sign or a plate.
- A ZONE sign covers every street until the "end of zone" sign.
- The small plate below is a [[panonceau|plate]]. No arrows = distance before it starts. Arrows on both sides = [[étendue|length]] it covers.
@ sign:M1,M2
! A blue circle with "30" is a MINIMUM speed. A blue square with "50" is only advice. Only the red circle is a maximum.

L-priority;L;Who goes first at a junction;Les priorités et intersections
@ top:v=S:me:up,E:blue:up
In France the default rule is [[priorité à droite|priority to the right]]: with no signs, you give way to everyone coming from your right, even from a tiny street.
@ sign:AB1,AB2,AB6,AB3a,AB4
- Black X: priority to the right at the next junction.
- Thick arrow: YOU have priority, at the next junction only.
- Yellow diamond: you have priority all along the road, until it appears crossed out.
- Upside-down triangle: [[cédez le passage|give way]] to both sides. Stop only if needed.
- Octagon: complete stop at the line, always, then give way to both sides.
# Turning
- Turning left, you give way to oncoming traffic: you [[coupez la trajectoire|cut across the path]].
- Turning either way, you give way to pedestrians crossing and to cyclists going straight on.
- Leaving a car park, driveway or [[chemin de terre|dirt track]], you give way to everyone.
! "Avoir la priorité" never means forcing your way through. If the exit is blocked, wait before the junction.

L-round;L;Roundabouts;Les carrefours à sens giratoire
@ top:round v=S:me,R:blue:20 sign=S:AB3a
Two things look identical but follow opposite rules.
- [[Carrefour à sens giratoire|roundabout with give-way signs]]: there is a "cédez le passage" at the entry. Vehicles already in the ring go first. This is by far the most common.
- [[Rond-point|old-style roundabout]] without signs, such as Place de l'Étoile in Paris: priority to the right applies, so those ENTERING go first.
# Which lane and which indicator?
- Right (1st exit): right lane, signal right before entering.
- Straight on: right lane, no signal on entry, then signal right after passing the exit before yours.
- Left or back round: signal left, left lane, then move right and signal right before your exit.
! Before leaving, check mirrors and the right blind spot: a cyclist may be beside you, and there is often a pedestrian crossing at the exit.

L-lights;L;Traffic lights and police officers;Les feux et les agents
@ light:redarrow
- Steady amber ([[orange fixe|steady amber]]) = stop, unless stopping would be dangerous.
- Flashing amber = the lights aren't managing the junction. Follow the signs, or priority to the right.
- Flashing amber arrow beside a red light = you may go that way, slowly, giving way to everyone.
- Green = go, if you won't block the junction.
@ agent:side
# An officer beats everything
- Side-on ([[de profil|side-on]]) = you may go.
- Facing you or back to you ([[de face / de dos|from the front / back]]) = stop.
- Arm raised straight up = everybody stops. If already inside, clear the junction.
Order of authority: officer, then lights, then signs, then markings.
! If the light is red but the officer waves you on, you go.

L-lines;L;Lines on the road;Le marquage au sol
@ drive:line=mixR car=.35 speed=80
- [[Ligne continue|solid line]]: never cross, never straddle. One exception: you may straddle it to pass a cyclist if visibility is good.
- [[Ligne discontinue|broken line]]: you may cross if it's safe.
- [[Ligne mixte|mixed line]]: only the line nearest YOU counts.
- [[Ligne d'avertissement|warning line]]: long dashes close together, often with [[flèches de rabattement|move-back-in arrows]]. A solid line is coming.
- Yellow lines = roadworks. They replace the white ones.
# At the edge
- [[Ligne de rive|edge line]]: on motorways its long dashes help you measure your gap. Two dashes = safe.
- [[Sas vélo|cycle box]]: the space between two stop lines at the lights. Stop at the first line.
= 3 points | for crossing a solid line (1 point for straddling)
! In a picture, first find which side of the mixed line is broken. It is nearly always the whole question.

L-speed;L;Speed limits;Les limitations de vitesse
@ sign:B14-50,B14-80,B14-110,B14-130
As a new driver you have your OWN limits for 3 years. A "130" sign doesn't change them.
= 50 | in town, for everyone
= 80 | ordinary road, for everyone
= 100 | dual carriageway for you (others: 110)
= 110 | motorway for you (others: 130)
# When it rains
Motorway 110, dual carriageway 100, ordinary road 80. For you, 100 and 80 are the same as in dry weather, and 110 stays the maximum on motorways.
# Fog
See less than 50 m? Then 50 km/h maximum, on every road, including motorways.
# Slow zones
@ sign:B30,B52,B54
- [[Zone 30|30 zone]]: 30 max, priority to the right is common, bikes may come the wrong way down one-way streets.
- [[Zone de rencontre|shared zone]]: 20 max, pedestrians have priority everywhere.
- [[Aire piétonne|pedestrian area]]: walking pace, authorised vehicles only.
! Some departments went back to 90 on certain roads. The exam default is still 80, and new drivers are limited to 80 anyway.

L-distance;L;Reaction, braking and stopping distances;Les distances
@ stop:50,14,14;90,25,45;130,36,93
[[Distance d'arrêt|stopping distance]] = [[distance de réaction|reaction distance]] + [[distance de freinage|braking distance]]. The bars show approximate dry-road values.
# Three shortcuts to learn
Take the "tens" of your speed (90 km/h gives 9).
- Reaction distance: tens × 3. At 90: 27 m.
- Stopping distance on a dry road: tens × tens. At 90: 81 m.
- 2-second safety gap: tens × 6. At 90: 54 m.
= 2 seconds | minimum gap to the vehicle ahead
= × 2 | braking distance on a wet road
What makes REACTION longer: tiredness, alcohol, phone. What makes BRAKING longer: speed, rain, worn tyres, weight.
! If speed doubles, braking distance is multiplied by FOUR.
! Some books add the reaction distance on top of tens × tens (108 m at 90). Training schools and road-safety tables give about 70 to 81 m, so use the shortcuts above.

L-overtake;L;Overtaking;Le dépassement
@ drive:line=dash car=.35 on=.12 speed=80
Check in this order: is it allowed? Is it useful? Can I see far enough? Is anyone already overtaking me?
- Mirrors, blind spot, signal left, pull out, pass, signal right, move back in.
- Move back when you see the whole front of the vehicle in your interior mirror.
- Side gap for bikes, scooters and pedestrians: 1 m in town, 1.5 m outside.
# Never overtake
- Across a solid line, near a hilltop or a bend without visibility.
- At a junction where you don't have priority.
- Before a pedestrian crossing if someone is on it or a vehicle has stopped.
- At a level crossing without barriers.
# Meeting on a narrow road
- Obstacle on your side: you wait.
- On a steep road, the vehicle going DOWN stops first.
@ sign:B15,C18
! Exceeding the limit to finish overtaking is never allowed. Neither is speeding up when someone overtakes you.

C-alcohol;C;Alcohol;L'alcool
@ sign:A14
= 0,2 g/l | your limit for 3 years. In practice: zero drinks
= 0,5 g/l | limit for experienced drivers
= 6 points | lost for driving over the limit
- One bar measure ([[un verre standard|a standard drink]]) = about 10 g of alcohol, whatever the drink: 25 cl beer, 10 cl wine, 3 cl spirits.
- Each one raises the level by about 0.20 to 0.25 g/l.
- The peak comes about 30 minutes later on an empty stomach, 1 hour after a meal.
- The body removes 0.10 to 0.15 g/l per hour. Coffee, showers and sport change nothing.
- From 0.8 g/l it is a [[délit|criminal offence]]: court, heavy fine, possible prison.
Effects: narrower vision, slower reactions, false confidence.
! Blood is measured in g/l, breath in mg/l. 0.5 g/l of blood = 0.25 mg/l of air. For you: 0.2 g/l = 0.10 mg/l.
! An [[éthylotest|breath test]] is a screening device. An [[éthylomètre|breath analyser]] gives the official figure.

C-drugs;C;Drugs and medicines;Stupéfiants et médicaments
[[Stupéfiants|illegal drugs]] have no tolerated amount: any trace in a saliva test is an offence, even hours or days later.
= 6 points | plus a heavy fine and possible prison
Mixing alcohol and cannabis multiplies the risk of a fatal accident many times over, and the penalties are heavier.
# Medicine boxes carry a coloured triangle
- Level 1, yellow: [[soyez prudent|be careful]]. Read the leaflet.
- Level 2, orange: [[soyez très prudent|be very careful]]. Ask a doctor or pharmacist.
- Level 3, red: [[ne pas conduire|do not drive]].
! Even an over-the-counter medicine can cause [[somnolence|drowsiness]].

C-tired;C;Tiredness and long trips;La fatigue et la somnolence
@ drive:motorway night speed=110
On motorways, [[somnolence|drowsiness]] is one of the leading causes of fatal accidents.
= 2 hours | maximum driving before a break
- Most dangerous times: 2 to 5 am and 2 to 4 pm.
- [[Fatigue|tiredness]] = trouble concentrating, stinging eyes, stiff neck. Take a break.
- [[Somnolence|drowsiness]] = trouble keeping your eyes open, yawning, drifting. Stop at once and sleep 15 to 20 minutes.
! Opening the window, coffee or loud music do not cure drowsiness. Only sleep does.
! After 17 hours awake you drive as if you had 0.5 g/l of alcohol.

C-phone;C;Phone and distraction;Téléphone et distracteurs
@ drive:town gps speed=50 car=.3
= 3 points | and €135 for holding a phone while driving
- Also banned: [[oreillette|earpiece]], headphones, earbuds. Same penalty.
- Built-in or speaker hands-free is legal, but it still multiplies the accident risk.
- A red light or a traffic jam still counts as driving.
- Watching a screen that isn't a driving aid: €1,500 and 3 points.
- Holding the phone while committing another offence can mean immediate suspension.
Reading a text takes your eyes off the road for about 5 seconds. At 50 km/h that is 70 m driven blind.
! Set the GPS before you leave. Programming it on the move counts as distraction.

C-vision;C;Night driving and headlights;Les feux et la nuit
@ drive:night on=.15 speed=80
- [[Feux de position|sidelights]]: to be seen (about 150 m). Never enough to drive at night on an unlit road.
- [[Feux de croisement|dipped headlights]], also called "codes": light up about 30 m.
- [[Feux de route|main beam]], also called "pleins phares": light up about 100 m. Only with nobody to dazzle.
- [[Feux de brouillard avant|front fog lights]]: fog, snow, HEAVY RAIN, and narrow winding roads.
- [[Feu de brouillard arrière|rear fog light]]: fog and snow only.
@ dash:side,dipped,main,fogf,fogr
Rule: always be able to stop within the distance your lights reach. With dipped headlights on a dark road, 80 km/h is too fast.
@ dash:hazard
[[Feux de détresse|hazard lights]]: breakdown, sudden slowdown, last vehicle in a jam.
! Rear fog light in the rain is forbidden. This trap comes up very often.

R-motorway;R;Motorway: joining, driving, leaving;L'autoroute
@ drive:motorway car=.3@-1 truck=.28 speed=110 bau
- Join: signal left on the [[voie d'insertion|acceleration lane]], accelerate to traffic speed, check mirror and blind spot, slot in. Vehicles on the motorway have priority.
- Drive in the right-hand lane. The others are for overtaking.
- Leave: signal right, move into the [[voie de décélération|deceleration lane]], THEN brake.
- Missed the exit? Take the next one. Never reverse, never turn round.
= 80 km/h | minimum in the leftmost lane, in good conditions
= 2 dashes | of the emergency-lane line between you and the vehicle ahead
# Tolls
@ sign:C62,C64d2
Green arrow = open to all payments. Orange "t" = badge only. Red cross = closed.
[[Bande d'arrêt d'urgence (BAU)|emergency lane]]: emergencies only, never for a phone call.
! A lane marked with a white diamond is a car-share lane: 2 or more people on board, taxis, or Crit'Air 0 vehicles.

R-weather;R;Rain, fog, snow and wind;Les intempéries
@ drive:rain speed=70 car=.3
# Rain
[[Aquaplanage|aquaplaning]]: the tyres float on water. Ease off, keep straight, don't brake hard. The first drops after a dry spell are the most slippery.
# Fog
Dipped headlights, front and rear fog lights, bigger gap. Under 50 m visibility: 50 km/h maximum.
# Snow and ice
@ drive:snow sign=B26 speed=30
- [[Verglas|black ice]] forms first on bridges and in shaded or damp spots.
- Everything gently: accelerating, steering, braking. In an automatic, use snow mode.
- In designated mountain areas, winter tyres or chains are compulsory from 1 November to 31 March.
# Wind
Expect a sideways push when you pass a lorry, leave a tunnel or cross a bridge.
# Heat
Check tyre pressure and coolant. Melting tar and loose chippings ([[gravillons|loose chippings]]) are slippery.
! On snow or ice, sudden braking is always the wrong answer.

R-breakdown;R;Breaking down;La panne
@ drive:motorway bau speed=0
In this order:
- [[Feux de détresse|hazard lights]] on.
- Put on the [[gilet de haute visibilité|high-visibility vest]] BEFORE getting out.
- Everyone gets out on the side away from traffic.
- Shelter behind the [[glissière de sécurité|crash barrier]].
- Call from an orange emergency phone (every 2 km or so).
# The triangle
= 30 m | minimum distance behind the car on an ordinary road
Never on a motorway, and never if placing it puts you in danger.
# On a level crossing
Get everyone out, then use the phone at the crossing to stop the trains.
! The vest lives in the cabin, not in the boot. Fine: €135.

R-tunnel;R;Tunnels, hills and level crossings;Tunnels, descentes, passages à niveau
@ drive:tunnel car=.28 speed=70
# Tunnels
Dipped headlights, no U-turn, no stopping, a bigger gap, listen to the radio messages. If there is a fire: engine off, leave the key, walk to the [[issue de secours|emergency exit]].
# Steep descents
@ sign:A16,C26a
Use [[frein moteur|engine braking]]. In an automatic: manual mode, "L" or "B". Constant braking overheats the brakes. The [[voie de détresse|escape lane]] is for vehicles whose brakes fail.
# Level crossings
@ sign:A7,A8
Fence = with barriers. Steam train = without barriers. A flashing red light means stop at once, even if the barrier is still up.
= 4 points | and €135 for ignoring a stop signal at a crossing
! Never queue on the rails. Wait until there is room on the other side.

U-ped;U;Pedestrians;Les piétons
@ drive:town cross ped=.33@.45 speed=40
You must give way to a pedestrian who is crossing, OR who clearly shows they want to.
= 6 points | and €135 for refusing. That is your whole new licence
- Never overtake a vehicle that has stopped at a crossing.
- A person pushing a bike counts as a pedestrian. A person riding one doesn't.
- Children are small, can't judge speed, and run after balls. Older people need more time.
- No crossing within 50 m? They may cross elsewhere, and you still have to let them pass once they are doing so.
@ sign:A13b,C20a
! Triangle = crossing coming up. Blue square = the crossing is right here.

U-bike;U;Cyclists and e-scooters;Cyclistes et EDPM
@ drive:town bikelane bike=.4 speed=30
= 1 m | side gap in town
= 1,5 m | side gap outside towns
- You may straddle a solid line to pass a cyclist, if you can see far enough.
- Cyclists may ride two abreast, except at night, when someone wants to overtake, or when conditions demand it.
- Some lights let cyclists go on red (small triangle with a yellow bike).
@ sign:B22a,C113,M12F
- [[EDPM|electric scooters and similar]]: 14 or older, 25 km/h max, one person, no headphones, not on pavements.
- Check your right blind spot before EVERY right turn.
! Round blue sign = cyclists MUST use the lane. Square = they may.

U-moto;U;Motorbikes and heavy vehicles;Motos, poids lourds, bus
@ drive:town truck=.5@-.75 speed=0
- Motorbikes are narrow, quick, and easily hidden by your windscreen pillar. Look twice.
- [[Circulation inter-files|riding between lanes]]: legal in dense traffic on motorways and dual carriageways limited to 70 or more, at up to 50 km/h.
- Lorry blind spots ([[angles morts|blind spots]]): right side, right in front, right behind. A sticker marks them on the vehicle.
- Lorries swing wide to turn. Never squeeze in beside them.
- In town, let a bus pull out of its stop.
- Trams have priority over you.
# Emergency vehicles
Siren AND blue light = give way at once.
@ sign:C6,A9
! Passing a breakdown or emergency vehicle with its lights on, on the roadside: slow down and change lane if you can ([[corridor de sécurité|safety corridor]]).

P-parking;P;Stopping and parking;Arrêt et stationnement
@ sign:B6a1,B6d
- [[Arrêt|stopping]]: brief, driver at or near the wheel, to let someone in or out or to load.
- [[Stationnement|parking]]: anything else. If you walk away, you're parked.
- One bar: no parking. A cross: no stopping at all.
- Solid yellow kerb line: no stopping or parking. Broken yellow: no parking.
- [[Zone bleue|blue zone]]: free but limited, with a disc.
# Three levels of illegal parking
= 35 € | "gênant": double parked, in front of a garage
= 135 € | "très gênant": pavement, crossing, cycle lane, disabled bay
= 3 points | "dangereux": bend, hilltop, junction, plus €135
- More than 7 days in the same spot is [[stationnement abusif|over-long parking]].
- Keep 5 m clear before a pedestrian crossing.
! Hazard lights never make parking legal.

P-leave;P;Getting in and out safely;S'installer et quitter le véhicule
@ drive:town park bike=.42@.05 speed=0
# Before driving
Seat, headrest, wheel, mirrors, belt, in that order. Walk around the car: tyres, lights, children, obstacles.
# Leaving an automatic
- Foot on the brake, selector on P, [[frein de stationnement|parking brake]], engine off.
- Check mirror and blind spot BEFORE opening the door. Open with the far hand.
- Children get out on the pavement side.
- On a slope, turn the wheels towards the kerb.
Never leave a child or an animal in a parked car. The temperature becomes dangerous within minutes.
! If your door hits a cyclist, you are responsible.

M-lamps;M;Dashboard warning lights;Les voyants du tableau de bord
@ dash:oil,temp,brake,battery,airbag,belt
RED = [[arrêt immédiat|stop at once]] as soon as it is safe.
- Oil: stop, engine off.
- Coolant temperature: stop, let it cool, never open the cap while hot.
- Brake: release the parking brake. Still on? Don't drive.
- Battery: charging fault, you'll soon break down.
@ dash:engine,abs,esp,tyre,fuel,fogr
ORANGE = have it checked soon, drive carefully.
@ dash:dipped,side,fogf,main
GREEN or BLUE = something is switched on. Blue is main beam.
! Orange rear fog light and green front fog lights are easily mixed up. Rear is orange.

M-tyres;M;Tyres and fluids;Pneus et niveaux
= 1,6 mm | minimum tread depth
= 1 × month | check the pressure, cold
- The recommended pressure is on a sticker in the driver's door frame or fuel flap.
- Under-inflated: longer braking, more fuel, overheating, can burst. Edges wear.
- Over-inflated: less grip. The centre wears.
- Before a loaded or long trip, raise the pressure as the sticker says.
- On one [[essieu|axle]], both tyres must be identical in brand, size and type.
# Fluids
- [[Huile moteur|engine oil]]: cold engine, flat ground, between MIN and MAX.
- [[Liquide de refroidissement|coolant]]: cold engine only.
- [[Liquide de frein|brake fluid]]: a dropping level means worn pads or a leak.
- [[Lave-glace|washer fluid]]: check it often, use a winter type against frost.
! A tyre that was just driven reads about 0.3 bar high. Never deflate a hot tyre.

M-auto;M;Your automatic gearbox;La boîte automatique
The code exam is the same for manual and automatic. These points help with the driving test too.
- [[P – stationnement|P for parking]], [[R – marche arrière|R for reverse]], [[N – point mort|N for neutral]], [[D – marche avant|D for drive]].
- Start with your foot on the brake, in P (or N).
- The car creeps forward in D when you release the brake.
- Downhill: manual mode, L or B for engine braking. Never N.
- Right foot only, for both pedals.
= 78 | the code on your licence: automatics only
= 13 h | minimum driving lessons for an automatic (20 h for manual)
= 7 h | later course to unlock manual cars, no new test
! Questions about the clutch ([[embrayage|clutch]]) and gears ([[rapports|gears]]) can still appear in your code exam.

M-aids;M;ABS, ESP and driving aids;Les aides à la conduite
@ dash:abs,esp
- [[ABS|anti-lock brakes]]: the wheels don't lock, so you can still steer while braking hard. It doesn't always shorten the distance.
- [[ESP|stability control]]: brakes individual wheels to correct a skid.
- [[AFU|emergency brake assist]]: gives full braking force when you hit the pedal fast.
- [[Régulateur|cruise control]] holds a speed. [[Limiteur|speed limiter]] stops you going over one.
- Adaptive cruise control also keeps a gap.
Avoid cruise control in the rain, in heavy traffic or when tired.
! Active safety avoids the crash (ABS, ESP, tyres). Passive safety protects you during it (belt, airbag, headrest).

S-belts;S;Belts, airbags and headrests;Ceinture, airbags, appuie-tête
@ dash:belt,airbag
The belt is compulsory for everyone, everywhere, front and back.
= 3 points | and €135 for a driver without a belt
- The driver is responsible for all passengers under 18.
- Lap strap on the hips, diagonal strap on the shoulder, no twist, no thick coat.
- Headrest top level with the top of your head.
- Keep 25 cm between your chest and the wheel. Hands at quarter past nine.
- At 50 km/h, an unbelted crash is like falling from the 3rd floor.
! An airbag doesn't replace the belt. Without a belt it can injure you.

S-kids;S;Children and loads;Enfants et chargement
= 10 | age until which a child needs a suitable seat, in the back
- Rear-facing until at least 15 months (i-Size standard).
- A rear-facing baby may ride in front ONLY if the airbag is off.
- [[ISOFIX|child seat anchor points]] reduce fitting mistakes.
- Child locks on the rear doors.
# Loads
- Heavy items low and against the back seat. In a crash at 50 km/h, an object "weighs" 20 times more.
- Anything sticking out more than 1 m at the back must be marked. Nothing may stick out at the front.
- A loaded car: higher tyre pressure, lower headlight beam, longer braking.
! The driver pays €135 for each child not properly secured.

A-pas;A;The PAS method;Protéger, alerter, secourir
@ sign:CE1,CE2a
# Protéger
Hazards, vest, triangle at 30 m (not on a motorway), engine off, no smoking. Move nobody unless there is immediate danger.
# Alerter
= 15 | SAMU, medical emergencies
= 18 | fire service, accidents
= 112 | everywhere in Europe
= 114 | by text message, for deaf people
Say where, what happened, how many people and their condition. Don't hang up first.
# Secourir
- Heavy bleeding: press directly on the wound.
- Unconscious but breathing: [[position latérale de sécurité (PLS)|recovery position]].
- Not breathing: [[massage cardiaque|chest compressions]], 100 to 120 a minute, and a [[défibrillateur|defibrillator]].
- Conscious: don't move them, talk to them, cover them. No food or drink.
- Never remove a motorcyclist's helmet.
! Protect ALWAYS comes first in the exam, even if someone looks badly hurt.
! Not helping is a crime: [[non-assistance à personne en danger|failure to assist a person in danger]].

E-eco;E;Eco-driving;L'éco-conduite
- Look far ahead and lift off early: [[frein moteur|engine braking]] uses almost no fuel.
- Accelerate gently and keep a steady speed.
- Check tyre pressure monthly and take off empty roof racks.
- Switch off if you stop for more than about 20 seconds.
- Air conditioning costs up to 10% more on the road and 25% in town.
- The first kilometres with a cold engine use the most and pollute the most. Walk short trips.
= 10 km/h less | on the motorway saves up to about 1 litre per 100 km
! In eco-driving questions, the smooth answer is nearly always the right one. Coasting in neutral is wrong.

E-critair;E;Pollution, Crit'Air and ZFE;Pollution, Crit'Air et ZFE
[[Vignette Crit'Air|air-quality sticker]]: ranks vehicles from 0 (electric) to 5 by fuel and age. Stuck on the lower right of the windscreen.
- [[ZFE|low-emission zone]]: a city area where the most polluting vehicles may be banned.
- During pollution peaks, prefects can lower limits by 20 km/h and allow only some Crit'Air classes ([[circulation différenciée|restricted traffic]]).
- CO₂ warms the climate. Fine particles and NOx harm health.
- Never pour oil or battery acid away. Take them to a [[déchetterie|recycling centre]].
! ZFE rules are politically unstable: parliament voted to scrap the zones in 2026, but the Constitutional Council struck that down in May. The zones remain, and details vary by city.

D-points;D;Points and your first three years;Le permis à points
@ sign:SR3d
= 6 | points when you start
= 12 | after 3 clean years (+2 a year)
= 3 years | probation (2 with conduite accompagnée)
- "A" sticker on the rear left, 110/100/80 limits, 0.2 g/l alcohol.
- Lose 3 points or more in one go: compulsory course within 4 months (letter 48N).
- Zero points: licence invalid (letter 48SI). Wait at least 6 months and start again.
- A voluntary course gives back up to 4 points, once a year.
- One lost point returns after 6 months without any offence.
# What costs what
- 1 point: straddling a solid line, speeding by 5 to 19 km/h
- 2 points: speeding by 20 to 29
- 3 points: phone, no belt, tailgating, crossing a solid line, speeding by 30 to 39
- 4 points: red light, stop, no entry, refusing priority, speeding by 40 to 49
- 6 points: alcohol, drugs, refusing a pedestrian, speeding by 50 or more
! Going 50 km/h or more over the limit has been a criminal offence since 29 December 2025.

D-papers;D;Papers, insurance and accidents;Documents et assurance
# Show at a roadside check
- Driving licence and [[certificat d'immatriculation (carte grise)|registration certificate]].
- No insurance card: since 1 April 2024 the police check a database.
# Insurance
Minimum: [[responsabilité civile (au tiers)|third-party liability]]. It pays for harm to others, not to your car. No insurance = criminal offence.
# After an accident
- Fill in the [[constat amiable|accident report form]], on paper or in the e-constat app.
- Send it within 5 working days (2 for a theft).
- If someone is hurt, call the emergency services.
# Roadworthiness test
[[Contrôle technique|roadworthiness test]]: before the car turns 4, then every 2 years.
= 3,5 t | maximum vehicle weight with a B licence, 9 seats at most
! Never leave after an accident. [[Délit de fuite|hit and run]] costs 6 points and possible prison.
`;
