/**
 * VaultKey passphrase wordlist.
 *
 * Bundled locally with the app — no network requests, no external APIs.
 * Words are short, common, and easy to type. Duplicates are removed at build
 * time by the `WORDLIST` construction below.
 */

const RAW = `
able acid acorn actor adapt add adept adobe adopt adrift after again agent agile
air alarm album alert algae alien alive alley almond aloe alpha also amber amble
amend amino ample amuse anchor angel angle ankle anthem anvil apex apple april
apron arbor arcade arch arctic arena argue arise armor army aroma arrow art ash
aside asset atlas atom attic auburn audio audit august aunt auto autumn avenue
avoid awake award aware awning axis axle azure bacon badge bagel baker balance
balcony bald ballad bamboo banana band banjo banner barge barley barn basil
basin basket bass bat batch bath baton bay beach beacon bead beam bean bear beat
beaver bed beech beetle begin behave belt bench bend berry beside best beta
better beyond bicycle bill binder birch bird biscuit bison bite bitter black
blade blanket blaze blend bless blink block bloom blossom blue blur blush board
boat bobcat body boil bold bolt bonus book boost booth border boss bottle
boulder bounce bow bowl box brain brake branch brass brave bread breeze brick
bridge brief bright bring brisk broad bronze brook broom brown brush bubble
bucket buddy budget buffalo bug build bulb bulk bundle bunker burst bus bush
butter button buyer cabin cable cactus cadet cage cake calm camel camera camp
canal candle cane canoe canvas canyon cap cape car carbon card cargo carol
carpet carrot carve case cash cask cast castle cat catch cause cave cedar cell
cement census center cereal chain chair chalk champ chance change chapel charm
chart chase cheese chef cherry chess chest chief chill chime chip choice choir
chorus chrome cider cinema circle citrus city civic claim clam clamp clan clap
class claw clay clean clear clerk click cliff climb clock cloth cloud clover
club clue coach coal coast coat cobalt cocoa code coffee coil coin cold collar
colony color colt column comb comet comfort comic compass cone coral cord cork
corn corner cosmic cost cotton couch cougar count courage course court cousin
cover cow coyote cozy crab crack craft crane crate crawl cream credit creek crew
crib cricket crimson crisp crop cross crowd crown cruise crumb crust crypt
crystal cube cue cup curl curry curve cushion custom cycle cypress dagger daily
dairy daisy dance dandy danger dark dart dash data dawn day deal dean debate
debris decade decide deck decor deep deer defend degree delay delta demand denim
dense dentist depart depend deposit depth desert design desk detail detect
device dial diamond diary dice diesel diet dig digital dill dime diner dinner
direct dirt dish disk ditch dive dock doctor dodge dog dollar dolphin dome
domino donate donkey door dose dot double dough dove down dozen draft dragon
drama draw dream dress drift drill drink drive drop drum dry duck duet dune dusk
dust duty dwarf dwell eager eagle early earn earth ease east easy echo eclipse
edge edit effort egg eight elbow elder elect elegant element elite elk elm else
email ember emerald emit empty enact enamel end energy engine enjoy enough
ensure enter entry envy epic equal equip era erase errand escape essay estate
etch ethics evening event ever every evolve exact exam exceed excess exchange
excite exempt exhale exhibit exile exist exit expand expert explain export
expose extend extra eye fabric face fact fade fair falcon fall false fame
family fan fancy far farm fashion fast fate father fault favor feast feather
fence fern ferry festival fetch fever fiber fiction field fig figure file fill
film filter final finch find finger finish fire firm first fiscal fish fist fit
five fix flag flame flare flash flat flavor fleet flesh flex flight flint float
flock flood floor flour flow flower fluid flute fly foam focus fog foil fold
folk follow font food foot force forest forge fork form fort forum fossil
foster found four fox frame free fresh friend fringe frog front frost fruit fuel
full fun fund fungus funny fur future gadget gain galaxy gallery game gap garage
garden garlic gate gather gauge gaze gear gecko gem gentle genuine germ ghost
giant gift ginger giraffe give glacier glad glance glass glaze gleam glide globe
gloom glory glove glow glue goal goat gold golf gong good goose gorge gospel
govern gown grab grace grade grain grand grant grape graph grasp grass gravel
gray great green greet grid grief grill grin grip grit grocery groove ground
group grove grow guard guess guest guide guitar gulf gull gust habit hail hair
half hall halt hammer hand handy happy harbor hard hare harm harp harvest hat
hatch haven hawk hazel head heal health heart heat heavy hedge height helmet
help hemp herb herd hero hidden high hike hill hint hip hire hive hobby hockey
hold hole hollow holly home honest honey hood hoof hook hope horizon horn horse
hospital host hotel hour house hover hub huge human humble humid humor hunt
hurdle hurry hut hybrid hymn ice icon idea ideal idle igloo image impact import
impress inch include income index indoor infant inform inhale initial ink inlet
inner input insect inside insight inspect instant intact intend invest invite
iris iron island issue item ivory ivy jacket jade jaguar jam jar jazz jelly jet
jewel job jog join joke jolly journal joy judge juice jumbo jump junior juniper
junk jury just kayak keen keep kelp kernel kettle key kick kid kind king kiosk
kiss kite kitten knee knife knight knit knob knot know koala lab label labor
lace ladder lady lagoon lake lamb lamp land lane lantern lap laptop larch large
laser last late latch later laugh launch laundry lava law lawn layer lazy lead
leaf league leak lean leap learn lease leather leave ledge left legacy legend
lemon lend length lens lentil leopard less lesson letter level lever liberty
library license lid life lift light like lilac lily limb lime limit line linen
link lion liquid list listen liter little live lizard load loaf loan lobby local
lock locker lodge loft log logic lonely long look loop loose lord lose lotus
loud love lower loyal luck lumber lunar lunch lung lyric machine magic magnet
maid mail main major make mammal manage mango manor mantle maple marble march
margin marine market marsh mask mason mast match math matrix matter mature maze
meadow meal mean measure meat medal media medium meet melody melon melt member
memory mend mentor menu mercy merge merit merry mesa mesh message metal meteor
method middle midnight might mild mile milk mill mimic mind mine mint minute
mirror mist mix moat mobile model modern modest moist mold moment monitor monkey
month mood moon moose moral more morning mosaic moss most motion motor mound
mount mouse mouth move movie much muffin mug mule muscle museum music must
mustard myth nail name napkin narrow nation native nature near neat neck nectar
need needle neon nerve nest net never new news next nice niche nickel night
nimble noble node noise nomad noon normal north nose note notice novel now
number nurse nut oak oasis oat obey object oblige observe ocean octopus odd
offer office often oil olive omega onion online only onward opal open opera
opinion option orange orbit orchard order organ origin otter ounce outdoor outer
output outside oval oven over owl own oxygen oyster pace pack pad paddle page
paint pair palace pale palm panda panel panic pantry paper parade parcel parent
park parlor parrot part party pass past pasta patch path patient patrol pattern
pause pave paw peace peach peak peanut pear pearl pebble pecan pedal peer
pelican pen pencil penny people pepper perch perfect period permit person pet
petal phase phone photo phrase piano pick picnic picture pie piece pier pigeon
pile pilot pin pine pink pint pioneer pipe pistol pit pitch pixel pizza place
plain plan plank plant plaster plate play plaza pleasant pledge plenty plot plow
plum plus pocket poem point polar pole police polish pond pony pool popcorn
poppy porch port portal post pot potato pottery pouch pound pour powder power
prairie praise prank prawn pray precise prefer premium press pretty prevent
price pride prime print prism private prize probe problem process produce
profile program project promise proof proper protect proud prove prune public
pudding puddle puff pull pulse pump pumpkin punch pupil puppy pure purple purse
push puzzle pyramid quail quake quality quarry quart queen quest question quick
quiet quill quilt quip quit quiz quota rabbit raccoon race rack radar radio
radish raft rail rain raise rake rally ramp ranch random range rank rapid rare
rate raven ray razor reach read ready real reason rebel recall recipe record
recover red reed reef refine reform refuge regard region regret rehearse reign
relax relay relief remain remark remedy remind remote render renew rent repair
repeat replace reply report request rescue reserve reset resist resolve resort
respect rest result retire return reveal review reward rhythm ribbon rice rich
ride ridge rifle right rigid rim ring rinse ripe ripple rise risk river road
roast robin robot rock rocket rod rodeo rogue role roll roof room root rope rose
rotate rough round route row royal rubber ruby rug rule rumor run runner rural
rush rust sable sacred saddle safe sage sail saint salad salmon salt sample sand
sane sap sapphire sash satin sauce save saw scale scan scarf scene scent scholar
school science scope score scout scrap screen script scroll sculpt sea seal
search season seat second secret sector secure seed seek seem segment select
self sell seminar send senior sense sentry series serve session settle seven
shade shadow shaft shake shallow shape share shark sharp shave shed sheep sheet
shelf shell shelter shield shift shine ship shirt shock shoe shoot shop shore
short shoulder shout show shower shrimp shrine shrub shuttle side sierra sight
sign silent silk silver simple since sing single sink sir siren sister site six
size skate sketch ski skill skin skip skirt sky slate sled sleek sleep sleeve
slice slide slight slim slope slot slow small smart smile smoke smooth snack
snail snake snap snow soap social sock socket soda soft soil solar sold soldier
solid solo solve sonar song soon sort soul sound soup source south space spare
spark speak spear special speech speed spell sphere spice spider spike spin
spiral spirit split spoke sponge spoon sport spot spray spread spring sprout
spruce spur square squash squid stable stack stadium staff stage stair stamp
stand star start state station statue stay steady steam steel steep stem step
stereo stick still sting stir stitch stock stone stool stop store storm story
stove strap straw stream street strength stretch strict stride strike string
strip strong studio study stump style sugar suit summer summit sun sunny sunset
super supply support sure surf surge survey swamp swan swap swarm sweater sweep
sweet swift swim swing switch sword symbol syrup system table tackle tactic tag
tail tailor take tale talent talk tall tank tape target task taste tavern tax
tea teach team tear tech teeth tell temple tempo ten tenant tennis tent term
terrain test text thank thaw theme theory thick thin thing think third thorn
thread three thrive throat throne throw thumb thunder ticket tide tidy tiger
tight tile timber time tiny tip tire title toast today toe together token
tomato tone tongue tonight tool tooth top topic torch total touch tour towel
tower town trace track trade traffic trail train tram trap travel tray treat
tree trend trial tribe trick trim trip trophy tropic trout truck true trumpet
trunk trust truth tube tulip tumble tuna tundra tunnel turbo turkey turn turtle
tusk tutor twelve twenty twig twin twist two type union unique unit unity
unlock until upon upper upset urban urge usage use useful usher usual utensil
vacant vacuum vague valid valley value valve van vanilla vapor variety vase
vast vault vector velvet vendor venture verb verify verse vessel veteran vibrant
victory video view village vine vinyl violet violin virtue visible vision visit
vital vivid vocal voice volume vote vowel voyage wafer wage wagon waist wait
wake walk wall walnut want warm warn wash wasp watch water wave wax way weather
weave web wedge weed week weight welcome weld well west whale wheat wheel where
whip whisk whisper white whole wide widget width wild willow win wind window
wing wink winter wire wisdom wise wish wit wolf wonder wood wool word work world
worm worth wrap wren wrist write yard yarn year yeast yellow yes yield yoga
yogurt young youth zebra zenith zero zest zinc zone zoo
`;

export const WORDLIST: readonly string[] = Object.freeze(
  Array.from(new Set(RAW.split(/\s+/).filter((word) => word.length >= 3))),
);

export const WORDLIST_SIZE = WORDLIST.length;
