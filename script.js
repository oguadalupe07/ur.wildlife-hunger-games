const animals = {
  squirrel: {
    species: "Eastern gray squirrel",
    short: "squirrel",
    story: "Everything I Buried",
    namePrompt: "Name your squirrel",
    defaultName: "your squirrel",
    stats: { condition: 100, food: 35, canopy: 75 },
    statLabels: { condition: "Condition", food: "Stored food", canopy: "Canopy access" },
    pressures: [],
    help: "Keeping mature nut-producing trees and connected canopy gives squirrels food, shelter, and more ways to move without dropping to the ground or crossing roads.",
    rounds: [
      {
        place: "SEPTEMBER • RIVER CAMPUS",
        title: "You need to start storing food.",
        text: "There are acorns everywhere right now, which is great because Rochester winter is coming whether you are ready or not. You can put most of your effort into one really good area, or spread your caches out.",
        choices: [
          { title: "Cache near the biggest oak trees", note: "Best food now, but the area is close to a road.", effects: { food: 28 }, flags: ["roadCache"], pressure: "food concentrated near roads", result: "You find a lot of acorns and bury most of them in the same general area. Efficient. Hopefully nothing happens to that area." },
          { title: "Cache around the residence halls", note: "Less natural food, more people, more easy scraps.", effects: { food: 18, condition: 3 }, flags: ["dormCache"], pressure: "human feeding and high-traffic spaces", result: "The food situation is weird but honestly pretty good. Some of it is acorns. Some of it is definitely not squirrel food." },
          { title: "Spread your caches between several tree patches", note: "More work, but you are not depending on one place.", effects: { food: 22, condition: -5 }, flags: ["spreadCache"], result: "You spend more energy moving around, but your food is not all sitting in one place." }
        ]
      },
      {
        place: "OCTOBER • CAMPUS GROUNDS",
        title: "A mature tree comes down.",
        text: "You did not vote on this. One of the larger trees in the area is removed during campus work. For you, that is food, cover, a travel route, and maybe part of where you stored things.",
        before: state => {
          state.stats.canopy -= 12;
          if (state.flags.has("roadCache")) state.stats.food -= 15;
          if (state.flags.has("spreadCache")) state.stats.food -= 6;
        },
        choices: [
          { title: "Move more food while you still can", note: "Costs energy now, lowers the chance that one area wipes you out.", effects: { condition: -7, food: 5 }, flags: ["movedFood"], pressure: "loss of mature trees", result: "You spend most of the day moving food. Not fun, but at least more of it is somewhere else now." },
          { title: "Leave the rest where it is", note: "Save energy and hope the area stays usable.", effects: { condition: 2 }, pressure: "loss of mature trees", result: "You keep the energy. Your remaining food is still where you left it." }
        ]
      },
      {
        place: "NOVEMBER • WILSON BOULEVARD",
        title: "Your best remaining cache is across the road.",
        text: "You can smell exactly where you buried it. Unfortunately, cars are also using the road. The longer route keeps you closer to trees but burns more energy.",
        choices: [
          { title: "Cross the road", note: "Fastest way to the food.", effects: { food: 22 }, chance: { probability: .28, title: "A car was also crossing.", text: name => `${cap(name)} did not make it across.`, death: true }, pressure: "vehicle traffic", result: "You make it across and get to the cache. That could have gone much worse." },
          { title: "Take the longer route through connected trees", note: "Safer from cars, not free.", effects: { condition: -9, food: 16, canopy: -2 }, pressure: "fragmented canopy", result: "It takes longer, but you stay off the road for most of the trip." },
          { title: "Forget it and use the smaller cache nearby", note: "Less travel. Less food.", effects: { food: 6 }, pressure: "resources separated by roads", result: "You stay put. You are safer tonight, but you also left your best cache sitting on the other side of the road." }
        ]
      },
      {
        place: "LATE NOVEMBER • OUTSIDE A DORM",
        title: "Someone starts feeding squirrels every day.",
        text: "This is extremely convenient. It also means more squirrels are gathering in one human-heavy spot, and everyone is getting a lot less cautious around people.",
        choices: [
          { title: "Take the easy food", note: "Free calories are free calories.", effects: { food: 18, condition: 2 }, flags: ["fedByHumans"], pressure: "human feeding and habituation", result: "Food goes up. So does the amount of time you spend around doors, sidewalks, people, and everything else that comes with them." },
          { title: "Keep using your own caches", note: "More work, but you stay on your normal route.", effects: { food: -4, condition: -3 }, result: "You keep doing what you were doing. It is less exciting, but also less crowded." }
        ]
      },
      {
        place: "JANUARY • FIRST REALLY BAD COLD SNAP",
        title: "You are staying in for a while.",
        text: "Cold weather is not new to a gray squirrel, but you still need enough stored food and a decent place to shelter. A green campus does not help much if the useful trees are gone or disconnected.",
        choices: [
          { title: "Use the mature-tree cavity you found earlier", note: "Better shelter, but it is farther from some of your food.", effects: { condition: 8, food: -12 }, needs: state => state.stats.canopy >= 45, pressure: "dependence on mature trees", result: "The cavity blocks the worst of the weather. You burn through food, but your condition holds up." },
          { title: "Stay in a leaf nest closer to your food", note: "Food is easier to reach. Shelter is worse.", effects: { condition: -12, food: -6 }, pressure: "limited secure shelter", result: "You save trips to your food, but the nest is not doing you many favors during the coldest nights." }
        ]
      },
      {
        place: "FEBRUARY • END OF WINTER",
        title: "How much did you actually make it through with?",
        text: "There is no perfect final choice here. You are basically working with whatever food, cover, and condition you have left.",
        choices: [
          { title: "Keep activity low and stretch what is left", note: "Use less energy and wait for better weather.", effects: { condition: 4, food: -10 }, result: "You keep movement low and make the rest of the food last." },
          { title: "Start ranging farther for new food", note: "More chances to eat, more exposure outside cover.", effects: { condition: -8, food: 14 }, chance: { probability: .12, title: "The extra movement caught up with you.", text: name => `${cap(name)} was hit while moving between food patches.`, death: true }, pressure: "winter movement through developed space", result: "You find more food, but you spend a lot more time moving through open ground to get it." }
        ]
      }
    ]
  },

  goose: {
    species: "Canada goose",
    short: "goose",
    story: "Against the Current",
    namePrompt: "Name your goose",
    defaultName: "your goose",
    stats: { condition: 100, partner: 100, family: 5 },
    statLabels: { condition: "Condition", partner: "Partner", family: "Eggs / goslings" },
    pressures: [],
    help: "Coexistence matters more than making every lawn goose-friendly or goose-proof. Shoreline design, feeding rules, nesting buffers, and responsible fishing can reduce conflict without treating the animals as if they are trespassing.",
    rounds: [
      {
        place: "MARCH • NEAR THE GENESEE",
        title: "You and your mate need a nest site.",
        text: "Short grass next to water is basically perfect goose habitat. It is also exactly where humans like paths, lawns, fields, and open views.",
        choices: [
          { title: "Nest beside the open lawn near the water", note: "Great visibility and food. Also a lot of people.", effects: { condition: 5 }, flags: ["busyNest"], pressure: "human activity around nesting habitat", result: "Food is easy and you can see almost everything coming. Unfortunately, almost everything is coming." },
          { title: "Use the taller shoreline vegetation", note: "Less foot traffic, less open grazing right beside the nest.", effects: { condition: -3 }, flags: ["shoreNest"], result: "The nest is quieter. Getting to the best grass takes a little more work." },
          { title: "Go farther from the busiest part of campus", note: "Less disturbance, more travel between food and water.", effects: { condition: -6 }, flags: ["quietNest"], result: "You get more space. You also spend more time moving between the things you need." }
        ]
      },
      {
        place: "APRIL • NESTING SEASON",
        title: "People keep getting too close.",
        text: "Some are just walking by. Some stop. One person comes closer because apparently seeing a nest is not enough; they also need to stand three feet from it.",
        before: state => {
          if (state.flags.has("busyNest")) state.stats.condition -= 8;
        },
        choices: [
          { title: "Stay on the nest as long as possible", note: "Protect the eggs, take the stress.", effects: { condition: -8 }, pressure: "nest disturbance", result: "The eggs stay covered. You are doing a lot of hissing this week." },
          { title: "Leave the nest briefly when people crowd it", note: "You get distance. The eggs spend more time exposed.", effects: { condition: 2, family: -1 }, pressure: "nest disturbance", result: "You get a break from the crowding, but one egg does not make it." }
        ]
      },
      {
        place: "MAY • THE EGGS HATCH",
        title: "Now everyone has to move together.",
        text: "Your goslings can walk and swim, but they cannot fly yet. The best grass is easy to reach if you use the open lawn. The quieter feeding spot means crossing more human space on foot.",
        choices: [
          { title: "Use the mowed lawn beside the river", note: "Easy grass, easy escape to water, lots of people.", effects: { family: 0, condition: 5 }, flags: ["lawnBrood"], pressure: "shared lawns and human-wildlife conflict", result: "The food is good. You also become a daily obstacle to everyone trying to use the same strip of lawn." },
          { title: "Stay closer to taller shoreline plants", note: "Less open grazing, fewer people cutting through the family.", effects: { condition: -4 }, flags: ["shoreBrood"], result: "You have more separation from people, but the feeding is not as easy." },
          { title: "Walk to a farther field", note: "More grass. More distance with goslings on foot.", effects: { condition: -5 }, chance: { probability: .18, title: "The crossing went badly.", text: () => "One gosling was struck while the family was moving across a developed area.", familyLoss: 1 }, pressure: "goslings moving through roads and paths", result: "The field is good once you get there. Moving the whole family through campus is the hard part." }
        ]
      },
      {
        place: "JUNE • MOLT",
        title: "You cannot fly right now.",
        text: "For several weeks, you and other adult geese are replacing flight feathers. The water matters more than usual because it is your fastest escape route.",
        choices: [
          { title: "Stay close to the river even when people are around", note: "Busy, but water is right there.", effects: { condition: -3 }, pressure: "human recreation during a flightless period", result: "You deal with people all day, but you do not give up your easiest escape route." },
          { title: "Move farther onto the lawn for easier feeding", note: "Better grass, farther from immediate cover.", effects: { condition: 5 }, chance: { probability: .15, title: "A loose dog gets too close.", text: () => "You get back to the water, but one gosling is separated and does not survive.", familyLoss: 1 }, pressure: "pets and recreation in shared habitat", result: "The feeding is better. Being unable to fly makes the distance back to water feel a lot longer." }
        ]
      },
      {
        place: "AUGUST • RIVER EDGE",
        title: "Your mate gets tangled in discarded fishing line.",
        text: "The line is wrapped around one leg. This is not a goose-specific problem; discarded line can injure all kinds of wildlife. It is now very specifically your problem.",
        before: state => { state.stats.partner -= 35; },
        choices: [
          { title: "Keep the family in the same visible area", note: "More people nearby means more disturbance, but also a better chance somebody notices.", effects: { condition: -4 }, chance: { probability: .55, title: "Somebody notices the line.", text: () => "A person reports the injured goose and the line is removed. Your mate is still sore, but in much better shape.", partnerGain: 25 }, pressure: "discarded fishing line", result: "You stay near the busy shoreline. It is annoying, but being visible is not always bad." },
          { title: "Move the family somewhere quieter", note: "Less stress from people, but the line is still there.", effects: { condition: -2, partner: -10 }, pressure: "discarded fishing line", result: "The area is quieter. The fishing line does not care." }
        ]
      },
      {
        place: "NOVEMBER • FIRST REAL COLD",
        title: "Your flock is starting to move.",
        text: "Your mate is still not at full strength. You can leave with the larger group, stay around Rochester as long as open water and food hold, or wait and leave later.",
        choices: [
          { title: "Leave with the flock now", note: "More movement while your mate is still recovering.", effects: { condition: -9, partner: -8 }, chance: { probability: .12, title: "The trip is too much for your mate.", text: () => "Your mate does not survive the migration attempt.", partnerDeath: true }, pressure: "human injury carrying into migration", result: "You leave with the flock. Your family is moving again, but the injury makes the trip harder." },
          { title: "Stay in Rochester for now", note: "Less travel immediately. Winter food and open water become the gamble.", effects: { condition: -4 }, chance: { probability: .18, title: "Snow covers the easiest feeding areas.", text: () => "Food gets harder to reach and everyone loses condition.", conditionLoss: 12 }, pressure: "urban wildlife relying on human-shaped winter habitat", result: "You stay. For now, there is still grass and open water." },
          { title: "Wait, then move when your mate is stronger", note: "You use more local food first and travel later.", effects: { condition: -7, partner: 5 }, result: "You wait. It costs food and time, but your mate is in better shape when you finally move." }
        ]
      }
    ]
  },

  warbler: {
    species: "Black-throated green warbler",
    short: "warbler",
    story: "False Horizons",
    namePrompt: "Name your warbler",
    defaultName: "your warbler",
    stats: { condition: 100, energy: 72, progress: 20 },
    statLabels: { condition: "Condition", energy: "Energy", progress: "Migration progress" },
    pressures: [],
    help: "Bird-safe window treatments, reducing unnecessary nighttime lighting during migration, and keeping useful layers of native trees and shrubs can make stopover habitat much safer.",
    rounds: [
      {
        place: "SEPTEMBER • 4:48 AM • OVER ROCHESTER",
        title: "You have been flying most of the night.",
        text: "This is your first fall migration. You are tired, hungry, and looking for somewhere to come down before daylight. The river corridor is darker. Campus has more visible trees, but also a lot more light.",
        choices: [
          { title: "Drop toward the darker river corridor", note: "Less artificial light, fewer obvious feeding spots from above.", effects: { energy: -5, progress: 4 }, flags: ["darkRoute"], pressure: "artificial light during night migration", result: "You come down near the river and spend less time circling the brightest part of campus." },
          { title: "Head toward the lit campus and tree cover", note: "Trees look promising and you need food soon.", effects: { energy: -2 }, flags: ["litRoute"], pressure: "artificial light during night migration", result: "The light makes the developed area easy to pick out. By dawn, you are surrounded by trees and buildings." },
          { title: "Keep flying south", note: "No stop yet. Your energy keeps dropping.", effects: { energy: -18, progress: 12 }, result: "You gain distance, but you are running low enough that the next stop is not really optional anymore." }
        ]
      },
      {
        place: "6:13 AM • RIVER CAMPUS",
        title: "You need insects.",
        text: "Black-throated green warblers forage through leaves and branches for small insects. A patch with mature trees gives you more to search than the open lawn does.",
        choices: [
          { title: "Forage in the mature trees", note: "Better feeding, but the buildings are close.", effects: { energy: 22, condition: 2 }, flags: ["treeForage"], pressure: "stopover habitat squeezed between buildings", result: "There are actually insects here. You finally get some energy back." },
          { title: "Stay in lower shrubs farther from the buildings", note: "Less food, less time near glass.", effects: { energy: 10 }, flags: ["shrubForage"], result: "You find enough to keep going, just not as much as you wanted." },
          { title: "Skip feeding and move on", note: "Fastest route south, worst option for your energy.", effects: { energy: -12, progress: 10 }, result: "You keep moving. Your migration progress looks better than your energy does." }
        ]
      },
      {
        place: "7:02 AM • COMPUTER STUDIES AREA",
        title: "The trees keep going. Except they do not.",
        text: "You see vegetation and sky ahead. Some of it is reflected in glass. A black-throated green warbler has actually been documented after colliding with the Computer Studies Building on River Campus.",
        choices: [
          { title: "Fly straight toward the reflected trees", note: "It looks like open habitat.", effects: {}, chance: { probability: .58, title: "You hit the window.", text: name => `${cap(name)} survives the impact, but not without an injury.`, conditionLoss: 45, secondaryDeathProbability: .18 }, pressure: "reflective glass", result: "This time the reflection does not fool you. You clear the area." },
          { title: "Stay low and move through shrubs first", note: "Slower, but you are not making a direct flight at the glass.", effects: { energy: -5 }, pressure: "reflective glass", result: "You move around the building instead of straight at it." }
        ]
      },
      {
        place: "MIDDAY • LANDSCAPED EDGE",
        title: "The feeding patch is weirdly quiet.",
        text: "Grounds treatment happened recently nearby. You cannot read a pesticide label. You just know there are fewer insects where you expected to find them.",
        choices: [
          { title: "Spend more time searching here", note: "Maybe you find enough food eventually.", effects: { energy: 5, condition: -4 }, pressure: "reduced insect availability", result: "You find some food, but it takes most of the time you should have been resting." },
          { title: "Move to another patch of trees", note: "Costs energy now, may pay off.", effects: { energy: 10, progress: -2 }, pressure: "fragmented feeding habitat", result: "The second patch is better. Getting between small patches keeps costing you energy." },
          { title: "Leave campus early", note: "Stop looking and keep going south.", effects: { energy: -10, progress: 14 }, result: "You leave hungry, but at least you are moving." }
        ]
      },
      {
        place: "8:41 PM • ANOTHER MIGRATION NIGHT",
        title: "The sky is clear enough to leave.",
        text: "You can keep moving tonight, or stay one more day and try to rebuild energy. Staying means another day around glass, landscaping, and people. Leaving means spending what you have left.",
        choices: [
          { title: "Leave tonight", note: "Use your energy now and gain distance.", effects: { energy: -22, progress: 32 }, result: "You get out over the city and continue south." },
          { title: "Stay one more day", note: "More time to eat, more time in the built environment.", effects: { energy: 16, progress: -3 }, chance: { probability: .15, title: "Another window gets you.", text: name => `${cap(name)} collides while moving between feeding patches the next morning.`, conditionLoss: 40, secondaryDeathProbability: .22 }, pressure: "repeated exposure to glass during stopover", result: "You get another day of feeding and rest." }
        ]
      },
      {
        place: "SOUTHBOUND",
        title: "Time to leave Rochester behind.",
        text: "Your job here was never to live on campus. You just needed it to be safe enough to eat, rest, and continue a much longer trip.",
        choices: [
          { title: "Continue south", note: "There is really only one direction left.", effects: { energy: -16, progress: 35 }, result: "You leave Rochester and continue the migration." }
        ]
      }
    ]
  },

  turtle: {
    species: "Common snapping turtle",
    short: "turtle",
    story: "Beneath the Surface",
    namePrompt: "Name your turtle",
    defaultName: "your turtle",
    stats: { condition: 100, contamination: 10, reproduction: 0 },
    statLabels: { condition: "Condition", contamination: "Contaminant exposure", reproduction: "Nesting success" },
    pressures: [],
    help: "Slowing for turtles near water, preserving reachable nesting areas, reducing water pollution, and keeping fishing line out of the environment matter a lot for an animal that can take well over a decade to reach breeding age.",
    rounds: [
      {
        place: "MAY • AGE 17 • GENESEE RIVER EDGE",
        title: "You have already survived seventeen years.",
        text: "Most of your life has been in the water. That has worked out pretty well. The trouble starts when food, fishing activity, runoff, and nesting routes all overlap with the human side of the river.",
        choices: [
          { title: "Feed near a popular fishing spot", note: "Food scraps and bait are easy to find.", effects: { condition: 6 }, flags: ["fishingArea"], pressure: "fishing gear in wildlife habitat", result: "The feeding is easy. There is also line and tackle around that did not come from the river." },
          { title: "Stay in quieter muddy shallows", note: "Less disturbance, slower feeding.", effects: { condition: 1 }, flags: ["quietWater"], result: "Nothing exciting happens. For a turtle, that is honestly fine." },
          { title: "Use the inlet after heavy rain", note: "More food washed in, along with everything else runoff carries.", effects: { condition: 5, contamination: 14 }, flags: ["runoff"], pressure: "urban runoff and waterborne contaminants", result: "There is plenty to eat after the rain. The water also carries whatever came off the surrounding developed land." }
        ]
      },
      {
        place: "SUMMER • SAME RIVER, DIFFERENT DAY",
        title: "There is fishing line below the surface.",
        text: "Discarded line can entangle wildlife or leave hooks where animals can encounter them. You are not choosing whether people littered it. You are choosing whether this feeding spot is worth staying in.",
        choices: [
          { title: "Keep feeding here", note: "Good food. Bad object to have in the water.", effects: { condition: 4 }, chance: { probability: .24, title: "You get caught on the gear.", text: () => "The hook and line cause an injury before you manage to pull free.", conditionLoss: 28 }, pressure: "discarded fishing tackle", result: "You get away with it this time." },
          { title: "Move to a quieter section", note: "Costs energy but gets you away from the gear.", effects: { condition: -5 }, result: "You leave the easy feeding spot and move on." }
        ]
      },
      {
        place: "JUNE • AGE 18 • NESTING SEASON",
        title: "You have to leave the water.",
        text: "Female snapping turtles travel over land to find open soil for nesting. The gravelly area you have used before is across a road. Your shell is useful against a lot of things. It is not useful against a car.",
        choices: [
          { title: "Cross to the familiar gravel area", note: "Known nesting ground, direct road exposure.", effects: {}, flags: ["roadNest"], chance: { probability: .32, title: "A vehicle hits you.", text: name => `${cap(name)} survived seventeen years and died crossing one road.`, death: true }, pressure: "road mortality during nesting", result: "You make it across. The nesting area is still there." },
          { title: "Search for open soil closer to the river", note: "Less road risk, less certainty that the site works.", effects: { condition: -8 }, flags: ["nearNest"], pressure: "nesting habitat altered by development", result: "You avoid the road and spend much longer looking for somewhere you can actually dig." },
          { title: "Travel farther along the river first", note: "Longer trip, chance of finding another route.", effects: { condition: -12 }, flags: ["longNest"], pressure: "fragmented nesting access", result: "You keep moving until you find another place to leave the water." }
        ]
      },
      {
        place: "LATER THAT MORNING • ON LAND",
        title: "A person notices you.",
        text: "This can go several ways. New York guidance says that when it is safe to help a turtle cross, it should be moved in the direction it was already traveling.",
        choices: [
          { title: "Keep going", note: "You are a turtle. This was already the plan.", effects: {}, chance: { probability: .45, title: "They help correctly.", text: () => "The person moves you to the side you were already trying to reach. For once, a human interaction makes the trip easier.", conditionGain: 8, reproductionGain: 8 }, pressure: "well-intended human interference", result: "The person leaves you alone and you keep going." },
          { title: "Turn back toward the river", note: "Safer immediately, but you still have eggs to lay.", effects: { condition: -6, reproduction: -8 }, result: "You get back to water. The nesting problem is not solved, just postponed." }
        ]
      },
      {
        place: "NEST SITE",
        title: "You finally find soil you can dig into.",
        text: "Open, disturbed ground can look useful for nesting even when humans plan to mow, grade, landscape, or drive over it later.",
        choices: [
          { title: "Use the open gravel shoulder", note: "Easy digging, very exposed to human activity.", effects: { reproduction: 24 }, chance: { probability: .26, title: "The site gets disturbed later.", text: () => "Part of the nest is destroyed during maintenance.", reproductionLoss: 16 }, pressure: "human disturbance of nesting sites", result: "You finish the nest and head back toward the river." },
          { title: "Use a less obvious patch of natural soil", note: "Harder digging, less direct disturbance.", effects: { condition: -7, reproduction: 20 }, result: "It takes longer, but the nest is farther from the most heavily used ground." }
        ]
      },
      {
        place: "YEARS LATER • STILL IN THE RIVER",
        title: "This is why adult survival matters.",
        text: "Snapping turtles are long-lived and can take many years to reach breeding age. Losing one adult female is not something a population instantly replaces. You are trying to survive long enough to do this again.",
        choices: [
          { title: "Stay in the same general home range", note: "Familiar habitat, continued exposure to whatever is already in it.", effects: { condition: -4, contamination: 8 }, pressure: "long-term contaminant exposure", result: "You keep living in the same river system. The effects of human land use do not reset between rounds." },
          { title: "Shift toward quieter habitat", note: "Less disturbance, but moving still has costs.", effects: { condition: -9, contamination: -4 }, result: "You move. It costs energy, but your exposure drops a little." }
        ]
      }
    ]
  }
};

