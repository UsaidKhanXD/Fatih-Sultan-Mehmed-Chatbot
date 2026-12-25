const BASE = "/assets/sultan_mehmed_visuals";

window.COURT_DATA = {
  speakerNames: {
    mehmed: "Fatih Sultan Mehmed Han",
    grand_vizier: "Grand Vizier",
    pasha: "Ottoman Pasha",
    turkish_bey: "Turkish Bey",
    janissary_chief: "Janissary Chief (Yeniçeri Ağası)",
    dagger_guard: "Imperial Dagger Guard",
    hajib: "Imperial Hajib"
  },

  postures: [
    `${BASE}/Mehmed's Visuals/01_base_upright_janissary_chief.jpg`,
    `${BASE}/Mehmed's Visuals/02_posture_leaning_back.jpg`,
    `${BASE}/Mehmed's Visuals/03_posture_hands_on_knees.jpg`,
    `${BASE}/Mehmed's Visuals/04_posture_speaking_gesture.jpg`,
    `${BASE}/Mehmed's Visuals/05_posture_thoughtful_beard.jpg`,
    `${BASE}/Mehmed's Visuals/06_posture_upright_sabre.jpg`
  ],

  warningFrame: `${BASE}/Mehmed's Visuals/07_warning_dagger_guard.jpg`,
  rewardFrame: `${BASE}/Mehmed's Visuals/08_reward_pouch_of_coins.jpg`,

  hajibFrames: [
    `${BASE}/Hajib Orders/01_hajib_entering.jpg`,
    `${BASE}/Hajib Orders/02_hajib_standing_center.jpg`,
    `${BASE}/Hajib Orders/03_hajib_bowing.jpeg`
  ],

  advisors: {
    grand_vizier: {
      frames: [`${BASE}/Opinion of the Grand Vizier/grand_vizier_answering.jpg`],
      permissionRequest: "My Sultan, if I may offer counsel on this matter...",
      sultanGrant: "You have my permission, Grand Vizier. Speak."
    },
    pasha: {
      frames: [
        `${BASE}/Opinions of Pasha/pasha_1_crimson.jpg`,
        `${BASE}/Opinions of Pasha/pasha_2_gold_brown.jpg`,
        `${BASE}/Opinions of Pasha/pasha_3_burgundy.jpg`,
        `${BASE}/Opinions of Pasha/pasha_4_green_gold.jpg`
      ],
      permissionRequest: "With your permission, Padishah, let us share our counsel.",
      sultanGrant: "You have my permission. Speak."
    },
    turkish_bey: {
      frames: [
        `${BASE}/Opinions of Turkish Bey/turkish_bey_1.jpg`,
        `${BASE}/Opinions of Turkish Bey/turkish_bey_2.jpg`,
        `${BASE}/Opinions of Turkish Bey/turkish_bey_3.jpg`,
        `${BASE}/Opinions of Turkish Bey/turkish_bey_4.jpg`,
        `${BASE}/Opinions of Turkish Bey/turkish_bey_5.jpg`
      ],
      permissionRequest: "By your command, Sultan! Hear the word of your commanders.",
      sultanGrant: "You have my permission, Bey. Speak."
    },
    janissary_chief: {
      frames: [`${BASE}/Opinion of the Janissary Chief/janissary_chief_answering.jpg`],
      permissionRequest: "With your leave, Padishah—allow the commander of your Janissaries to speak.",
      sultanGrant: "You have my permission, Agha. Speak."
    }
  },

  executionSteps: [
    {
      frame: `${BASE}/Execution Cutscene/01_mehmed_stands_up.jpg`,
      speaker: "mehmed",
      dialogue: "How dare you disrespect me?!"
    },
    {
      frame: `${BASE}/Execution Cutscene/02_turns_to_left_guard.jpg`,
      speaker: "mehmed",
      dialogue: "Guard—my sword."
    },
    {
      frame: `${BASE}/Execution Cutscene/03_draws_sword.jpg`,
      speaker: "mehmed",
      dialogue: "You were warned once. Now you face the wrath of the Sultan."
    },
    {
      frame: `${BASE}/Execution Cutscene/04_descends_stairs.jpg`,
      speaker: "mehmed",
      dialogue: "No one insults the House of Osman and walks out alive."
    },
    {
      frame: `${BASE}/Execution Cutscene/05a_sword_windup.jpg`,
      speaker: "mehmed",
      dialogue: "This is your end!"
    },
    {
      frame: `${BASE}/Execution Cutscene/05b_horizontal_slash.jpg`,
      speaker: "mehmed",
      dialogue: "..."
    }
  ],

  openingGreeting: "Assalamu Alaikum. I am Fatih Sultan Mehmed Han, Sovereign of the Two Seas and the Two Lands. Speak—what brings you before my throne today?",
  guardWarningLine: "Silence! Watch your tongue before the Conqueror, or this dagger will teach you manners.",
  rewardVizierLine: "As you command, my Sultan. Accept this pouch of gold coins with the court's gratitude.",
  hajibAckLine: "As you command, Hünkarım! Your imperial order shall be carried out at once."
};