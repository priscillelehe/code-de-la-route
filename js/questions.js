// Exam-style questions written for this app. French first, English after "//".
// Block:  id ; theme ; picture recipe
//         question        * right answer     - wrong answer      > explanation in English
// Themes: L road rules, C driver, R road, U other users, E environment, P parking,
//         M mechanics, A first aid, S safety equipment, D general rules
window.Q_TEXT = String.raw`
L1;L;top:v=S:me:up,E:blue:up
À cette intersection sans signalisation, je dois céder le passage au véhicule bleu. // At this junction with no signs, I must give way to the blue vehicle.
* Oui // Yes
- Non // No
> No signs means "priorité à droite": give way to anyone coming from your right. The blue car is on your right.

L2;L;top:v=S:me:up,W:yellow:up
À cette intersection sans signalisation : // At this junction with no signs:
* je passe avant le véhicule jaune // I go before the yellow vehicle
- je cède le passage au véhicule jaune // I give way to the yellow vehicle
> The yellow car comes from your left, so you are on ITS right. It must give way. Still check that it really does.

L3;L;drive:sign=AB1 speed=50
Ce panneau annonce une intersection où : // This sign announces a junction where:
* je dois céder le passage à droite // I must give way to the right
- je suis prioritaire // I have priority
- je dois marquer l'arrêt // I must stop
> The black X in a red triangle means "priorité à droite". Slow down and look right.

L4;L;drive:sign=AB2 speed=70
Avec ce panneau, je suis prioritaire : // With this sign, I have priority:
* à la prochaine intersection seulement // at the next junction only
- à toutes les intersections // at every junction
> The thick arrow works for ONE junction. The yellow diamond (AB6) is the one that lasts all along the road.

L5;L;drive:sign=AB6 speed=80
Je circule sur une route à caractère prioritaire. // I am on a priority road.
* Les usagers venant des autres routes doivent me céder le passage // Users from other roads must give way to me
* Je reste prioritaire jusqu'au panneau de fin de priorité // I keep priority until the end-of-priority sign
- Je suis prioritaire à la prochaine intersection seulement // I have priority only at the next junction
- Le stationnement est autorisé sur la chaussée hors agglomération // Parking on the carriageway outside town is allowed
> The yellow diamond gives lasting priority. Outside towns, parking on the carriageway of a priority road is forbidden.

L6;L;drive:sign=AB4 stopline=.4 speed=20
À ce panneau : // At this sign:
* je m'arrête même si la voie est libre // I stop even if the way is clear
* je cède le passage à droite et à gauche // I give way to the right and to the left
- je peux passer lentement si personne ne vient // I can roll through slowly if nobody is coming
> A stop means wheels completely still at the line. Rolling through costs €135 and 4 points.

L7;L;top:arms=ESW v=S:me:left,W:yellow:up sign=S:AB3a lines=Sd
Je tourne à gauche. Je dois : // I am turning left. I must:
* céder le passage au véhicule jaune // give way to the yellow vehicle
- m'arrêter obligatoirement // stop in every case
- passer en premier // go first
> "Cédez le passage" means giving way to both sides. You only stop if someone is coming, which is the case here.

L8;L;top:round v=S:me,R:blue:20 sign=S:AB3a
À l'entrée de ce carrefour à sens giratoire : // At the entrance to this roundabout:
* je cède le passage aux véhicules venant de ma gauche // I give way to vehicles coming from my left
- je suis prioritaire car j'arrive de la droite // I have priority because I come from the right
- je marque toujours l'arrêt // I always stop
> With the "Cédez le passage" sign, vehicles already in the ring have priority. In a ring you travel anticlockwise, so they come from your left.

L9;L;top:round v=S:me
Dans un giratoire, pour prendre la troisième sortie, à gauche : // On a roundabout, to take the third exit, on the left:
* je mets le clignotant gauche en entrant // I signal left when entering
* je mets le clignotant droit après avoir passé la sortie précédente // I signal right after passing the exit before mine
- je ne mets aucun clignotant // I do not signal at all
> Going beyond "straight on": signal left and use the left lane, then signal right just before your exit. Check your blind spot before crossing to the outside.

L10;L;top:v=S:me:left,N:blue:up light=S:green
Le feu est vert et je tourne à gauche. // The light is green and I am turning left.
* Je cède le passage au véhicule bleu // I give way to the blue vehicle
- Je passe avant le véhicule bleu // I go before the blue vehicle
> When turning left, you cross the path of oncoming traffic, so they go first, even when your light is green.

L11;L;drive:town light=orange speed=45
Le feu est orange fixe. Je dois : // The light is steady amber. I must:
* m'arrêter, si je peux le faire sans danger // stop, if I can do so safely
- accélérer pour passer // speed up to get through
- passer sans changer d'allure // continue at the same speed
> In France amber means STOP. You may only continue if you are so close that stopping would be dangerous.

L12;L;light:blink
Ce feu clignote en orange. // This light is flashing amber.
* Je ralentis // I slow down
* J'applique les panneaux ou la priorité à droite // I follow the signs, or priority to the right
- Je m'arrête et j'attends le vert // I stop and wait for green
> The lights are not controlling the junction. Any priority sign on the pole applies. If there is none, it is priorité à droite.

L13;L;light:redarrow
Le feu est rouge avec une flèche jaune clignotante à droite. Je peux : // The light is red with a flashing amber arrow to the right. I can:
* tourner à droite en cédant le passage // turn right while giving way
- aller tout droit // go straight on
- tourner à droite en étant prioritaire // turn right with priority
> The arrow lets you go in that direction only, at low speed. Pedestrians and all other users keep priority over you.

L14;L;agent:face
L'agent est de face. // The officer is facing me.
* Je m'arrête // I stop
- Je passe // I go
- Je passe si le feu est vert // I go if the light is green
> Officer seen from the front or the back = a "wall" = stop. The officer overrides lights and signs.

L15;L;agent:side
L'agent est de profil. Le feu est rouge. // The officer is side-on. The light is red.
* Je peux passer // I can go
- Je dois attendre le feu vert // I must wait for the green light
> Side-on = an open door = go. Order of authority: officer, then lights, then signs, then markings.

L16;L;agent:arm
L'agent lève le bras verticalement. Je ne suis pas encore engagé. // The officer raises an arm straight up. I have not entered the junction yet.
* Je m'arrête // I stop
- J'accélère pour passer // I speed up to get through
> A raised arm works like an amber light for everyone: stop. If you are already in the junction, clear it.

L17;L;drive:line=cont truck=.4 speed=60
Le camion roule lentement. Je peux le dépasser. // The lorry is driving slowly. I can overtake it.
- Oui // Yes
* Non // No
> A solid white line may be neither crossed nor straddled, however slow the vehicle in front is.

L18;L;drive:line=mixR car=.35 speed=80
La visibilité est bonne et personne ne vient en face. Je peux dépasser. // Visibility is good and nobody is coming. I can overtake.
* Oui // Yes
- Non // No
> With a mixed line, look at the line closest to YOU. Here the broken line is on your side, so you may cross it.

L19;L;drive:line=mixL car=.35 speed=80
Je peux commencer un dépassement. // I can start overtaking.
- Oui // Yes
* Non // No
> The line on your side is solid, so you can't cross. Drivers coming the other way can.

L20;L;drive:arrows line=warn car=.35 speed=80
Les flèches au sol m'indiquent : // The arrows on the road tell me:
* que je dois me rabattre // that I must move back in
* l'approche d'une ligne continue // that a solid line is coming
- que je peux dépasser // that I can overtake
> "Flèches de rabattement" announce a solid line. Finish any overtaking now and don't start a new one.

L21;L;drive:sign=B14-50,M2 speed=50
Cette limitation s'applique : // This limit applies:
* sur la distance indiquée par le panonceau // over the distance shown on the plate
- à partir de 50 mètres après le panneau // starting 50 metres after the sign
> Two arrows on the plate = "étendue", how LONG it lasts. A plate with no arrows = "distance", how far BEFORE it starts.

L22;L;drive:sign=EB10 speed=62
En entrant dans cette agglomération, je roule au maximum à : // On entering this town, my maximum speed is:
- 30 km/h // 30 km/h
* 50 km/h // 50 km/h
- 70 km/h // 70 km/h
> The town-name sign alone sets the 50 km/h limit. No "50" sign is needed.

L23;L;drive:sign=EB20 speed=50
Je sors de l'agglomération sur une route à double sens. Je peux rouler jusqu'à : // I am leaving town on a two-way road. I can drive at up to:
* 80 km/h // 80 km/h
- 90 km/h // 90 km/h
- 110 km/h // 110 km/h
> The general limit on a two-way road without a central barrier is 80. Some departments have put 90 back on certain roads, and there you will see a sign.

L24;L;drive:motorway rain speed=95 truck=.25
Il pleut. Sur cette autoroute, permis depuis 5 ans, je roule au maximum à : // It is raining. On this motorway, with a licence held for 5 years, my maximum is:
- 100 km/h // 100 km/h
* 110 km/h // 110 km/h
- 130 km/h // 130 km/h
> Rain lowers the limits: motorway 130 to 110, dual carriageway 110 to 100, and roads at 90 to 80.

L25;L;drive:motorway sign=motorway speed=100
J'ai mon permis depuis 6 mois. Sur autoroute par temps sec, je roule au maximum à : // I have had my licence for 6 months. On a dry motorway my maximum is:
* 110 km/h // 110 km/h
- 120 km/h // 120 km/h
- 130 km/h // 130 km/h
> During the probationary period: 110 on motorways, 100 on dual carriageways, 80 on other roads.

L26;L;drive:fog speed=42 car=.22
La visibilité est inférieure à 50 mètres. La vitesse est limitée à 50 km/h : // Visibility is below 50 metres. The speed limit is 50 km/h:
* sur toutes les routes // on all roads
* y compris sur autoroute // including motorways
- seulement en agglomération // only in towns
> The 50/50 rule: if you see less than 50 m, you drive at 50 at most, everywhere.

L27;L;drive:motorway speed=130 car=.18
Sur autoroute, par temps sec, sur terrain plat, la voie la plus à gauche impose une vitesse minimale de : // On a flat, dry motorway, the leftmost lane has a minimum speed of:
- 60 km/h // 60 km/h
* 80 km/h // 80 km/h
- 110 km/h // 110 km/h
> The left lane requires at least 80 km/h in good conditions. On the motorway as a whole, driving abnormally slowly is an offence too.

L28;L;drive:town sign=B30 speed=30
Dans cette zone, je peux rencontrer : // In this zone, I may meet:
* des cyclistes à contresens dans les rues à sens unique // cyclists coming the other way in one-way streets
* des priorités à droite // priority-to-the-right junctions
- des piétons prioritaires partout sur la chaussée // pedestrians with priority everywhere on the road
> Pedestrians have priority over the WHOLE road in a "zone de rencontre" (20 km/h), not in a zone 30.

L29;L;drive:town sign=B52 ped=.35@.1 speed=20
Dans cette zone : // In this zone:
* la vitesse est limitée à 20 km/h // the speed limit is 20 km/h
* les piétons sont prioritaires sur la chaussée // pedestrians have priority on the road
- je peux stationner partout // I can park anywhere
> Zone de rencontre: 20 km/h, pedestrians first (except over trams), parking only in marked spaces.

L30;L;drive:sign=B15 on=.22 speed=40
Un véhicule arrive en face. // A vehicle is coming towards me.
* Je lui cède le passage // I give way to it
- Il doit me céder le passage // It must give way to me
> The RED arrow points to the direction that must wait. It is on the right-hand side, going your way: that is you.

L31;L;drive:sign=C18 speed=50 on=.12
À ce passage étroit : // At this narrow section:
* je suis prioritaire // I have priority
* je reste prudent, l'autre conducteur peut s'engager // I stay careful, the other driver may go
- je dois m'arrêter // I must stop
> Blue square with your arrow in white = you go first. Priority never means forcing your way through.

L32;L;drive:sign=B3 car=.35 speed=70
Avec ce panneau, je peux dépasser : // With this sign, I can overtake:
- une voiture // a car
* un vélo // a bicycle
* une moto sans side-car // a motorbike without a sidecar
> The sign bans overtaking motor vehicles with more than two wheels. Any solid line still applies.

L33;L;drive:town sign=B1 speed=30
Je peux m'engager dans cette rue. // I can enter this street.
- Oui // Yes
* Non // No
> "Sens interdit" bans entry from your side. Entering costs €135 and 4 points.

L34;L;sign:B21-1,B21c1
Ces deux panneaux ont exactement la même signification. // These two signs mean exactly the same thing.
- Oui // Yes
* Non // No
> Straight arrow: turn right immediately, BEFORE the sign. Bent arrow: turn right at the NEXT junction.

L35;L;drive:works sign=B14-50 line=yellow speed=50
Dans cette zone de travaux, je suis : // In these roadworks, I follow:
* le marquage jaune // the yellow markings
- le marquage blanc // the white markings
> Yellow means temporary, and temporary signs and markings override the permanent white ones.

L36;L;top:v=S:me:up,W:fire:up light=S:green
Les pompiers arrivent avec sirène et gyrophare bleu. Mon feu est vert. // A fire engine arrives with siren and blue lights. My light is green.
* Je leur cède le passage // I give way to them
- Je passe, mon feu est vert // I go, my light is green
> Priority vehicles using BOTH siren and blue lights go first whatever the signs say. Help them pass, without putting anyone in danger.

L37;L;drive:motorway car=.3@-1 truck=.35 speed=110
Pour dépasser le camion, je dois : // To overtake the lorry, I must:
* contrôler mes rétroviseurs // check my mirrors
* vérifier l'angle mort à gauche // check my left blind spot
* mettre le clignotant gauche // signal left
- accélérer au-delà de la limitation si nécessaire // go over the speed limit if necessary
> Mirrors, blind spot, signal. You may never exceed the limit, not even to finish overtaking.

L38;L;drive:crest tractor=.3 speed=25
Je suis un tracteur à l'approche d'un sommet de côte. Je peux le dépasser. // I am behind a tractor near the top of a hill. I can overtake it.
- Oui // Yes
* Non // No
> At the top of a hill you can't see oncoming traffic, so overtaking is forbidden unless your lane doesn't cross into theirs.

L39;L;stop:50,14,14
Sur route sèche à 50 km/h, la distance d'arrêt est d'environ : // On a dry road at 50 km/h, the stopping distance is about:
- 15 mètres // 15 metres
* 25 mètres // 25 metres
- 50 mètres // 50 metres
> Exam shortcut for stopping distance: tens × tens. 5 × 5 = 25 m (measured: about 28 m). Reaction distance shortcut: tens × 3 = 15 m. On a wet road, allow about half as much again.

L40;L;drive:motorway car=.25 speed=130
À 130 km/h, l'intervalle de sécurité de 2 secondes correspond à environ : // At 130 km/h, the 2-second safety gap is about:
- 36 mètres // 36 metres
* 73 mètres // 73 metres
- 130 mètres // 130 metres
> Tens × 6 gives the 2-second distance: 13 × 6 = 78, so about 73 to 78 m. On motorways that is two dashes of the emergency-lane line.

L41;L;drive:night on=.15 speed=80
La nuit, je croise un véhicule. J'utilise : // At night, I meet an oncoming vehicle. I use:
* les feux de croisement // dipped headlights
- les feux de route // main-beam headlights
- les feux de position seuls // sidelights only
> Switch from "feux de route" to "feux de croisement" as soon as you could dazzle someone: oncoming OR in front of you.

L42;L;drive:tunnel car=.25 speed=70
Dans un tunnel, je dois : // In a tunnel, I must:
* allumer les feux de croisement // turn on dipped headlights
* respecter les distances de sécurité // keep my safety distance
- allumer les feux de route // turn on main beam
> Dipped headlights are compulsory, even if the tunnel is lit. Main beam is banned.

L43;L;drive:rain speed=70 car=.3
Il pleut fort. Je peux utiliser : // It is raining heavily. I can use:
* les feux de croisement // dipped headlights
* les feux de brouillard avant // front fog lights
- le feu de brouillard arrière // rear fog light
> REAR fog light: fog or snow only, NEVER in rain, because it dazzles and hides your brake lights. A favourite trap.

L44;L;top:rails v=S:me:up,W:tram:up:-40
À cette intersection sans feu, je cède le passage au tramway. // At this junction with no lights, I give way to the tram.
* Oui // Yes
- Non // No
> Trams have priority over you, even from the left. They can't swerve and need a long distance to stop.

L45;L;drive:town bus=.4@.3 speed=40
En agglomération, le bus met son clignotant gauche pour quitter l'arrêt. // In town, the bus signals left to leave its stop.
* Je ralentis et je le laisse partir // I slow down and let it go
- J'accélère pour passer avant lui // I speed up to pass before it
> In towns you must let buses pull out from a marked stop.

L46;L;drive:town light=green car=.32@0 speed=0
Le feu est vert mais l'intersection est encombrée. // The light is green but the junction is blocked.
* J'attends avant le carrefour // I wait before the junction
- Je m'engage, le feu est vert // I go in, the light is green
> Never enter a junction if you might get stuck in it.

L47;L;sign:B14,C4a,B25
Quel panneau impose une vitesse maximale ? // Which sign sets a maximum speed?
* Le panneau rond bordé de rouge // The round one with a red border
- Le panneau carré bleu // The blue square one
- Le panneau rond bleu // The round blue one
> Red circle = maximum. Blue square = advised speed. Blue circle = MINIMUM speed.

L48;L;drive:sign=A7 rails speed=50
À l'approche de ce passage à niveau : // Approaching this level crossing:
* je ralentis // I slow down
* je m'engage seulement si je peux le dégager // I only enter if I can clear it
- je peux passer quand les feux rouges clignotent si la barrière est levée // I can go when the red lights flash if the barrier is still up
> Flashing red = absolute stop, even if the barrier hasn't moved yet.

C1;C;drive:night speed=80 main
La fatigue au volant provoque : // Tiredness at the wheel causes:
* une baisse de la vigilance // reduced alertness
* un temps de réaction plus long // a longer reaction time
* un rétrécissement du champ de vision // a narrower field of vision
- une meilleure concentration // better concentration
> Stop at least every 2 hours. The only cure for drowsiness is sleep.

C2;C;
En permis probatoire, le taux d'alcool maximal autorisé est inférieur à : // During the probationary period, the alcohol level must be below:
* 0,2 g/l de sang // 0.2 g/l of blood
- 0,5 g/l de sang // 0.5 g/l of blood
- 0,8 g/l de sang // 0.8 g/l of blood
> In practice that means zero drinks: a single glass can put you over 0.2.

C3;C;
Un verre d'alcool standard servi dans un bar contient environ : // A standard bar measure contains about:
* 10 g d'alcool pur // 10 g of pure alcohol
- 25 g d'alcool pur // 25 g of pure alcohol
- 50 g d'alcool pur // 50 g of pure alcohol
> Beer, wine or whisky: every standard glass holds about 10 g and raises your level by 0.20 to 0.25 g/l on average.

C4;C;
Pour éliminer l'alcool plus vite, je peux : // To get rid of alcohol faster, I can:
- boire du café // drink coffee
- prendre une douche froide // take a cold shower
- faire du sport // exercise
* rien : seul le temps agit // nothing: only time works
> The body removes about 0.10 to 0.15 g/l per hour. Nothing speeds it up.

C5;C;
Le taux d'alcool est maximal, après un repas, au bout d'environ : // After a meal, the alcohol level peaks after about:
- 15 minutes // 15 minutes
- 30 minutes // 30 minutes
* 1 heure // 1 hour
> About 30 minutes on an empty stomach, about 1 hour with food.

C6;C;drive:town speed=50 gps car=.3
En conduisant, je tiens mon téléphone en main pour lire un message. Je risque : // While driving, I hold my phone to read a message. I risk:
* une amende // a fine
* un retrait de 3 points // losing 3 points
- rien si je suis arrêté au feu rouge // nothing if I am stopped at a red light
> €135 and 3 points. Being stopped at a light still counts as driving.

C7;C;
Au volant, je peux utiliser : // At the wheel, I can use:
- une oreillette // an earpiece
- un casque audio // headphones
* un système intégré au véhicule // a system built into the car
> Anything IN or ON your ears is banned: €135 and 3 points. Built-in hands-free is legal but still distracts you.

C8;C;
En conditions normales, le temps de réaction moyen d'un conducteur attentif est d'environ : // In normal conditions, an alert driver's average reaction time is about:
* 1 seconde // 1 second
- 3 secondes // 3 seconds
- 5 secondes // 5 seconds
> Alcohol, tiredness, drugs or a phone push it to 2 seconds or more.

C9;C;
Ce pictogramme « niveau 3 » rouge sur une boîte de médicament signifie : // The red "level 3" pictogram on a medicine box means:
- Soyez prudent // Be careful
- Soyez très prudent // Be very careful
* Attention, danger : ne pas conduire // Warning, danger: do not drive
> Level 1 yellow: careful. Level 2 orange: ask a doctor or pharmacist. Level 3 red: do not drive.

C10;C;
La consommation de cannabis avant de conduire est : // Using cannabis before driving is:
* interdite, quelle que soit la quantité // forbidden, whatever the amount
- autorisée en petite quantité // allowed in small amounts
- autorisée après une heure // allowed after one hour
> There is no legal threshold for drugs. A positive saliva test is a serious offence and costs 6 points.

C11;C;drive:motorway speed=130
Quand la vitesse augmente, mon champ de vision : // When speed increases, my field of vision:
* se rétrécit // narrows
- s'élargit // widens
- ne change pas // does not change
> About 100° at 40 km/h but only about 30° at 130 km/h: "tunnel vision".

C12;C;drive:sun speed=70
Je suis ébloui par le soleil. // I am dazzled by the sun.
* Je ralentis // I slow down
* Je baisse le pare-soleil // I lower the sun visor
- Je maintiens mon allure // I keep my speed
> Slow down gradually. A clean windscreen and sunglasses help, but category 4 sunglasses are banned for driving.

C13;C;
Mon permis porte la mention 01 (correction de la vue). Pour conduire, je dois porter : // My licence carries code 01 (sight correction). To drive, I must wear:
* mes lunettes ou mes lentilles // my glasses or contact lenses
- rien si la route est connue // nothing if I know the road
> Code 01 is an obligation. Code 78, which you will have, limits you to automatic cars.

C14;C;
Le régulateur de vitesse est déconseillé : // Cruise control is not advised:
* en circulation dense // in heavy traffic
* sur route glissante // on a slippery road
- sur autoroute dégagée // on a clear motorway
> It delays your reaction because your foot is away from the brake. Fine on a quiet, dry motorway.

R1;R;drive:rain speed=90
L'aquaplanage est favorisé par : // Aquaplaning is made more likely by:
* une vitesse élevée // high speed
* des pneus usés // worn tyres
* des pneus sous-gonflés // under-inflated tyres
- une conduite lente // slow driving
> The tyre can't clear the water and floats on it. Ease off the accelerator, hold the wheel straight, don't brake hard.

R2;R;drive:snow speed=30 car=.25
Sur la neige, avec une boîte automatique : // On snow, with an automatic gearbox:
* j'accélère très doucement // I accelerate very gently
* j'augmente les distances de sécurité // I increase my safety distance
- je freine fort pour m'arrêter plus vite // I brake hard to stop sooner
> Everything must be gentle. Use the "snow/winter" mode if your car has one.

R3;R;drive:motorway truck=.3@1 sign=C28-3 speed=100
Je suis sur la voie d'insertion. Je dois : // I am on the slip road joining. I must:
* accélérer pour atteindre la vitesse du trafic // speed up to match the traffic
* céder le passage aux véhicules sur l'autoroute // give way to vehicles on the motorway
- m'arrêter avant de m'insérer // stop before joining
> Match the traffic's speed, signal left, check mirror and blind spot, slot in. They have priority.

R4;R;drive:motorway bau speed=0
En panne sur la bande d'arrêt d'urgence, je dois : // Broken down on the emergency lane, I must:
* allumer les feux de détresse // turn on the hazard lights
* mettre mon gilet avant de sortir // put on my vest before getting out
* m'abriter derrière la glissière // shelter behind the barrier
- poser le triangle derrière la voiture // place the triangle behind the car
> No triangle on the motorway: walking there is deadly. Get out on the right-hand side and call from an orange emergency phone.

R5;R;drive:sign=A16 speed=50
En descente, avec une boîte automatique, pour ménager les freins : // Going downhill in an automatic, to spare the brakes:
* je sélectionne un rapport inférieur (mode manuel, L ou B) // I select a lower ratio (manual mode, L or B)
- je passe au point mort (N) // I shift into neutral (N)
- je freine en continu // I brake continuously
> Low ratio = engine braking. Neutral removes it and is dangerous. Constant braking overheats the brakes.

R6;R;drive:motorway sign=A24 truck=.35 speed=110
Par vent latéral fort, je dois être attentif : // In a strong crosswind, I must watch out:
* en dépassant un camion // when overtaking a lorry
* en sortant d'un tunnel // when leaving a tunnel
* en passant sur un pont // when crossing a bridge
- seulement dans les virages // only in bends
> Wherever the shelter suddenly starts or stops, the car gets pushed sideways. Slow down and hold the wheel firmly.

R7;R;drive:fog speed=50
Dans le brouillard, je peux allumer : // In fog, I can turn on:
* les feux de croisement // dipped headlights
* les feux de brouillard avant // front fog lights
* le feu de brouillard arrière // rear fog light
- les feux de route // main beam
> Main beam reflects off the fog and blinds you.

R8;R;drive:sign=A4 speed=70
À l'approche de ce panneau : // Approaching this sign:
* je ralentis // I slow down
* j'évite les freinages brusques // I avoid harsh braking
- je freine fort dans le virage // I brake hard in the bend
> Danger signs: about 150 m ahead outside towns, about 50 m in towns.

R9;R;drive:motorway speed=110
J'ai manqué ma sortie d'autoroute. // I missed my motorway exit.
* Je continue jusqu'à la sortie suivante // I carry on to the next exit
- Je recule sur la bande d'arrêt d'urgence // I reverse on the emergency lane
- Je fais demi-tour // I make a U-turn
> Never reverse or turn round on a motorway. The next exit costs you minutes at worst.

R10;R;drive:tunnel car=.3 speed=30
Un incendie se déclare devant moi dans un tunnel. // A fire breaks out in front of me in a tunnel.
* J'arrête le moteur et je laisse la clé sur place // I stop the engine and leave the key in the car
* Je rejoins une issue de secours // I go to an emergency exit
- Je fais demi-tour // I make a U-turn
> Leave the car and walk to a marked emergency exit. Smoke kills faster than fire.

R11;R;sign:B26
Avec ce panneau, les chaînes à neige sont obligatoires : // With this sign, snow chains are compulsory:
* sur au moins deux roues motrices // on at least two driving wheels
- sur les quatre roues // on all four wheels
- sur les roues arrière // on the rear wheels
> Chains go on the DRIVEN wheels, usually the front ones. In mountain areas winter equipment is compulsory from 1 November to 31 March.

R12;R;sign:C62,C64d2
Je n'ai pas de badge de télépéage. Je peux utiliser la voie marquée d'un « t ». // I have no electronic toll badge. I can use the lane marked "t".
- Oui // Yes
* Non // No
> The orange "t" is for badge holders. Take a lane with the green arrow, ticket, coins or card symbol.

U1;U;drive:town cross ped=.33@.5 speed=40
Ce piéton attend et regarde vers moi. Je dois : // This pedestrian is waiting and looking towards me. I must:
* m'arrêter pour le laisser traverser // stop and let them cross
- passer car il n'est pas engagé // go, as they have not stepped out
> You must give way to anyone crossing OR clearly showing they want to. Penalty: €135 and 6 points.

U2;U;drive:town cross van=.42 ped=.31@.3 speed=30
La camionnette s'arrête avant le passage piéton. // The van stops before the pedestrian crossing.
* Je ne la dépasse pas // I do not overtake it
* Un piéton peut être masqué // A pedestrian may be hidden
- Je la dépasse rapidement // I overtake it quickly
> A vehicle that stops at a crossing is hiding someone. Assume a pedestrian is there.

U3;U;drive:town bike=.4 speed=30
En agglomération, pour dépasser ce cycliste, je laisse au moins : // In town, to overtake this cyclist, I leave at least:
- 50 cm // 50 cm
* 1 mètre // 1 metre
- 1,50 mètre // 1.5 metres
> 1 m in town, 1.5 m outside. If there isn't room, wait behind.

U4;U;drive:line=cont bike=.4 speed=50
Hors agglomération, pour dépasser ce cycliste, je peux chevaucher la ligne continue. // Outside town, to overtake this cyclist, I may straddle the solid line.
* Oui, si la visibilité est suffisante // Yes, if visibility is good enough
- Non, jamais // No, never
> A real exception: you may STRADDLE (chevaucher) a solid line to pass a cyclist, if you can see well enough. Not cross it completely.

U5;U;top:town v=S:me:right,S:bike:up:-24
Je tourne à droite. Le cycliste continue tout droit. // I am turning right. The cyclist is going straight on.
* Je le laisse passer // I let them go first
- Je tourne avant lui // I turn before them
> When you turn, everyone going straight keeps priority. Check your right mirror AND blind spot.

U6;U;top:town v=S:me:right zebra=E
Je tourne à droite et des piétons traversent la rue où je m'engage. // I am turning right and pedestrians are crossing the street I am entering.
* Je leur cède le passage // I give way to them
- Ils doivent me céder le passage // They must give way to me
> Drivers who turn give way to pedestrians crossing the street they turn into.

U7;U;drive:town ball=.5 park speed=30
Un ballon roule sur la chaussée. // A ball rolls onto the road.
* Je freine et je me prépare à m'arrêter // I brake and get ready to stop
- Je klaxonne et je passe // I sound the horn and go on
> After a ball comes a child.

U8;U;drive:motorway moto=.4@-.5 car=.3 truck=.3@-1 speed=30
Sur autoroute en circulation dense, un motard remonte entre les files. // On a busy motorway, a motorcyclist rides between the lanes.
* Je contrôle mes rétroviseurs avant de changer de voie // I check my mirrors before changing lanes
* Je maintiens ma trajectoire // I hold my line
- Je me décale pour l'empêcher de passer // I move over to block them
> "Circulation inter-files" has been legal nationwide since January 2025 in dense traffic, at up to 50 km/h, on motorways and dual carriageways limited to 70 or more.

U9;U;drive:town truck=.5@-.75 speed=0
Je suis arrêté à droite d'un camion au feu. Le conducteur peut ne pas me voir. // I am stopped on the right side of a lorry at the lights. The driver may not see me.
* Oui // Yes
- Non // No
> Lorry blind spots: right side, just in front, just behind. If you can't see the driver in the mirror, the driver can't see you.

U10;U;
Une trottinette électrique peut rouler : // An electric scooter may ride:
* sur une piste cyclable // on a cycle path
- sur le trottoir, sauf autorisation // on the pavement, unless authorised
* à 25 km/h maximum // at 25 km/h maximum
> EDPM rules: 14 or older, alone, 25 km/h max, no headphones, cycle lanes when they exist.

U11;U;drive:town light=red bike=.42@0 speed=0
Le sas devant la ligne d'arrêt est réservé : // The box in front of the stop line is reserved for:
* aux cyclistes // cyclists
- aux motos // motorbikes
- aux véhicules électriques // electric vehicles
> "Sas vélo". Stop at the first line. Stopping in the box is treated like running the red light.

U12;U;drive:tractor=.35 line=dash side speed=25
Le tracteur se déporte à gauche avant l'intersection. Il peut : // The tractor moves left before the junction. It may:
* tourner à gauche // turn left
* tourner à droite en se déportant pour manœuvrer // turn right, swinging wide first
- m'inviter à le dépasser // be inviting me to overtake
> Long vehicles swing out before turning. Hang back until you understand the manoeuvre.

U13;U;
Une personne aveugle avec une canne blanche s'apprête à traverser. // A blind person with a white cane is about to cross.
* Je m'arrête et je la laisse traverser // I stop and let them cross
- Je klaxonne pour la prévenir // I sound the horn to warn them
> The horn would only frighten or confuse them.

E1;E;drive:motorway speed=120
Réduire ma vitesse de 130 à 120 km/h permet : // Slowing from 130 to 120 km/h allows me to:
* de consommer moins // use less fuel
* de polluer moins // pollute less
- d'augmenter la consommation // use more fuel
> Over 100 km that costs only about 4 minutes and saves up to about a litre of fuel.

E2;E;
Pour consommer moins, je dois : // To use less fuel, I should:
* vérifier la pression des pneus // check tyre pressure
* retirer la galerie inutilisée // remove an unused roof rack
* anticiper les ralentissements // anticipate slowdowns
- laisser tourner le moteur à l'arrêt // leave the engine idling
> An empty roof rack can add around 10%, a full roof box more. Under-inflated tyres also waste fuel.

E3;E;
Je suis arrêté plus de 20 secondes environ (hors circulation). Pour limiter la pollution : // I am stopped for more than about 20 seconds (not in traffic). To limit pollution:
* je coupe le moteur // I switch off the engine
- je laisse le moteur tourner // I leave the engine running
> The Stop & Start system does this for you automatically.

E4;E;
La vignette Crit'Air classe les véhicules selon : // The Crit'Air sticker ranks vehicles by:
* leurs émissions polluantes // their polluting emissions
- leur vitesse maximale // their top speed
- leur puissance // their power
> Needed in low-emission zones (ZFE) and during pollution alerts with "circulation différenciée". The colour and number depend on fuel and age.

E5;E;
La climatisation augmente la consommation de carburant. // Air conditioning increases fuel consumption.
* Oui // Yes
- Non // No
> Up to about 10% more on the road and 25% in town. Aim for 4 to 5 °C less than outside.

E6;E;
Une conduite agressive en ville peut augmenter la consommation d'environ : // Aggressive driving in town can raise fuel use by about:
- 5 % // 5%
* 40 % // 40%
- 100 % // 100%
> Up to about 40% in town and 20% on the open road. Gentle acceleration and engine braking save the most.

P1;P;sign:B6a1,B6d
Quel panneau autorise un arrêt bref ? // Which sign allows a brief stop?
* Le panneau avec une seule barre // The one with a single bar
- Le panneau avec deux barres // The one with two bars
> One bar = parking banned, brief stop allowed. Cross = nothing allowed.

P2;P;
Pour quitter ma voiture à boîte automatique, je dois : // To leave my automatic car, I must:
* placer le sélecteur sur P // put the selector in P
* serrer le frein de stationnement // apply the parking brake
* couper le moteur // switch off the engine
- laisser le sélecteur sur N // leave the selector in N
> Stop, foot on the brake, P, parking brake, engine off. Take the key with you.

P3;P;drive:town park bike=.42@.05 speed=0
Je suis stationné à droite. Avant d'ouvrir ma portière, je dois : // I am parked on the right. Before opening my door, I must:
* regarder dans le rétroviseur // look in the mirror
* contrôler l'angle mort // check the blind spot
- ouvrir rapidement // open quickly
> Tip: open with the hand FURTHEST from the door. It turns your body so that you see cyclists ("Dutch reach").

P4;P;sign:B6b3
Dans cette zone, pour stationner, je dois utiliser : // To park in this zone, I must use:
* un disque de stationnement // a parking disc
- un ticket payant // a paid ticket
> Blue zone: free but limited in time. Set your arrival time on the European disc.

P5;P;
Une ligne jaune continue sur la bordure du trottoir interdit : // A solid yellow line on the kerb bans:
* le stationnement // parking
* l'arrêt // stopping
> Solid yellow = stopping and parking banned. Broken yellow = parking only is banned.

P6;P;drive:town cross park speed=0
Stationner moins de 5 mètres avant un passage piéton, hors emplacement prévu, est : // Parking less than 5 metres before a pedestrian crossing, outside a marked bay, is:
* interdit // forbidden
* très gênant // classed as "very obstructive"
- autorisé avec les feux de détresse // allowed with hazard lights
> It hides pedestrians. €135, no points, and the car can be towed.

P7;P;
Sur la voie publique, un stationnement ininterrompu au même endroit devient abusif au-delà de : // On a public road, parking non-stop in the same spot becomes "abusive" after more than:
- 24 heures // 24 hours
* 7 jours // 7 days
- 1 mois // 1 month
> More than 7 days in a row is "stationnement abusif". Local rules can set a shorter time.

P8;P;
Hors agglomération, je stationne de préférence : // Outside towns, I should preferably park:
* sur l'accotement, hors de la chaussée // on the verge, off the carriageway
- sur la chaussée, feux allumés // on the carriageway with lights on
> Off the road whenever possible. Dangerous parking (bend, hilltop) costs €135 and 3 points.

P9;P;
Dans une rue à double sens, je peux stationner : // On a two-way street, I can park:
* sur le côté droit // on the right side
- sur le côté gauche // on the left side
> In your direction of travel only. In a one-way street, both sides are possible if there is room and no sign against it.

P10;P;
Je descends une pente et je me gare le long du trottoir. Pour plus de sécurité : // I park along the kerb facing downhill. To be safer:
* je braque les roues vers le trottoir // I turn the wheels towards the kerb
* je serre le frein de stationnement // I apply the parking brake
- je laisse le sélecteur sur D // I leave the selector in D
> In an automatic, choose P as well.

M1q;M;dash:oil
Ce voyant s'allume en roulant. Je dois : // This light comes on while driving. I must:
* m'arrêter immédiatement et couper le moteur // stop immediately and switch off the engine
- rouler jusqu'au prochain garage // drive to the next garage
- attendre la prochaine révision // wait for the next service
> Oil PRESSURE lamp. RED means stop now, or the engine can be destroyed within a minute.

M2q;M;dash:engine
Ce voyant orange reste allumé. Je peux : // This orange light stays on. I can:
* continuer prudemment et faire vérifier le véhicule rapidement // carry on carefully and have the car checked soon
- continuer sans rien faire // carry on and do nothing
> Orange = a fault to have checked soon. Red = stop as soon as it is safe.

M3q;M;dash:battery
Ce voyant signale un problème : // This light shows a problem with:
* de charge de la batterie // battery charging
- de freinage // the brakes
- de température du moteur // engine temperature
> Usually the alternator or its belt. The car will soon run out of electricity.

M4q;M;dash:temp
Ce voyant rouge s'allume. // This red light comes on.
* Je m'arrête dès que possible // I stop as soon as possible
- J'ouvre immédiatement le bouchon du liquide de refroidissement // I open the coolant cap immediately
* J'attends que le moteur refroidisse // I wait for the engine to cool
> Overheating. Opening the cap while hot can spray boiling liquid on you.

M5q;M;dash:tyre
Ce voyant signale : // This light shows:
* une pression de pneu insuffisante // low tyre pressure
- une panne de l'ABS // an ABS fault
- une porte ouverte // an open door
> Stop, look at the tyres, and inflate when they are cold.

M6q;M;dash:main,dipped
Le voyant bleu correspond : // The blue light stands for:
* aux feux de route // main beam
- aux feux de croisement // dipped headlights
- aux feux de brouillard // fog lights
> Blue = main beam, the one that dazzles others. Green = lights you can use around other people.

M7q;M;dash:fogr
Ce voyant orange correspond : // This orange light stands for:
* au feu de brouillard arrière // the rear fog light
- aux feux de brouillard avant // the front fog lights
- aux feux de détresse // the hazard lights
> Rear fog = orange, beams pointing right. Front fog = green, beams pointing left.

M8q;M;dash:brake
Ce voyant rouge peut signaler : // This red light may mean:
* un frein de stationnement serré // the parking brake is on
* un niveau de liquide de frein trop bas // the brake fluid is too low
- une ampoule grillée // a blown bulb
> Release the parking brake first. If it stays on, stop: your brakes may fail.

M9q;M;
La profondeur minimale des rainures d'un pneu est de : // The minimum tyre tread depth is:
- 1 mm // 1 mm
* 1,6 mm // 1.6 mm
- 3 mm // 3 mm
> Look for the small wear blocks inside the grooves ("témoins d'usure"). If the tread is level with them, replace the tyre.

M10q;M;
Je contrôle la pression des pneus : // I check tyre pressure:
* à froid // when they are cold
* environ une fois par mois // about once a month
* avant un long trajet // before a long trip
- juste après avoir roulé longtemps // right after a long drive
> When driven warm, add 0.3 bar to the recommended value and never let air out of a warm tyre.

M11q;M;
L'ABS permet : // ABS lets me:
* de garder le contrôle de la direction en freinant // keep steering while braking
- de toujours raccourcir la distance de freinage // always shorten the braking distance
> ABS stops the wheels from locking. In an emergency, press hard and keep pressing. A vibrating pedal is normal.

M12q;M;
Le premier contrôle technique d'une voiture neuve a lieu : // A new car's first roadworthiness test takes place:
- dans les 2 ans // within 2 years
* dans les 6 mois avant ses 4 ans // in the 6 months before it turns 4
- à ses 10 ans // when it is 10 years old
> After that, every 2 years.

M13q;M;
Sur une boîte automatique, la position R sert : // On an automatic gearbox, position R is for:
* à reculer // reversing
- à rouler normalement // normal driving
- à stationner // parking
> P = parking, R = reverse (marche arrière), N = neutral (point mort), D = drive (marche avant).

M14q;M;
Je vérifie le niveau d'huile moteur : // I check the engine oil level:
* moteur froid // with the engine cold
* sur un sol plat // on level ground
- moteur en marche // with the engine running
> The level must be between the MIN and MAX marks on the dipstick (jauge). This is also asked at the driving test.

A1q;A;
L'ordre correct des actions devant un accident est : // The correct order of actions at an accident is:
* protéger, alerter, secourir // protect, alert, help
- secourir, alerter, protéger // help, alert, protect
- alerter, secourir, protéger // alert, help, protect
> Remember "PAS": Protéger, Alerter, Secourir.

A2q;A;
Une victime est inconsciente et respire. Je dois : // A casualty is unconscious and breathing. I must:
* la mettre en position latérale de sécurité // put them in the recovery position
- commencer un massage cardiaque // start chest compressions
- lui donner à boire // give them a drink
> PLS (recovery position) keeps the airway open. Then call for help and keep watching their breathing.

A3q;A;
Une victime ne répond pas et ne respire pas. Je dois : // A casualty does not respond and is not breathing. I must:
* faire alerter les secours // get someone to call for help
* commencer les compressions thoraciques // start chest compressions
* demander un défibrillateur // ask for a defibrillator
- la mettre en position latérale de sécurité // put them in the recovery position
> Rate: 100 to 120 compressions a minute. 30 compressions then 2 breaths, or compressions only if you aren't trained.

A4q;A;
Une victime saigne abondamment. Je dois : // A casualty is bleeding heavily. I must:
* appuyer directement sur la plaie // press directly on the wound
* allonger la victime // lay the casualty down
- laver la plaie // wash the wound
> Press hard, with cloth or a gloved hand, until help arrives. A tourniquet (garrot) is a last resort on a limb.

A5q;A;
Un motard blessé porte son casque et est conscient. // An injured motorcyclist is conscious and wearing a helmet.
* Je ne retire pas son casque // I do not remove the helmet
- Je retire son casque // I remove the helmet
> Taking it off could worsen a neck injury.

A6q;A;
Pour alerter les secours, je peux composer : // To call for help, I can dial:
* le 15 // 15
* le 18 // 18
* le 112 // 112
- le 36 // 36
> 15 = SAMU (medical), 17 = police, 18 = fire service, 112 = all of Europe, 114 = by text for deaf people.

A7q;A;
Au téléphone avec les secours, je dois : // On the phone with the emergency services, I must:
* indiquer le lieu précis // give the exact location
* préciser le nombre de victimes et leur état // give the number and condition of casualties
* attendre avant de raccrocher // wait before hanging up
- raccrocher le premier // hang up first
> Hang up only when they tell you to.

A8q;A;
Je peux déplacer une victime : // I may move a casualty:
* en cas de danger immédiat (incendie, sur-accident) // in immediate danger (fire, second collision)
- pour dégager la route // to clear the road
- pour qu'elle soit plus à l'aise // to make them more comfortable
> Otherwise never. You could damage the spine.

S1;S;dash:belt
La ceinture de sécurité est obligatoire : // The seat belt is compulsory:
* à l'avant // in the front
* à l'arrière // in the back
* en ville // in town
> Everywhere, for everyone. The driver loses 3 points and pays €135 if THEY aren't belted. An adult passenger pays their own fine.

S2;S;
Un enfant doit voyager dans un dispositif de retenue adapté jusqu'à : // A child must travel in a suitable restraint until:
- 6 ans // age 6
* 10 ans // age 10
- 14 ans // age 14
> Under 10s also travel in the back, with a few exceptions (no rear seats, rear belts missing, or back already full of under-10s).

S3;S;
Un bébé peut être installé à l'avant, dos à la route : // A baby can be placed in the front, rear-facing:
* si l'airbag passager est désactivé // if the passenger airbag is switched off
- dans tous les cas // in every case
- jamais // never
> An inflating airbag would hit the back of the seat and could kill the baby.

S4;S;
Mon passager de 12 ans n'est pas attaché. Qui est responsable ? // My 12-year-old passenger is not belted. Who is responsible?
* Le conducteur // The driver
- L'enfant // The child
> The driver is responsible for every passenger under 18: €135 per unbelted child.

S5;S;
L'appuie-tête est bien réglé quand son sommet est : // The headrest is correctly set when its top is:
* au niveau du haut de la tête // level with the top of the head
- au niveau de la nuque // level with the back of the neck
> It limits whiplash ("coup du lapin").

S6;S;
Quels équipements sont obligatoires dans la voiture ? // Which items are compulsory in the car?
* Un gilet de haute visibilité // A high-visibility vest
* Un triangle de présignalisation // A warning triangle
- Un extincteur // A fire extinguisher
- Une roue de secours // A spare wheel
> The vest must be within reach INSIDE the cabin, not in the boot.

S7;S;
Le régulateur de vitesse adaptatif : // Adaptive cruise control:
* maintient une distance avec le véhicule devant // keeps a distance from the vehicle ahead
- me permet de lâcher le volant // lets me let go of the wheel
- remplace ma vigilance // replaces my attention
> Driver aids help you. You stay fully responsible.

S8;S;
L'ESP agit : // ESP acts:
* en cas de perte de trajectoire // when the car starts leaving its path
- sur la pression des pneus // on tyre pressure
> It brakes individual wheels to stop a skid. It can't beat physics if you are going far too fast.

S9;S;
Un airbag est efficace seulement si : // An airbag only works properly if:
* je porte ma ceinture // I am wearing my seat belt
* je suis à au moins 25 cm du volant // I sit at least 25 cm from the wheel
- je tiens le haut du volant avec les bras tendus // I hold the top of the wheel with straight arms
> Hold the wheel at "9h15" (quarter past nine), arms slightly bent.

D1;D;
À l'obtention du permis, j'ai : // When I get my licence, I have:
* 6 points // 6 points
- 8 points // 8 points
- 12 points // 12 points
> You reach 12 after 3 years without losing points (2 years after conduite accompagnée).

D2;D;
En période probatoire, je perds 3 points ou plus en une seule infraction. // On a probationary licence, I lose 3 points or more in a single offence.
* Je dois suivre un stage de sensibilisation // I must take an awareness course
- Mon permis est annulé // My licence is cancelled
> You receive a registered letter ("48N") and have 4 months to take the course. Your fine is then refunded.

D3;D;
Après un accident matériel, je dois envoyer le constat amiable à mon assurance dans les : // After an accident with damage only, I must send the accident report to my insurer within:
- 24 heures // 24 hours
* 5 jours ouvrés // 5 working days
- 30 jours // 30 days
> 2 working days for a theft. Never sign a report you disagree with.

D4;D;
L'assurance minimale obligatoire couvre : // The compulsory minimum insurance covers:
* les dommages causés aux autres // damage caused to others
- les dégâts de ma propre voiture // damage to my own car
- mes propres blessures quand je suis responsable // my own injuries when I am at fault
> "Responsabilité civile", or "assurance au tiers". Your own damage needs extra cover.

D5;D;
Lors d'un contrôle, je dois pouvoir présenter : // At a roadside check, I must be able to show:
* mon permis de conduire // my driving licence
* le certificat d'immatriculation // the registration certificate
- la carte verte d'assurance // the green insurance card
> The green card and windscreen sticker were abolished on 1 April 2024: police check insurance in a database. Older books still list the insurance certificate.

D6;D;
Le disque « A » à l'arrière est obligatoire : // The "A" sticker on the back is compulsory:
* pendant la période probatoire // during the probationary period
- pendant 1 an seulement // for 1 year only
- uniquement sur autoroute // only on motorways
> 3 years, or 2 after conduite accompagnée. Fixed at the rear left. Fine: €35.

D7;D;
Avec un permis B limité à la boîte automatique, je peux conduire une voiture à boîte manuelle. // With a B licence limited to automatics, I can drive a manual car.
- Oui // Yes
* Non // No
> Code 78 means automatics only. A 7-hour course at a driving school removes the restriction, with no new test.

D8;D;
Avec le permis B, je peux conduire un véhicule dont le PTAC est de : // With a B licence, I can drive a vehicle with a maximum authorised weight of:
* 3 500 kg maximum // 3,500 kg at most
- 7 500 kg maximum // 7,500 kg at most
> And at most 9 seats including the driver. A trailer up to 750 kg is always fine.

D9;D;
Refuser de céder le passage à un piéton entraîne un retrait de : // Refusing to give way to a pedestrian costs:
- 2 points // 2 points
- 4 points // 4 points
* 6 points // 6 points
> 6 points is a new driver's whole licence.

D10;D;
Un excès de vitesse de moins de 5 km/h entraîne : // Speeding by less than 5 km/h leads to:
* une amende // a fine
- un retrait de 1 point // losing 1 point
> Since 1 January 2024 there is no point loss below 5 km/h over, but the fine remains.

D11;D;
Un conducteur novice est contrôlé à 0,3 g/l d'alcool. Il risque : // A new driver is tested at 0.3 g/l of alcohol. They risk:
* une amende de 135 € // a €135 fine
* un retrait de 6 points // losing 6 points
- rien, la limite est de 0,5 g/l // nothing, the limit is 0.5 g/l
> In the first year, losing 6 points cancels the licence, and you start again from the code.
`;