const state = {
  animalKey: null,
  round: 0,
  name: "",
  stats: {},
  flags: new Set(),
  pressures: [],
  alive: true,
  roundPrepared: false
};

const el = id => document.getElementById(id);
const clamp = value => Math.max(0, Math.min(100, Math.round(value)));
const cap = value => value ? value.charAt(0).toUpperCase() + value.slice(1) : value;

function chooseAnimal(key) {
  const animal = animals[key];
  state.animalKey = key;
  state.round = 0;
  state.name = animal.defaultName;
  state.stats = { ...animal.stats };
  state.flags = new Set();
  state.pressures = [];
  state.alive = true;
  state.roundPrepared = false;

  el("speciesLabel").textContent = animal.species.toUpperCase();
  el("storyLabel").textContent = animal.story;
  el("namePrompt").textContent = animal.namePrompt;
  el("nameInput").value = "";
  el("nameInput").placeholder = "optional, but you might get attached";
  el("playerName").textContent = cap(animal.defaultName);

  el("animals").classList.add("hidden");
  el("ending").classList.add("hidden");
  el("game").classList.remove("hidden");
  renderRound();
  el("game").scrollIntoView({ behavior: "smooth", block: "start" });
}

function saveName() {
  const animal = animals[state.animalKey];
  const typed = el("nameInput").value.trim();
  state.name = typed || animal.defaultName;
  el("playerName").textContent = cap(state.name);
}

function renderStats() {
  const animal = animals[state.animalKey];
  const list = el("statsList");
  list.innerHTML = "";

  Object.entries(state.stats).forEach(([key, value]) => {
    const row = document.createElement("div");
    row.className = "stat";
    const displayValue = clamp(value);
    row.innerHTML = `
      <div class="stat-top">
        <span class="stat-name">${animal.statLabels[key]}</span>
        <span class="stat-value">${displayValue}</span>
      </div>
      <div class="stat-track"><div class="stat-fill" style="width:${displayValue}%"></div></div>
    `;
    list.appendChild(row);
  });
}

function renderRound() {
  if (!state.alive) return finishGame(false);

  const animal = animals[state.animalKey];
  const round = animal.rounds[state.round];
  if (!round) return finishGame(true);

  if (!state.roundPrepared && round.before) {
    round.before(state);
    state.roundPrepared = true;
    normalizeStats();
  }

  el("roundCounter").textContent = `Round ${state.round + 1} of ${animal.rounds.length}`;
  el("placeLabel").textContent = round.place;
  el("roundTitle").textContent = round.title;
  el("roundText").textContent = round.text;
  el("scenarioView").classList.remove("hidden");
  el("outcomeView").classList.add("hidden");

  const choices = el("choiceList");
  choices.innerHTML = "";

  let visibleIndex = 0;
  round.choices.forEach(choice => {
    if (choice.needs && !choice.needs(state)) return;
    const currentIndex = visibleIndex++;
    const button = document.createElement("button");
    button.className = "choice";
    button.type = "button";
    button.innerHTML = `<strong>${choice.title}</strong><span>${choice.note || ""}</span>`;
    button.addEventListener("click", () => resolveChoice(currentIndex));
    choices.appendChild(button);
  });

  renderStats();
}

function resolveChoice(index) {
  const animal = animals[state.animalKey];
  const round = animal.rounds[state.round];
  const visibleChoices = round.choices.filter(choice => !choice.needs || choice.needs(state));
  const choice = visibleChoices[index];
  if (!choice) return;

  applyEffects(choice.effects || {});
  (choice.flags || []).forEach(flag => state.flags.add(flag));
  if (choice.pressure && !state.pressures.includes(choice.pressure)) state.pressures.push(choice.pressure);

  let title = "You keep going.";
  let text = choice.result || "";
  const impacts = describeEffects(choice.effects || {});

  if (choice.chance && Math.random() < choice.chance.probability) {
    title = choice.chance.title;
    text = typeof choice.chance.text === "function" ? choice.chance.text(state.name) : choice.chance.text;
    applyChance(choice.chance, impacts);
  }

  normalizeStats();

  if (state.stats.condition <= 0) state.alive = false;
  if (state.animalKey === "warbler" && state.stats.energy <= 0) {
    state.alive = false;
    title = "You ran out of energy.";
    text = `${cap(state.name)} did not have enough energy left to continue migration.`;
  }

  el("scenarioView").classList.add("hidden");
  el("outcomeView").classList.remove("hidden");
  el("outcomeTitle").textContent = title;
  el("outcomeText").textContent = text;
  renderImpacts(impacts);
  renderStats();

  el("nextBtn").textContent = state.alive ? "Next" : "See report";
}

function applyEffects(effects) {
  Object.entries(effects).forEach(([key, amount]) => {
    if (state.stats[key] !== undefined) state.stats[key] += amount;
  });
}

function applyChance(chance, impacts) {
  if (chance.death) {
    state.alive = false;
    impacts.push({ text: "Did not survive", kind: "negative" });
  }
  if (chance.familyLoss) {
    state.stats.family -= chance.familyLoss;
    impacts.push({ text: `Family -${chance.familyLoss}`, kind: "negative" });
  }
  if (chance.partnerGain) {
    state.stats.partner += chance.partnerGain;
    impacts.push({ text: `Partner +${chance.partnerGain}`, kind: "positive" });
  }
  if (chance.partnerDeath) {
    state.stats.partner = 0;
    impacts.push({ text: "Partner did not survive", kind: "negative" });
  }
  if (chance.conditionLoss) {
    state.stats.condition -= chance.conditionLoss;
    impacts.push({ text: `Condition -${chance.conditionLoss}`, kind: "negative" });
  }
  if (chance.conditionGain) {
    state.stats.condition += chance.conditionGain;
    impacts.push({ text: `Condition +${chance.conditionGain}`, kind: "positive" });
  }
  if (chance.reproductionLoss) {
    state.stats.reproduction -= chance.reproductionLoss;
    impacts.push({ text: `Nesting success -${chance.reproductionLoss}`, kind: "negative" });
  }
  if (chance.reproductionGain) {
    state.stats.reproduction += chance.reproductionGain;
    impacts.push({ text: `Nesting success +${chance.reproductionGain}`, kind: "positive" });
  }
  if (chance.secondaryDeathProbability && Math.random() < chance.secondaryDeathProbability) {
    state.alive = false;
    impacts.push({ text: "The injury was fatal", kind: "negative" });
  }
}

function describeEffects(effects) {
  return Object.entries(effects)
    .filter(([key, value]) => value !== 0 && state.stats[key] !== undefined)
    .map(([key, value]) => {
      const label = animals[state.animalKey].statLabels[key];
      return {
        text: `${label} ${value > 0 ? "+" : ""}${value}`,
        kind: value > 0 ? "positive" : "negative"
      };
    });
}

function renderImpacts(impacts) {
  const box = el("impactBox");
  if (!impacts.length) {
    box.innerHTML = "<p>No immediate stat change. That does not mean the choice was free.</p>";
    return;
  }
  box.innerHTML = impacts.map(item => `<p class="${item.kind}">${item.text}</p>`).join("");
}

function normalizeStats() {
  Object.keys(state.stats).forEach(key => {
    state.stats[key] = clamp(state.stats[key]);
  });
}

function nextRound() {
  if (!state.alive) return finishGame(false);
  state.round += 1;
  state.roundPrepared = false;
  renderRound();
}

function finishGame(survived) {
  const animal = animals[state.animalKey];
  const name = cap(state.name);
  el("game").classList.add("hidden");
  el("ending").classList.remove("hidden");

  let title;
  let text;

  if (survived) {
    title = `${name} made it through.`;
    if (state.animalKey === "squirrel") text = "Winter was not one problem. It was food, shelter, roads, tree cover, and a bunch of small changes adding up.";
    if (state.animalKey === "goose") text = "The family made it through the season. A lot of the habitat that helped you was created by humans, and a lot of the conflict was too.";
    if (state.animalKey === "warbler") text = "You got through Rochester and kept moving south. The campus only had to work as a stopover, but even that asked a lot from a tiny bird.";
    if (state.animalKey === "turtle") text = "You survived another stretch of a very long life. For a snapping turtle, making it to adulthood is only useful if the adults keep surviving long enough to reproduce again.";
  } else {
    title = `${name} did not make it.`;
    if (state.animalKey === "squirrel") text = "That is kind of the point. A normal trip between food and cover can become dangerous once roads and broken canopy are part of the route.";
    if (state.animalKey === "goose") text = "Even an animal that does extremely well around people can still get caught in the problems created by the same shared space.";
    if (state.animalKey === "warbler") text = "The bird did not need River Campus to be perfect. It just needed one safe place to stop, eat, and leave again.";
    if (state.animalKey === "turtle") text = "Losing an adult turtle matters because it can take many years just to reach breeding age in the first place.";
  }

  el("endingTitle").textContent = title;
  el("endingText").textContent = text;

  const statsBox = el("endingStats");
  statsBox.innerHTML = "";
  Object.entries(state.stats).forEach(([key, value]) => {
    const item = document.createElement("div");
    item.className = "end-stat";
    item.innerHTML = `<span>${animal.statLabels[key]}</span><strong>${clamp(value)}</strong>`;
    statsBox.appendChild(item);
  });

  const pressureList = el("pressureList");
  pressureList.innerHTML = "";
  const pressures = state.pressures.length ? state.pressures : ["No major pressure was recorded in this run"];
  pressures.slice(0, 6).forEach(pressure => {
    const li = document.createElement("li");
    li.textContent = pressure;
    pressureList.appendChild(li);
  });

  el("helpText").textContent = animal.help;
  el("ending").scrollIntoView({ behavior: "smooth", block: "start" });
}

function resetToAnimals() {
  el("game").classList.add("hidden");
  el("ending").classList.add("hidden");
  el("animals").classList.remove("hidden");
  el("animals").scrollIntoView({ behavior: "smooth", block: "start" });
}

document.querySelectorAll(".animal-card").forEach(card => {
  card.addEventListener("click", () => chooseAnimal(card.dataset.animal));
});
el("saveNameBtn").addEventListener("click", saveName);
el("nameInput").addEventListener("keydown", event => {
  if (event.key === "Enter") saveName();
});
el("nextBtn").addEventListener("click", nextRound);
el("backBtn").addEventListener("click", resetToAnimals);
el("againBtn").addEventListener("click", resetToAnimals);
