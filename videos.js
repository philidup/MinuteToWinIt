// =============================================================================
// ATKV Drakensville — Minute to Win It Instructional Video Engine (All 21 Games)
// =============================================================================
(function () {
  const BG = "assets/drakensberg-camp.jpg";

  const GAME_VIDEO_CONFIGS = {
    1: {
      duration: 18, bgImage: BG, mp4Src: null,
      steps: [
        { at: 0, label: "STEP 1 OF 3", text: "Start with 15 cups — 1 colored cup at the very bottom." },
        { at: 4.0, label: "STEP 2 OF 3", text: "Move cups one by one from the TOP down to the BOTTOM." },
        { at: 10.5, label: "STEP 3 OF 3", text: "Cycle the colored cup to the TOP and all the way back to the BOTTOM!" },
        { at: 14.5, label: "READY TO PLAY!", text: "Finish the full cycle before the 60-second buzzer sounds!" }
      ],
      narration: [
        { at: 0.25, text: "Game 1: Cup Stack Attack! Start with a stack of 15 plastic cups, with one red cup at the very bottom." },
        { at: 4.5, text: "Move cups one by one from the top of the stack straight down to the bottom, working as fast as you can!" },
        { at: 10.6, text: "Keep going until the red cup reaches the very top, then move it all the way back to the bottom!" },
        { at: 14.8, text: "Complete the full cycle within 60 seconds to win!" }
      ]
    },
    2: {
      duration: 16, bgImage: BG, mp4Src: null,
      steps: [
        { at: 0, label: "STEP 1 OF 3", text: "Start with a neat stack of 15 plastic cups on the camp table." },
        { at: 3.5, label: "STEP 2 OF 3", text: "Build a 5-4-3-2-1 pyramid from bottom to top!" },
        { at: 9.5, label: "STEP 3 OF 3", text: "Collapse the entire pyramid back into ONE single neat stack!" },
        { at: 13.0, label: "READY TO PLAY!", text: "Build it up and stack it down within 60 seconds to win!" }
      ],
      narration: [
        { at: 0.25, text: "Game 2: Pyramid Crash! Start with 15 plastic cups stacked on the camp table." },
        { at: 3.7, text: "Stack them quickly into a 5, 4, 3, 2, 1 pyramid." },
        { at: 9.6, text: "Once the top cup is placed, collapse the whole pyramid back into a single neat stack!" },
        { at: 13.2, text: "Finish before the 60-second buzzer to win!" }
      ]
    },
    3: {
      duration: 16, bgImage: BG, mp4Src: null,
      steps: [
        { at: 0, label: "STEP 1 OF 3", text: "Line up 5 plastic cups in a row across the camp table." },
        { at: 3.5, label: "STEP 2 OF 3", text: "Bounce a ping pong ball off the table so it lands inside a cup!" },
        { at: 9.5, label: "STEP 3 OF 3", text: "Fill all 5 cups — one ping pong ball in every cup!" },
        { at: 13.0, label: "READY TO PLAY!", text: "Land 1 ball in each of the 5 cups within 60 seconds!" }
      ],
      narration: [
        { at: 0.25, text: "Game 3: Bouncer! Line up 5 plastic cups in a row on your camp table." },
        { at: 3.7, text: "Bounce a ping pong ball off the table first, and aim it right into a cup." },
        { at: 9.6, text: "Keep bouncing until all 5 cups have one ping pong ball inside!" },
        { at: 13.2, text: "Fill all 5 before the 60-second timer hits zero!" }
      ]
    },
    4: {
      duration: 16, bgImage: BG, mp4Src: null,
      steps: [
        { at: 0, label: "STEP 1 OF 3", text: "Line up 10 empty plastic cups upside down along the table edge." },
        { at: 3.5, label: "STEP 2 OF 3", text: "Using ONLY a drinking straw, blow air at the cups — no hands!" },
        { at: 9.5, label: "STEP 3 OF 3", text: "Blow all 10 cups completely off the edge of the table!" },
        { at: 13.0, label: "READY TO PLAY!", text: "Clear the entire table in 60 seconds to win!" }
      ],
      narration: [
        { at: 0.25, text: "Game 4: Cup Blow! Line up 10 empty cups upside down along the edge of the table." },
        { at: 3.7, text: "Using only your straw and no hands, blow steady gusts of air at each cup." },
        { at: 9.6, text: "Knock every single cup completely off the table!" },
        { at: 13.2, text: "Clear all 10 cups within 60 seconds!" }
      ]
    },
    5: {
      duration: 16, bgImage: BG, mp4Src: null,
      steps: [
        { at: 0, label: "STEP 1 OF 3", text: "Place an upside-down plastic cup on your forehead (or a partner's)." },
        { at: 4.0, label: "STEP 2 OF 3", text: "Bounce a ping pong ball off the camp table toward the cup!" },
        { at: 9.5, label: "STEP 3 OF 3", text: "Catch the bouncing ping pong ball cleanly inside the forehead cup!" },
        { at: 13.0, label: "READY TO PLAY!", text: "Land the catch before the 60-second buzzer sounds!" }
      ],
      narration: [
        { at: 0.25, text: "Game 5: Cup Head! Hold an empty plastic cup on your forehead, or team up with a partner." },
        { at: 4.2, text: "Bounce a ping pong ball off the table and angle your head to line up the catch." },
        { at: 9.6, text: "Drop that ball straight into the cup on your forehead!" },
        { at: 13.2, text: "Land it within 60 seconds to win!" }
      ]
    },
    6: {
      duration: 16, bgImage: BG, mp4Src: null,
      steps: [
        { at: 0, label: "STEP 1 OF 3", text: "Stack 5 cups with a playing card flat between each cup." },
        { at: 4.0, label: "STEP 2 OF 3", text: "Yank the top card out sharply sideways — let the cup drop straight down!" },
        { at: 9.5, label: "STEP 3 OF 3", text: "Pull all 4 cards from top to bottom without tipping the tower!" },
        { at: 13.0, label: "READY TO PLAY!", text: "Drop all 5 cups into one neat stack within 60 seconds!" }
      ],
      narration: [
        { at: 0.25, text: "Game 6: Yank Me! Stack 5 plastic cups with a playing card placed flat between each one." },
        { at: 4.2, text: "Starting at the top, yank each card out fast so the cup drops cleanly inside the cup below." },
        { at: 9.6, text: "Pull all 4 cards one by one without tipping the stack over!" },
        { at: 13.2, text: "Complete the single stack in 60 seconds to win!" }
      ]
    },
    7: {
      duration: 16, bgImage: BG, mp4Src: null,
      steps: [
        { at: 0, label: "STEP 1 OF 3", text: "Set two bowls 3 meters apart — 15 marshmallows in one, empty in the other." },
        { at: 4.0, label: "STEP 2 OF 3", text: "Hold a spoon strictly in your MOUTH — absolutely NO hands!" },
        { at: 9.5, label: "STEP 3 OF 3", text: "Scoop and shuttle as many marshmallows as possible into the empty bowl!" },
        { at: 13.0, label: "READY TO PLAY!", text: "Transfer the most marshmallows in 60 seconds to win!" }
      ],
      narration: [
        { at: 0.25, text: "Game 7: Chubby Bunny Relay! Place two bowls 3 meters apart, one filled with 15 marshmallows." },
        { at: 4.2, text: "Hold a spoon in your mouth with no hands allowed." },
        { at: 9.6, text: "Scoop and relay as many marshmallows as you can to the empty bowl!" },
        { at: 13.2, text: "Move fast and beat the 60-second clock!" }
      ]
    },
    8: {
      duration: 16, bgImage: BG, mp4Src: null,
      steps: [
        { at: 0, label: "STEP 1 OF 3", text: "Stand 2 meters away from your partner — one tosses, one holds a cup." },
        { at: 4.0, label: "STEP 2 OF 3", text: "Toss marshmallows underhand in a smooth arc toward the cup!" },
        { at: 9.5, label: "STEP 3 OF 3", text: "Catch 5 marshmallows cleanly inside the empty plastic cup!" },
        { at: 13.0, label: "READY TO PLAY!", text: "Land 5 catches within 60 seconds to win!" }
      ],
      narration: [
        { at: 0.25, text: "Game 8: Marshmallow Toss! Stand 2 meters apart from your partner." },
        { at: 4.2, text: "One partner tosses marshmallows underhand while the other aims to catch them in a plastic cup." },
        { at: 9.6, text: "Catch 5 marshmallows inside the cup!" },
        { at: 13.2, text: "Hit 5 catches before the 60-second buzzer!" }
      ]
    },
    9: {
      duration: 16, bgImage: BG, mp4Src: null,
      steps: [
        { at: 0, label: "STEP 1 OF 3", text: "Put 15 marshmallows on a plate next to an empty plastic cup." },
        { at: 4.0, label: "STEP 2 OF 3", text: "Breathe IN through a straw to create suction and lift a marshmallow — no hands!" },
        { at: 9.5, label: "STEP 3 OF 3", text: "Carry and drop all 15 marshmallows into the empty cup!" },
        { at: 13.0, label: "READY TO PLAY!", text: "Transfer all 15 within 60 seconds to win!" }
      ],
      narration: [
        { at: 0.25, text: "Game 9: Straw Suction! Put 15 marshmallows on a plate beside an empty cup." },
        { at: 4.2, text: "Using only suction through your straw and no hands, lift each marshmallow off the plate." },
        { at: 9.6, text: "Carry it over and drop all 15 safely into the cup!" },
        { at: 13.2, text: "Clear the plate within 60 seconds!" }
      ]
    },
    10: {
      duration: 16, bgImage: BG, mp4Src: null,
      steps: [
        { at: 0, label: "STEP 1 OF 3", text: "Place a cup in the center of the table and balance a spoon on the edge." },
        { at: 4.0, label: "STEP 2 OF 3", text: "Set a marshmallow on the spoon, then smack the handle with a second spoon!" },
        { at: 9.5, label: "STEP 3 OF 3", text: "Catapult the marshmallow through the air straight into the cup!" },
        { at: 13.0, label: "READY TO PLAY!", text: "Land your marshmallow shot within 60 seconds!" }
      ],
      narration: [
        { at: 0.25, text: "Game 10: Spoon Frog! Set a plastic cup in the middle of the camp table." },
        { at: 4.2, text: "Rest a marshmallow on one spoon lever, and strike the handle with a second spoon." },
        { at: 9.6, text: "Launch the marshmallow right into the cup!" },
        { at: 13.2, text: "Sink your shot before the 60 seconds run out!" }
      ]
    },
    11: {
      duration: 16, bgImage: BG, mp4Src: null,
      steps: [
        { at: 0, label: "STEP 1 OF 3", text: "Place a plastic cup 1.5 meters away and grab a deck of playing cards." },
        { at: 4.0, label: "STEP 2 OF 3", text: "Flick playing cards one by one with a smooth wrist snap!" },
        { at: 9.5, label: "STEP 3 OF 3", text: "Land 5 playing cards cleanly inside the cup!" },
        { at: 13.0, label: "READY TO PLAY!", text: "Score 5 ninja cards within 60 seconds to win!" }
      ],
      narration: [
        { at: 0.25, text: "Game 11: Card Ninja! Set a plastic cup 1.5 meters away with a deck of cards in hand." },
        { at: 4.2, text: "Flick playing cards one by one toward the target." },
        { at: 9.6, text: "Land 5 cards inside the plastic cup!" },
        { at: 13.2, text: "Beat the 60-second clock to become the Card Ninja!" }
      ]
    },
    12: {
      duration: 16, bgImage: BG, mp4Src: null,
      steps: [
        { at: 0, label: "STEP 1 OF 3", text: "Balance 1 playing card flat on top of an empty 500ml water bottle." },
        { at: 4.0, label: "STEP 2 OF 3", text: "Blow gently across the top edge of the card to lift and flip it!" },
        { at: 9.5, label: "STEP 3 OF 3", text: "Flip the card completely OVER without knocking it off the bottle!" },
        { at: 13.0, label: "READY TO PLAY!", text: "Nail the clean flip within 60 seconds to win!" }
      ],
      narration: [
        { at: 0.25, text: "Game 12: Face-Off! Balance a single playing card flat on top of an empty water bottle." },
        { at: 4.2, text: "Blow carefully across the top of the card to make it flip." },
        { at: 9.6, text: "Flip the card completely over while keeping it balanced on the bottle!" },
        { at: 13.2, text: "Land the flip before 60 seconds expire!" }
      ]
    },
    13: {
      duration: 16, bgImage: BG, mp4Src: null,
      steps: [
        { at: 0, label: "STEP 1 OF 3", text: "Grab a deck of playing cards on a flat camp table." },
        { at: 4.0, label: "STEP 2 OF 3", text: "Lean pairs of cards into triangles and lay flat bridge cards on top!" },
        { at: 9.5, label: "STEP 3 OF 3", text: "Build a free-standing house of cards at least 3 stories high!" },
        { at: 13.0, label: "READY TO PLAY!", text: "Steady hands! Reach 3 stories within 60 seconds!" }
      ],
      narration: [
        { at: 0.25, text: "Game 13: Card Tower! Take a deck of playing cards on a steady table." },
        { at: 4.2, text: "Lean cards together into triangles, adding flat roof cards between levels." },
        { at: 9.6, text: "Build a free-standing tower at least 3 stories high!" },
        { at: 13.2, text: "Keep it standing before the 60-second buzzer!" }
      ]
    },
    14: {
      duration: 16, bgImage: BG, mp4Src: null,
      steps: [
        { at: 0, label: "STEP 1 OF 3", text: "Put a tiny dab of water or lip balm on your nose; set 5 cards on a pile." },
        { at: 4.0, label: "STEP 2 OF 3", text: "Touch your nose to a card so it sticks — NO hands allowed!" },
        { at: 9.5, label: "STEP 3 OF 3", text: "Transfer all 5 playing cards over to the second pile using only your nose!" },
        { at: 13.0, label: "READY TO PLAY!", text: "Move all 5 cards in 60 seconds to win!" }
      ],
      narration: [
        { at: 0.25, text: "Game 14: Nose Dive! Put a tiny dab of water or lip balm on the tip of your nose." },
        { at: 4.2, text: "With no hands allowed, pick up a playing card using only your nose." },
        { at: 9.6, text: "Transfer all 5 cards from one pile to the other!" },
        { at: 13.2, text: "Finish all 5 within 60 seconds!" }
      ]
    },
    15: {
      duration: 16, bgImage: BG, mp4Src: null,
      steps: [
        { at: 0, label: "STEP 1 OF 3", text: "Place 15 coins on the camp table — you may use ONLY ONE HAND!" },
        { at: 4.0, label: "STEP 2 OF 3", text: "Carefully stack coins straight up vertically, one on top of another." },
        { at: 9.5, label: "STEP 3 OF 3", text: "Reach a tall, free-standing tower of all 15 coins without toppling!" },
        { at: 13.0, label: "READY TO PLAY!", text: "Stack all 15 coins one-handed within 60 seconds!" }
      ],
      narration: [
        { at: 0.25, text: "Game 15: Coin Stack! Lay 15 coins on the table and put one hand behind your back." },
        { at: 4.2, text: "Using only one hand, stack the coins straight up vertically." },
        { at: 9.6, text: "Balance all 15 coins in a single tower without it falling!" },
        { at: 13.2, text: "Complete the tower before the 60-second buzzer!" }
      ]
    },
    16: {
      duration: 16, bgImage: BG, mp4Src: null,
      steps: [
        { at: 0, label: "STEP 1 OF 3", text: "Raise your elbow and balance a stack of 3 to 5 coins right on top." },
        { at: 4.0, label: "STEP 2 OF 3", text: "Snap your forearm forward in one quick, smooth motion!" },
        { at: 9.5, label: "STEP 3 OF 3", text: "Snatch EVERY coin mid-air in that same hand before they drop!" },
        { at: 13.0, label: "READY TO PLAY!", text: "Catch the full stack within 60 seconds to win!" }
      ],
      narration: [
        { at: 0.25, text: "Game 16: Elbow Catch! Balance 3 to 5 coins neatly on your raised elbow." },
        { at: 4.2, text: "Snap your arm forward fast to drop the coins right in front of your hand." },
        { at: 9.6, text: "Catch every single coin in that same hand before they hit the ground!" },
        { at: 13.2, text: "Nail the catch in 60 seconds to win!" }
      ]
    },
    17: {
      duration: 16, bgImage: BG, mp4Src: null,
      steps: [
        { at: 0, label: "STEP 1 OF 3", text: "Tilt back slightly and place 1 biscuit or cookie on your forehead." },
        { at: 4.0, label: "STEP 2 OF 3", text: "Wiggle your eyebrows, nose, and cheeks — absolutely NO hands!" },
        { at: 9.5, label: "STEP 3 OF 3", text: "Slide the cookie all the way down your face and into your mouth!" },
        { at: 13.0, label: "READY TO PLAY!", text: "Chomp the cookie before the 60-second clock runs out!" }
      ],
      narration: [
        { at: 0.25, text: "Game 17: Cookie Face! Place a biscuit right on the center of your forehead." },
        { at: 4.2, text: "With no hands allowed, use only your facial muscles to wiggle the cookie downward." },
        { at: 9.6, text: "Guide it past your nose and straight into your mouth!" },
        { at: 13.2, text: "Eat the cookie within 60 seconds to win!" }
      ]
    },
    18: {
      duration: 16, bgImage: BG, mp4Src: null,
      steps: [
        { at: 0, label: "STEP 1 OF 3", text: "Team up in pairs with 1 full roll of toilet paper." },
        { at: 4.0, label: "STEP 2 OF 3", text: "One partner holds the roll steady while the other SPINS in place!" },
        { at: 9.5, label: "STEP 3 OF 3", text: "Wrap smoothly from shoulders to knees without tearing the paper!" },
        { at: 13.0, label: "READY TO PLAY!", text: "Finish the full camp mummy wrap within 60 seconds!" }
      ],
      narration: [
        { at: 0.25, text: "Game 18: Mummy Wrap! Grab a partner and a roll of toilet paper." },
        { at: 4.2, text: "One person holds the roll while the other spins in place to wrap themselves up." },
        { at: 9.6, text: "Cover from shoulders to knees without breaking the paper!" },
        { at: 13.2, text: "Finish your mummy before the 60-second buzzer!" }
      ]
    },
    19: {
      duration: 16, bgImage: BG, mp4Src: null,
      steps: [
        { at: 0, label: "STEP 1 OF 3", text: "Fill a 500ml water bottle about one-quarter full of water." },
        { at: 4.0, label: "STEP 2 OF 3", text: "Flick your wrist to flip the bottle 360° and land it upright!" },
        { at: 9.5, label: "STEP 3 OF 3", text: "Land 3 upright flips IN A ROW — or 5 total upright flips!" },
        { at: 13.0, label: "READY TO PLAY!", text: "Score the Bottle Flip Hat-Trick within 60 seconds!" }
      ],
      narration: [
        { at: 0.25, text: "Game 19: Bottle Flip Hat-Trick! Fill a 500ml water bottle one-quarter full." },
        { at: 4.2, text: "Flip the bottle smoothly in the air so it lands standing upright." },
        { at: 9.6, text: "Land 3 upright flips in a row, or 5 total within the minute!" },
        { at: 13.2, text: "Beat the 60-second clock to claim the Hat-Trick!" }
      ]
    },
    20: {
      duration: 16, bgImage: BG, mp4Src: null,
      steps: [
        { at: 0, label: "STEP 1 OF 3", text: "Hang a marshmallow on a string at knee height; line up 5 plastic cups." },
        { at: 4.0, label: "STEP 2 OF 3", text: "Swing the hanging pendulum using body motion — NO hands!" },
        { at: 9.5, label: "STEP 3 OF 3", text: "Knock over ALL 5 lined-up plastic cups!" },
        { at: 13.0, label: "READY TO PLAY!", text: "Topple all 5 cups before the 60-second buzzer sounds!" }
      ],
      narration: [
        { at: 0.25, text: "Game 20: Human Pendulum! Hang a marshmallow on a string at knee height above 5 lined-up cups." },
        { at: 4.2, text: "Swing the pendulum smoothly without using your hands." },
        { at: 9.6, text: "Knock down all 5 plastic cups on the ground!" },
        { at: 13.2, text: "Clear every cup within 60 seconds to win!" }
      ]
    },
    21: {
      duration: 16, bgImage: BG, mp4Src: null,
      steps: [
        { at: 0, label: "STEP 1 OF 3", text: "Zero gear needed! Stand tall on one leg with both arms outstretched." },
        { at: 4.0, label: "STEP 2 OF 3", text: "Close your eyes tightly — NO peeking and NO putting your foot down!" },
        { at: 9.5, label: "STEP 3 OF 3", text: "Hold your steady mountain balance for the ENTIRE 60 seconds!" },
        { at: 13.0, label: "READY TO PLAY!", text: "Stay balanced until the final buzzer to win!" }
      ],
      narration: [
        { at: 0.25, text: "Game 21: Blindfold Balance! No gear needed — just stand on one leg with both arms stretched out." },
        { at: 4.2, text: "Close your eyes tightly and keep your raised foot off the ground." },
        { at: 9.6, text: "Hold your balance steady for the full 60 seconds!" },
        { at: 13.2, text: "Stay upright until the buzzer sounds to win!" }
      ]
    }
  };

  // ---------------------------------------------------------------------------
  // SHARED CANVAS DRAWING HELPERS
  // ---------------------------------------------------------------------------
  function rrect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function clamp01(v) { return Math.max(0, Math.min(1, v)); }
  function smoothstep(v) { const c = clamp01(v); return c * c * (3 - 2 * c); }

  function drawCup(ctx, cx, bottomY, isTarget = false, scale = 1, upsideDown = false, angle = 0) {
    ctx.save();
    ctx.translate(cx, bottomY);
    ctx.rotate(angle);
    ctx.scale(scale, upsideDown ? -scale : scale);
    const topW = 92, botW = 64, h = 44;
    const yOff = upsideDown ? -h : 0;
    ctx.translate(0, yOff);

    const grad = ctx.createLinearGradient(-topW / 2, 0, topW / 2, 0);
    if (isTarget) {
      grad.addColorStop(0, "#b91c1c");
      grad.addColorStop(0.32, "#ef4444");
      grad.addColorStop(0.62, "#f87171");
      grad.addColorStop(1, "#991b1b");
    } else {
      grad.addColorStop(0, "#cbd5e1");
      grad.addColorStop(0.32, "#f8fafc");
      grad.addColorStop(0.65, "#ffffff");
      grad.addColorStop(1, "#94a3b8");
    }

    ctx.beginPath();
    ctx.moveTo(-topW / 2, -h);
    ctx.lineTo(topW / 2, -h);
    ctx.lineTo(botW / 2, 0);
    ctx.lineTo(-botW / 2, 0);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = isTarget ? "#fecaca" : "rgba(15, 23, 42, 0.35)";
    ctx.stroke();

    rrect(ctx, -topW / 2 - 4, -h - 6, topW + 8, 9, 4.5);
    ctx.fillStyle = isTarget ? "#fef08a" : "#f59e0b";
    ctx.fill();
    ctx.strokeStyle = "rgba(15, 23, 42, 0.45)";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    if (isTarget) {
      ctx.fillStyle = "#fef08a";
      ctx.font = "bold 17px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("★", 0, -h * 0.45);
    }
    ctx.restore();
  }

  function drawMarshmallow(ctx, x, y, r = 13) {
    ctx.save();
    ctx.translate(x, y);
    rrect(ctx, -r, -r * 0.8, r * 2, r * 1.6, r * 0.55);
    const g = ctx.createLinearGradient(0, -r, 0, r);
    g.addColorStop(0, "#ffffff");
    g.addColorStop(0.75, "#f1f5f9");
    g.addColorStop(1, "#cbd5e1");
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = "rgba(15, 23, 42, 0.25)";
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();
  }

  function drawCard(ctx, x, y, w = 52, h = 72, angle = 0, flipped = false) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    rrect(ctx, -w / 2, -h / 2, w, h, 6);
    ctx.fillStyle = flipped ? "#ef4444" : "#f8fafc";
    ctx.fill();
    ctx.strokeStyle = flipped ? "#fef08a" : "#94a3b8";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = flipped ? "#fef08a" : "#dc2626";
    ctx.font = `800 ${Math.round(w * 0.42)}px sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(flipped ? "★" : "♥", 0, 1);
    ctx.restore();
  }

  function drawCoin(ctx, x, y, rx = 24, ry = 8) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = "#b45309";
    ctx.beginPath();
    ctx.ellipse(0, 4, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    const g = ctx.createLinearGradient(-rx, 0, rx, 0);
    g.addColorStop(0, "#f59e0b");
    g.addColorStop(0.45, "#fef08a");
    g.addColorStop(1, "#d97706");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#92400e";
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();
  }

  function drawBottle(ctx, x, y, angle = 0, waterLevel = 0.28, scale = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(scale, scale);
    // Body
    rrect(ctx, -20, -68, 40, 108, 10);
    ctx.fillStyle = "rgba(186, 230, 253, 0.34)";
    ctx.fill();
    ctx.strokeStyle = "#e0f2fe";
    ctx.lineWidth = 2;
    ctx.stroke();
    // Water inside
    if (waterLevel > 0) {
      const wh = 104 * waterLevel;
      rrect(ctx, -18, 38 - wh, 36, wh, 6);
      ctx.fillStyle = "rgba(56, 189, 248, 0.78)";
      ctx.fill();
    }
    // Neck & cap
    rrect(ctx, -10, -84, 20, 18, 4);
    ctx.fillStyle = "rgba(224, 242, 254, 0.5)";
    ctx.fill();
    rrect(ctx, -12, -92, 24, 11, 3);
    ctx.fillStyle = "#38bdf8";
    ctx.fill();
    ctx.restore();
  }

  function drawTable(ctx, y = 392) {
    rrect(ctx, 248, y, 464, 12, 6);
    ctx.fillStyle = "#92400e";
    ctx.fill();
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }

  function drawConfetti(ctx, cx, cy, tLocal) {
    for (let c = 0; c < 26; c++) {
      const angle = (c / 26) * Math.PI * 2 + tLocal * 0.9;
      const dist = 36 + (tLocal * 65 + c * 11) % 155;
      ctx.fillStyle = ["#fcd34d", "#ef4444", "#22c55e", "#38bdf8", "#f97316"][c % 5];
      ctx.fillRect(cx + Math.cos(angle) * dist, cy + Math.sin(angle) * dist * 0.65, 7, 7);
    }
  }

  function drawStatusBadge(ctx, text, x = 480, y = 114, color = "#fcd34d") {
    ctx.save();
    ctx.font = "800 18px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
    const tw = ctx.measureText(text).width + 32;
    rrect(ctx, x - tw / 2, y - 18, tw, 36, 18);
    ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  function drawWindLines(ctx, x, y, t) {
    ctx.save();
    ctx.strokeStyle = "rgba(125, 211, 252, 0.85)";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    for (let i = 0; i < 3; i++) {
      const off = ((t * 140 + i * 24) % 70);
      ctx.beginPath();
      ctx.moveTo(x + off, y + (i - 1) * 14);
      ctx.lineTo(x + off + 32, y + (i - 1) * 14);
      ctx.stroke();
    }
    ctx.restore();
  }

  // ---------------------------------------------------------------------------
  // GAME-SPECIFIC ANIMATION RENDERERS (1..21)
  // ---------------------------------------------------------------------------
  const RENDERERS = {
    // #1 Cup Stack Attack
    1(ctx, t) {
      ctx.fillStyle = "rgba(245, 158, 11, 0.18)";
      ctx.beginPath();
      ctx.ellipse(455, 392, 130, 16, 0, 0, Math.PI * 2);
      ctx.fill();

      const totalCups = 15, stepY = 14.5, baseX = 435, baseY = 390;
      let targetIdx = 0, movingP = -1, movingTarget = false, cycled = 0;
      if (t < 4.0) {
        targetIdx = 0;
      } else if (t < 10.5) {
        const localT = t - 4.0, cycleDur = 0.46;
        const cycleNum = Math.floor(localT / cycleDur);
        const frac = (localT % cycleDur) / cycleDur;
        cycled = Math.min(13, cycleNum);
        targetIdx = Math.min(13, cycleNum);
        if (cycleNum < 14) { movingP = frac; movingTarget = false; }
      } else if (t < 14.5) {
        const localT = t - 10.5;
        if (localT < 1.3) { targetIdx = 14; cycled = 14; }
        else if (localT < 2.8) { targetIdx = -1; movingP = (localT - 1.3) / 1.5; movingTarget = true; cycled = 14; }
        else { targetIdx = 0; cycled = 15; }
      } else { targetIdx = 0; cycled = 15; }

      const visible = movingP >= 0 ? totalCups - 1 : totalCups;
      for (let i = 0; i < visible; i++) {
        let dropOffset = 0;
        if (t < 1.8) {
          const appearAt = i * 0.08;
          if (t < appearAt) continue;
          dropOffset = -(1 - clamp01((t - appearAt) / 0.35)) * 160;
        }
        drawCup(ctx, baseX, baseY - i * stepY + dropOffset, i === targetIdx, 1);
      }

      if (movingP >= 0) {
        const startY = baseY - (totalCups - 1) * stepY - 12, endY = baseY + 4;
        const arcX = baseX + Math.sin(movingP * Math.PI) * 175;
        const arcY = startY + (endY - startY) * smoothstep(movingP) - Math.sin(movingP * Math.PI) * 35;
        drawCup(ctx, arcX, arcY, movingTarget, 1.04);
      }

      if (t < 4.0) drawStatusBadge(ctx, "15 CUPS • 1 RED CUP AT BOTTOM", 480, 114);
      else if (t < 10.5) drawStatusBadge(ctx, `TOP → BOTTOM  •  CYCLED: ${cycled}/15`, 480, 114, "#38bdf8");
      else if (t < 14.5) drawStatusBadge(ctx, (t - 10.5) < 1.3 ? "★ TOP REACHED!" : "★ BACK TO BOTTOM!", 480, 114, "#fef08a");
      else { drawConfetti(ctx, baseX, 250, t - 14.5); drawStatusBadge(ctx, "✓ FULL CYCLE COMPLETE!", 480, 114, "#4ade80"); }
    },

    // #2 Pyramid Crash (5-4-3-2-1 then collapse)
    2(ctx, t) {
      drawTable(ctx, 392);
      const rows = [5, 4, 3, 2, 1];
      const positions = [];
      rows.forEach((count, rIdx) => {
        const y = 390 - rIdx * 42;
        const startX = 480 - ((count - 1) * 66) / 2;
        for (let c = 0; c < count; c++) positions.push({ x: startX + c * 66, y });
      });

      if (t < 3.5) {
        // Neat stack of 15 cups
        for (let i = 0; i < 15; i++) drawCup(ctx, 480, 390 - i * 11, false, 0.72);
        drawStatusBadge(ctx, "15 PLASTIC CUPS READY", 480, 114);
      } else if (t < 9.5) {
        // Build pyramid one by one
        const built = Math.min(15, Math.floor(((t - 3.5) / 5.2) * 15) + 1);
        for (let i = 0; i < built; i++) {
          drawCup(ctx, positions[i].x, positions[i].y, i === 14, 0.68, true);
        }
        drawStatusBadge(ctx, built === 15 ? "★ 5-4-3-2-1 PYRAMID BUILT!" : `BUILDING PYRAMID: ${built}/15`, 480, 114, built === 15 ? "#fef08a" : "#fcd34d");
      } else if (t < 13.0) {
        // Collapse back into single stack
        const p = smoothstep((t - 9.5) / 2.6);
        for (let i = 0; i < 15; i++) {
          const sx = positions[i].x, sy = positions[i].y;
          const ex = 480, ey = 390 - i * 11;
          drawCup(ctx, sx + (ex - sx) * p, sy + (ey - sy) * p, i === 14, 0.68 + p * 0.04, p < 0.5);
        }
        drawStatusBadge(ctx, "COLLAPSING BACK TO 1 STACK!", 480, 114, "#38bdf8");
      } else {
        for (let i = 0; i < 15; i++) drawCup(ctx, 480, 390 - i * 11, i === 14, 0.72);
        drawConfetti(ctx, 480, 250, t - 13.0);
        drawStatusBadge(ctx, "✓ PYRAMID CRASH COMPLETE!", 480, 114, "#4ade80");
      }
    },

    // #3 Bouncer (5 cups, bounce ping pong ball off table into each)
    3(ctx, t) {
      drawTable(ctx, 392);
      const cupXs = [360, 420, 480, 540, 600];
      const landed = t < 3.5 ? 0 : Math.min(5, Math.floor((t - 3.5) / 1.8) + (t >= 12.5 ? 1 : 0));

      // Draw balls already inside cups
      for (let i = 0; i < Math.min(5, landed); i++) {
        ctx.fillStyle = "#f97316";
        ctx.beginPath();
        ctx.arc(cupXs[i], 354, 10, 0, Math.PI * 2);
        ctx.fill();
      }
      cupXs.forEach((x, i) => drawCup(ctx, x, 390, i < landed, 0.62));

      // Active bouncing ball
      if (t >= 3.5 && t < 12.5) {
        const idx = Math.min(4, Math.floor((t - 3.5) / 1.8));
        const f = ((t - 3.5) % 1.8) / 1.8;
        const targetX = cupXs[idx];
        const bounceX = targetX - 115;
        let bx, by;
        if (f < 0.45) {
          const p = f / 0.45;
          bx = 260 + (bounceX - 260) * p;
          by = 230 + (382 - 230) * (p * p);
        } else {
          const p = (f - 0.45) / 0.55;
          bx = bounceX + (targetX - bounceX) * p;
          by = 382 - Math.sin(p * Math.PI) * 140 - p * 32;
        }
        // Dotted bounce trajectory
        ctx.strokeStyle = "rgba(252, 211, 77, 0.5)";
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(260, 230);
        ctx.lineTo(bounceX, 386);
        ctx.quadraticCurveTo((bounceX + targetX) / 2, 210, targetX, 350);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = "#fb923c";
        ctx.beginPath();
        ctx.arc(bx, by, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      if (t < 3.5) drawStatusBadge(ctx, "5 CUPS IN A ROW", 480, 114);
      else if (t < 13.0) drawStatusBadge(ctx, `BOUNCE INTO EACH CUP: ${Math.min(5, landed)}/5`, 480, 114, "#38bdf8");
      else { drawConfetti(ctx, 480, 260, t - 13.0); drawStatusBadge(ctx, "✓ ALL 5 CUPS FILLED!", 480, 114, "#4ade80"); }
    },

    // #4 Cup Blow (10 upside-down cups blown off table with straw)
    4(ctx, t) {
      // Table ending at x=600 so cups fall off right edge
      rrect(ctx, 240, 372, 360, 14, 6);
      ctx.fillStyle = "#92400e";
      ctx.fill();

      // Straw on left
      rrect(ctx, 242, 316, 78, 9, 4);
      ctx.fillStyle = "#38bdf8";
      ctx.fill();

      if (t >= 3.5 && t < 13.0) drawWindLines(ctx, 326, 320, t);

      const blown = t < 3.5 ? 0 : Math.min(10, Math.floor((t - 3.5) / 0.9));
      for (let i = 0; i < 10; i++) {
        const baseX = 572 - i * 24;
        if (i < blown) {
          const flyT = clamp01(((t - 3.5) - i * 0.9) / 0.8);
          const x = baseX + flyT * 190;
          const y = 370 + flyT * flyT * 120;
          if (y < 430) drawCup(ctx, x, y, false, 0.48, true, flyT * 1.4);
        } else {
          drawCup(ctx, baseX, 370, false, 0.48, true);
        }
      }

      if (t < 3.5) drawStatusBadge(ctx, "10 UPSIDE-DOWN CUPS ON EDGE", 480, 114);
      else if (t < 13.0) drawStatusBadge(ctx, `BLOW WITH STRAW ONLY • CLEARED: ${blown}/10`, 480, 114, "#38bdf8");
      else { drawConfetti(ctx, 480, 260, t - 13.0); drawStatusBadge(ctx, "✓ TABLE CLEARED!", 480, 114, "#4ade80"); }
    },

    // #5 Cup Head (cup on forehead + bounce ball into it)
    5(ctx, t) {
      drawTable(ctx, 392);
      // Stylized camper head on right
      const hx = 560, hy = 315;
      ctx.fillStyle = "#f59e0b";
      ctx.beginPath();
      ctx.arc(hx, hy, 42, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#0f172a";
      ctx.beginPath();
      ctx.arc(hx - 14, hy - 6, 4.5, 0, Math.PI * 2);
      ctx.fill();
      // Smile
      ctx.strokeStyle = "#0f172a";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(hx - 10, hy + 8, 12, 0.2, Math.PI - 0.6);
      ctx.stroke();

      // Cup strapped on forehead
      const caught = t >= 10.5;
      drawCup(ctx, hx - 12, hy - 40, caught, 0.72, false, -0.18);

      if (t >= 4.0 && t < 10.5) {
        const f = ((t - 4.0) % 3.25) / 3.25;
        let bx, by;
        if (f < 0.45) {
          const p = f / 0.45;
          bx = 290 + (415 - 290) * p;
          by = 230 + (384 - 230) * p * p;
        } else {
          const p = (f - 0.45) / 0.55;
          bx = 415 + (hx - 18 - 415) * p;
          by = 384 - Math.sin(p * Math.PI) * 195 - p * 145;
        }
        ctx.fillStyle = "#fb923c";
        ctx.beginPath();
        ctx.arc(bx, by, 10, 0, Math.PI * 2);
        ctx.fill();
      } else if (caught) {
        ctx.fillStyle = "#fb923c";
        ctx.beginPath();
        ctx.arc(hx - 16, hy - 74, 10, 0, Math.PI * 2);
        ctx.fill();
      }

      if (t < 4.0) drawStatusBadge(ctx, "CUP BALANCED ON FOREHEAD", 480, 114);
      else if (t < 10.5) drawStatusBadge(ctx, "BOUNCE BALL OFF TABLE → INTO CUP", 480, 114, "#38bdf8");
      else { drawConfetti(ctx, hx, hy - 50, t - 10.5); drawStatusBadge(ctx, "✓ FOREHEAD CATCH!", 480, 114, "#4ade80"); }
    },

    // #6 Yank Me (5 cups with 4 cards between them)
    6(ctx, t) {
      drawTable(ctx, 392);
      const yanked = t < 4.0 ? 0 : Math.min(4, Math.floor((t - 4.0) / 1.9) + (t >= 12.0 ? 1 : 0));
      const activeIdx = (t >= 4.0 && t < 11.6) ? Math.floor((t - 4.0) / 1.9) : -1;
      const activeFrac = activeIdx >= 0 ? ((t - 4.0) % 1.9) / 1.9 : 0;

      // Draw 5 cups from bottom (0) to top (4)
      for (let i = 0; i < 5; i++) {
        const cardsBelow = Math.max(0, i - Math.max(0, yanked - (4 - i)));
        // Simply compute how many gaps below cup i are still un-yanked
        let unyankedBelow = 0;
        for (let g = 0; g < i; g++) {
          // gap index from top is (3 - g)
          if ((3 - g) >= yanked) unyankedBelow++;
        }
        const y = 390 - i * 16 - unyankedBelow * 34;
        drawCup(ctx, 480, y, false, 0.78);

        // Draw card above cup i if i < 4
        if (i < 4) {
          const topOrder = 3 - i; // 0 = topmost card
          if (topOrder >= yanked) {
            let cx = 480;
            if (topOrder === activeIdx) cx = 480 + smoothstep(activeFrac) * 210;
            rrect(ctx, cx - 54, y - 48, 108, 7, 3);
            ctx.fillStyle = "#ef4444";
            ctx.fill();
            ctx.strokeStyle = "#fef08a";
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
        }
      }

      if (t < 4.0) drawStatusBadge(ctx, "5 CUPS + 4 CARDS BETWEEN", 480, 114);
      else if (t < 12.5) drawStatusBadge(ctx, `YANK CARDS TOP → BOTTOM (${Math.min(4, yanked)}/4)`, 480, 114, "#38bdf8");
      else { drawConfetti(ctx, 480, 270, t - 12.5); drawStatusBadge(ctx, "✓ CLEAN SINGLE STACK!", 480, 114, "#4ade80"); }
    },

    // #7 Chubby Bunny Relay (2 bowls 3m apart, spoon in mouth)
    7(ctx, t) {
      drawTable(ctx, 392);
      // Left bowl (full) & Right bowl (target)
      const drawBowl = (bx) => {
        ctx.fillStyle = "#38bdf8";
        ctx.beginPath();
        ctx.arc(bx, 366, 44, 0, Math.PI);
        ctx.fill();
        ctx.strokeStyle = "#e0f2fe";
        ctx.lineWidth = 2;
        ctx.stroke();
      };
      const moved = t < 4.0 ? 0 : Math.min(6, Math.floor((t - 4.0) / 1.5));
      for (let i = 0; i < Math.max(2, 8 - moved); i++) drawMarshmallow(ctx, 315 + (i % 3) * 14, 355 - Math.floor(i / 3) * 10, 9);
      for (let i = 0; i < moved; i++) drawMarshmallow(ctx, 615 + (i % 3) * 14, 355 - Math.floor(i / 3) * 10, 9);
      drawBowl(330);
      drawBowl(630);

      // Distance arrow
      ctx.fillStyle = "#cbd5e1";
      ctx.font = "700 14px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("◀────────  3 METERS  ────────▶", 480, 384);

      // Animated spoon ferrying a marshmallow
      if (t >= 4.0 && t < 13.0) {
        const f = ((t - 4.0) % 1.5) / 1.5;
        const sx = 330 + smoothstep(f) * 300;
        const sy = 275 - Math.sin(f * Math.PI) * 38;
        rrect(ctx, sx - 44, sy, 76, 8, 4);
        ctx.fillStyle = "#cbd5e1";
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(sx + 34, sy + 4, 18, 9, 0, 0, Math.PI * 2);
        ctx.fill();
        drawMarshmallow(ctx, sx + 34, sy - 8, 11);
      }

      if (t < 4.0) drawStatusBadge(ctx, "SPOON IN MOUTH • NO HANDS!", 480, 114);
      else if (t < 13.0) drawStatusBadge(ctx, `RELAY MARSHMALLOWS: ${moved} MOVED`, 480, 114, "#38bdf8");
      else { drawConfetti(ctx, 630, 290, t - 13.0); drawStatusBadge(ctx, "✓ RELAY COMPLETE!", 480, 114, "#4ade80"); }
    },

    // #8 Marshmallow Toss (underhand arc into cup, 5 catches)
    8(ctx, t) {
      drawTable(ctx, 392);
      const catches = t < 4.0 ? 0 : Math.min(5, Math.floor((t - 4.0) / 1.75) + (t >= 12.8 ? 1 : 0));
      drawCup(ctx, 610, 388, catches >= 5, 0.92);

      // Partner toss hand indicator on left
      ctx.fillStyle = "#fcd34d";
      ctx.font = "800 15px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("TOSSER (2m)", 315, 345);
      ctx.fillText("CATCHER", 610, 326);

      if (t >= 4.0 && t < 12.8) {
        const f = ((t - 4.0) % 1.75) / 1.75;
        const mx = 315 + (610 - 315) * f;
        const my = 310 - Math.sin(f * Math.PI) * 160 + f * 35;
        drawMarshmallow(ctx, mx, my, 12);
      }

      if (t < 4.0) drawStatusBadge(ctx, "STAND 2 METERS APART", 480, 114);
      else if (t < 13.0) drawStatusBadge(ctx, `CATCH 5 IN THE CUP: ${Math.min(5, catches)}/5`, 480, 114, "#38bdf8");
      else { drawConfetti(ctx, 610, 280, t - 13.0); drawStatusBadge(ctx, "✓ 5 MARSHMALLOWS CAUGHT!", 480, 114, "#4ade80"); }
    },

    // #9 Straw Suction (plate to cup via straw suction)
    9(ctx, t) {
      drawTable(ctx, 392);
      // Plate on left
      ctx.fillStyle = "#e2e8f0";
      ctx.beginPath();
      ctx.ellipse(355, 382, 62, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      const moved = t < 4.0 ? 0 : Math.min(15, Math.floor((t - 4.0) * 1.7));
      for (let i = 0; i < Math.max(1, 10 - Math.floor(moved * 0.6)); i++) {
        drawMarshmallow(ctx, 322 + (i % 4) * 20, 370 - Math.floor(i / 4) * 12, 9);
      }
      drawCup(ctx, 600, 390, moved >= 15, 0.9);

      if (t >= 4.0 && t < 13.0) {
        const f = ((t - 4.0) % 1.4) / 1.4;
        const sx = 355 + smoothstep(f) * 245;
        const sy = 280 - Math.sin(f * Math.PI) * 55;
        // Straw
        rrect(ctx, sx - 4, sy - 95, 8, 95, 3);
        ctx.fillStyle = "#38bdf8";
        ctx.fill();
        drawMarshmallow(ctx, sx, sy + 8, 11);
      }

      if (t < 4.0) drawStatusBadge(ctx, "15 MARSHMALLOWS • STRAW ONLY", 480, 114);
      else if (t < 13.0) drawStatusBadge(ctx, `SUCTION TRANSFER: ${moved}/15`, 480, 114, "#38bdf8");
      else { drawConfetti(ctx, 600, 290, t - 13.0); drawStatusBadge(ctx, "✓ ALL 15 TRANSFERRED!", 480, 114, "#4ade80"); }
    },

    // #10 Spoon Frog (catapult marshmallow into cup)
    10(ctx, t) {
      drawTable(ctx, 392);
      drawCup(ctx, 595, 390, t >= 11.5, 0.9);

      const f = t >= 4.0 ? ((t - 4.0) % 3.0) / 3.0 : 0;
      const tilt = (t >= 4.0 && f > 0.25 && f < 0.55) ? -0.35 : 0.14;

      // Lever spoon
      ctx.save();
      ctx.translate(340, 386);
      ctx.rotate(tilt);
      rrect(ctx, -45, -5, 95, 8, 4);
      ctx.fillStyle = "#e2e8f0";
      ctx.fill();
      ctx.restore();

      // Striker spoon slamming handle
      const slamY = (t >= 4.0 && f > 0.15 && f < 0.35) ? 372 : 300;
      rrect(ctx, 275, slamY, 44, 9, 4);
      ctx.fillStyle = "#fcd34d";
      ctx.fill();

      // Marshmallow flying into cup
      if (t < 4.0 || f <= 0.25) {
        drawMarshmallow(ctx, 382, 376, 11);
      } else if (f < 0.85) {
        const p = (f - 0.25) / 0.6;
        const mx = 382 + (595 - 382) * p;
        const my = 376 - Math.sin(p * Math.PI) * 190 - p * 34;
        drawMarshmallow(ctx, mx, my, 11);
      }

      if (t < 4.0) drawStatusBadge(ctx, "SET SPOON LEVER ON TABLE EDGE", 480, 114);
      else if (t < 12.5) drawStatusBadge(ctx, "SMACK HANDLE → CATAPULT INTO CUP!", 480, 114, "#38bdf8");
      else { drawConfetti(ctx, 595, 290, t - 12.5); drawStatusBadge(ctx, "✓ BULLSEYE LAUNCH!", 480, 114, "#4ade80"); }
    },

    // #11 Card Ninja (flick 5 cards into cup)
    11(ctx, t) {
      drawTable(ctx, 392);
      const scored = t < 4.0 ? 0 : Math.min(5, Math.floor((t - 4.0) / 1.75) + (t >= 12.8 ? 1 : 0));
      drawCard(ctx, 305, 355, 42, 58, 0, true);
      drawCup(ctx, 610, 390, scored >= 5, 0.92);

      if (t >= 4.0 && t < 12.8) {
        const f = ((t - 4.0) % 1.75) / 1.75;
        const cx = 315 + (610 - 315) * f;
        const cy = 335 - Math.sin(f * Math.PI) * 115 + f * 10;
        drawCard(ctx, cx, cy, 40, 26, f * Math.PI * 5, false);
      }

      if (t < 4.0) drawStatusBadge(ctx, "CUP 1.5 METERS AWAY", 480, 114);
      else if (t < 13.0) drawStatusBadge(ctx, `FLICK CARDS INTO CUP: ${Math.min(5, scored)}/5`, 480, 114, "#38bdf8");
      else { drawConfetti(ctx, 610, 290, t - 13.0); drawStatusBadge(ctx, "✓ 5 NINJA CARDS LANDED!", 480, 114, "#4ade80"); }
    },

    // #12 Face-Off (flip playing card on top of empty water bottle)
    12(ctx, t) {
      drawTable(ctx, 392);
      drawBottle(ctx, 480, 350, 0, 0, 1.05);

      const flipped = t >= 9.8;
      if (t >= 4.0 && t < 10.5) drawWindLines(ctx, 340, 240, t);

      let cardY = 248, scaleY = 0.25, angle = 0;
      if (t >= 7.5 && t < 9.8) {
        const p = (t - 7.5) / 2.3;
        cardY = 248 - Math.sin(p * Math.PI) * 75;
        angle = p * Math.PI;
        scaleY = 0.25 + Math.sin(p * Math.PI) * 0.75;
      }
      ctx.save();
      ctx.translate(480, cardY);
      ctx.scale(1, scaleY);
      drawCard(ctx, 0, 0, 74, 52, angle, flipped);
      ctx.restore();

      if (t < 4.0) drawStatusBadge(ctx, "CARD BALANCED ON EMPTY BOTTLE", 480, 114);
      else if (t < 9.8) drawStatusBadge(ctx, "BLOW ACROSS TO FLIP IT OVER!", 480, 114, "#38bdf8");
      else { drawConfetti(ctx, 480, 240, t - 9.8); drawStatusBadge(ctx, "✓ CLEAN BOTTLE FLIP!", 480, 114, "#4ade80"); }
    },

    // #13 Card Tower (3-story house of cards)
    13(ctx, t) {
      drawTable(ctx, 392);
      const drawTri = (cx, by) => {
        drawCard(ctx, cx - 18, by - 32, 12, 64, 0.28, false);
        drawCard(ctx, cx + 18, by - 32, 12, 64, -0.28, false);
      };
      const drawRoof = (cx, y) => {
        rrect(ctx, cx - 34, y, 68, 7, 3);
        ctx.fillStyle = "#f8fafc";
        ctx.fill();
      };

      const level = t < 3.5 ? 0 : t < 6.8 ? 1 : t < 10.0 ? 2 : 3;
      if (level >= 1) {
        drawTri(400, 390); drawTri(480, 390); drawTri(560, 390);
        drawRoof(440, 322); drawRoof(520, 322);
      }
      if (level >= 2) {
        drawTri(440, 322); drawTri(520, 322);
        drawRoof(480, 254);
      }
      if (level >= 3) {
        drawTri(480, 254);
      }

      if (level === 0) drawStatusBadge(ctx, "BUILD A 3-STORY CARD TOWER", 480, 114);
      else if (level < 3) drawStatusBadge(ctx, `STORY ${level} OF 3 BUILT`, 480, 114, "#38bdf8");
      else { drawConfetti(ctx, 480, 240, Math.max(0, t - 10.0)); drawStatusBadge(ctx, "✓ 3-STORY TOWER STANDING!", 480, 114, "#4ade80"); }
    },

    // #14 Nose Dive (transfer 5 cards using only nose)
    14(ctx, t) {
      drawTable(ctx, 392);
      const moved = t < 4.0 ? 0 : Math.min(5, Math.floor((t - 4.0) / 1.75) + (t >= 12.8 ? 1 : 0));
      for (let i = 0; i < Math.max(0, 5 - moved); i++) drawCard(ctx, 340, 382 - i * 4, 62, 14, 0, false);
      for (let i = 0; i < moved; i++) drawCard(ctx, 620, 382 - i * 4, 62, 14, 0, true);

      if (t >= 4.0 && t < 12.8) {
        const f = ((t - 4.0) % 1.75) / 1.75;
        const nx = 340 + smoothstep(f) * 280;
        const ny = 290 - Math.sin(f * Math.PI) * 55;
        // Stylized face/nose silhouette
        ctx.fillStyle = "#f59e0b";
        ctx.beginPath();
        ctx.arc(nx, ny - 38, 30, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(nx - 8, ny - 14);
        ctx.lineTo(nx + 8, ny - 14);
        ctx.lineTo(nx, ny + 4);
        ctx.closePath();
        ctx.fill();
        drawCard(ctx, nx, ny + 12, 54, 14, 0, true);
      }

      if (t < 4.0) drawStatusBadge(ctx, "DAB OF WATER ON NOSE • NO HANDS", 480, 114);
      else if (t < 13.0) drawStatusBadge(ctx, `NOSE TRANSFER: ${Math.min(5, moved)}/5 CARDS`, 480, 114, "#38bdf8");
      else { drawConfetti(ctx, 620, 300, t - 13.0); drawStatusBadge(ctx, "✓ ALL 5 CARDS MOVED!", 480, 114, "#4ade80"); }
    },

    // #15 Coin Stack (15 coins stacked vertically, one hand)
    15(ctx, t) {
      drawTable(ctx, 392);
      const count = t < 3.5 ? 1 : Math.min(15, Math.floor(((t - 3.5) / 9.2) * 15) + 1);
      for (let i = 0; i < count; i++) {
        drawCoin(ctx, 480, 384 - i * 12, 26, 8);
      }
      if (t < 3.5) drawStatusBadge(ctx, "ONE HAND ONLY • 15 COINS", 480, 114);
      else if (count < 15) drawStatusBadge(ctx, `STACKING VERTICALLY: ${count}/15`, 480, 114, "#38bdf8");
      else { drawConfetti(ctx, 480, 240, Math.max(0, t - 12.5)); drawStatusBadge(ctx, "✓ 15-COIN TOWER COMPLETE!", 480, 114, "#4ade80"); }
    },

    // #16 Elbow Catch (3-5 coins on elbow -> snap forward & catch)
    16(ctx, t) {
      const f = t >= 4.0 ? ((t - 4.0) % 4.5) / 4.5 : 0;
      const snapped = t >= 4.0 && f > 0.4;

      // Stylized forearm & elbow
      ctx.save();
      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = 22;
      ctx.lineCap = "round";
      ctx.beginPath();
      if (!snapped) {
        ctx.moveTo(350, 350);
        ctx.lineTo(445, 290); // elbow
        ctx.lineTo(540, 235); // hand raised
      } else {
        ctx.moveTo(350, 350);
        ctx.lineTo(445, 310);
        ctx.lineTo(520, 330); // hand snapped forward under coins!
      }
      ctx.stroke();
      ctx.restore();

      const coinX = snapped ? 518 : 445;
      const coinY = !snapped ? 275 : (f < 0.7 ? 275 + ((f - 0.4) / 0.3) * 48 : 323);
      for (let i = 0; i < 5; i++) drawCoin(ctx, coinX, coinY - i * 8, 18, 6);

      if (t < 4.0) drawStatusBadge(ctx, "BALANCE 3–5 COINS ON ELBOW", 480, 114);
      else if (t < 12.5) drawStatusBadge(ctx, snapped ? "SNAP & CATCH IN SAME HAND!" : "READY... SNAP FORWARD!", 480, 114, "#38bdf8");
      else { drawConfetti(ctx, 518, 300, t - 12.5); drawStatusBadge(ctx, "✓ ALL COINS CAUGHT!", 480, 114, "#4ade80"); }
    },

    // #17 Cookie Face (forehead -> mouth using only face muscles)
    17(ctx, t) {
      const cx = 480, cy = 265;
      // Friendly camper face
      ctx.fillStyle = "#f59e0b";
      ctx.beginPath();
      ctx.arc(cx, cy, 98, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#fef08a";
      ctx.lineWidth = 3;
      ctx.stroke();

      // Wiggling eyebrows & eyes
      const wig = (t >= 4.0 && t < 12.5) ? Math.sin(t * 14) * 5 : 0;
      ctx.fillStyle = "#0f172a";
      ctx.beginPath(); ctx.arc(cx - 32, cy - 16, 8, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + 32, cy - 16, 8, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 5; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(cx - 48, cy - 34 + wig); ctx.lineTo(cx - 16, cy - 36 - wig); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 16, cy - 36 - wig); ctx.lineTo(cx + 48, cy - 34 + wig); ctx.stroke();

      // Open mouth waiting for cookie
      ctx.fillStyle = "#7f1d1d";
      ctx.beginPath();
      ctx.ellipse(cx, cy + 48, 28, t > 11.5 ? 10 : 18, 0, 0, Math.PI * 2);
      ctx.fill();

      // Cookie sliding from forehead -> mouth
      if (t < 12.2) {
        const p = t < 4.0 ? 0 : smoothstep((t - 4.0) / 8.0);
        const ky = (cy - 62) + p * 108;
        const kx = cx + Math.sin(p * Math.PI * 6) * 10;
        ctx.fillStyle = "#b45309";
        ctx.beginPath(); ctx.arc(kx, ky, 22, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#451a03";
        [[-8, -5], [7, -7], [-2, 6], [9, 5], [-9, 7]].forEach(([dx, dy]) => {
          ctx.beginPath(); ctx.arc(kx + dx, ky + dy, 3.2, 0, Math.PI * 2); ctx.fill();
        });
      }

      if (t < 4.0) drawStatusBadge(ctx, "COOKIE ON FOREHEAD • NO HANDS!", 480, 114);
      else if (t < 12.2) drawStatusBadge(ctx, "WIGGLE DOWN TO YOUR MOUTH!", 480, 114, "#38bdf8");
      else { drawConfetti(ctx, cx, cy, t - 12.2); drawStatusBadge(ctx, "✓ CHOMP! CHALLENGE WON!", 480, 114, "#4ade80"); }
    },

    // #18 Mummy Wrap (toilet paper wrapping camper shoulders to knees)
    18(ctx, t) {
      const cx = 480;
      // Camper body silhouette
      ctx.fillStyle = "#f59e0b";
      ctx.beginPath(); ctx.arc(cx, 185, 24, 0, Math.PI * 2); ctx.fill();
      rrect(ctx, cx - 32, 214, 64, 152, 22);
      ctx.fillStyle = "#334155";
      ctx.fill();

      // Wrapping stripes from shoulders to knees
      const stripes = t < 4.0 ? 0 : Math.min(12, Math.floor(((t - 4.0) / 8.5) * 12) + 1);
      for (let i = 0; i < stripes; i++) {
        rrect(ctx, cx - 35, 218 + i * 12, 70, 9, 4);
        ctx.fillStyle = i % 2 === 0 ? "#f8fafc" : "#e2e8f0";
        ctx.fill();
      }

      // Orbiting toilet paper roll
      if (t >= 4.0 && t < 12.8) {
        const a = (t - 4.0) * 5.2;
        const rx = cx + Math.cos(a) * 95;
        const ry = 230 + (stripes / 12) * 120;
        ctx.strokeStyle = "#f8fafc";
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(cx, ry); ctx.lineTo(rx, ry); ctx.stroke();
        rrect(ctx, rx - 14, ry - 18, 28, 36, 6);
        ctx.fillStyle = "#ffffff";
        ctx.fill();
      }

      if (t < 4.0) drawStatusBadge(ctx, "PARTNER HOLDS ROLL • YOU SPIN!", 480, 114);
      else if (t < 12.8) drawStatusBadge(ctx, `WRAPPING SHOULDERS → KNEES (${Math.round((stripes / 12) * 100)}%)`, 480, 114, "#38bdf8");
      else { drawConfetti(ctx, cx, 260, t - 12.8); drawStatusBadge(ctx, "✓ CAMP MUMMY COMPLETE!", 480, 114, "#4ade80"); }
    },

    // #19 Bottle Flip Hat-Trick (3 upright flips in a row)
    19(ctx, t) {
      drawTable(ctx, 392);
      const flips = t < 4.0 ? 0 : Math.min(3, Math.floor((t - 4.0) / 2.9));
      let bx = 480, by = 350, angle = 0;
      if (t >= 4.0 && t < 12.7) {
        const f = ((t - 4.0) % 2.9) / 2.9;
        if (f < 0.65) {
          const p = f / 0.65;
          by = 350 - Math.sin(p * Math.PI) * 155;
          angle = p * Math.PI * 2;
        }
      }
      drawBottle(ctx, bx, by, angle, 0.28, 1.0);

      // 3 Hat-trick check circles
      for (let i = 0; i < 3; i++) {
        const done = i < flips || t >= 12.7;
        ctx.fillStyle = done ? "#22c55e" : "rgba(255,255,255,0.18)";
        ctx.beginPath(); ctx.arc(430 + i * 50, 162, 14, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#0f172a"; ctx.font = "900 14px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(done ? "✓" : String(i + 1), 430 + i * 50, 163);
      }

      if (t < 4.0) drawStatusBadge(ctx, "1/4 FULL 500ml WATER BOTTLE", 480, 114);
      else if (t < 12.7) drawStatusBadge(ctx, `LAND 3 IN A ROW: ${flips}/3`, 480, 114, "#38bdf8");
      else { drawConfetti(ctx, 480, 260, t - 12.7); drawStatusBadge(ctx, "✓ HAT-TRICK LANDED!", 480, 114, "#4ade80"); }
    },

    // #20 Human Pendulum (hanging marshmallow knocking over 5 cups)
    20(ctx, t) {
      drawTable(ctx, 392);
      const cupXs = [360, 420, 480, 540, 600];
      const knocked = t < 4.0 ? 0 : Math.min(5, Math.floor((t - 4.0) / 1.75) + (t >= 12.8 ? 1 : 0));

      cupXs.forEach((x, i) => {
        const fallen = i < knocked;
        drawCup(ctx, x + (fallen ? 18 : 0), fallen ? 386 : 390, false, 0.62, false, fallen ? 1.45 : 0);
      });

      // Overhead string & swinging marshmallow
      const swing = t < 4.0 ? 0 : Math.sin((t - 4.0) * 3.4) * 145;
      const mx = 480 + swing;
      const my = 355 - Math.abs(swing) * 0.16;
      ctx.strokeStyle = "#fcd34d";
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(480, 140); ctx.lineTo(mx, my); ctx.stroke();
      drawMarshmallow(ctx, mx, my, 15);

      if (t < 4.0) drawStatusBadge(ctx, "HANG MARSHMALLOW AT KNEE HEIGHT", 480, 114);
      else if (t < 13.0) drawStatusBadge(ctx, `SWING & KNOCK ALL 5 CUPS: ${Math.min(5, knocked)}/5`, 480, 114, "#38bdf8");
      else { drawConfetti(ctx, 480, 270, t - 13.0); drawStatusBadge(ctx, "✓ ALL 5 CUPS KNOCKED OVER!", 480, 114, "#4ade80"); }
    },

    // #21 Blindfold Balance (one leg, eyes closed, arms outstretched, 60s)
    21(ctx, t) {
      const cx = 480, sway = Math.sin(t * 2.4) * 0.05;
      ctx.save();
      ctx.translate(cx, 385);
      ctx.rotate(sway);

      // Standing leg
      ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 14; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(0, -105); ctx.lineTo(0, 0); ctx.stroke();
      // Raised leg
      ctx.beginPath(); ctx.moveTo(0, -105); ctx.lineTo(44, -85); ctx.lineTo(30, -45); ctx.stroke();
      // Torso
      ctx.beginPath(); ctx.moveTo(0, -195); ctx.lineTo(0, -105); ctx.stroke();
      // Outstretched arms
      ctx.beginPath(); ctx.moveTo(-95, -170); ctx.lineTo(95, -170); ctx.stroke();
      // Head with closed eyes
      ctx.fillStyle = "#fcd34d";
      ctx.beginPath(); ctx.arc(0, -222, 26, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#0f172a"; ctx.font = "900 13px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("—   —", 0, -220);
      ctx.restore();

      // 60s balance progress bar
      const pct = t < 4.0 ? 0 : clamp01((t - 4.0) / 9.0);
      rrect(ctx, 330, 396, 300, 14, 7);
      ctx.fillStyle = "rgba(255,255,255,0.16)"; ctx.fill();
      rrect(ctx, 330, 396, 300 * pct, 14, 7);
      ctx.fillStyle = pct >= 1 ? "#22c55e" : "#f59e0b"; ctx.fill();

      if (t < 4.0) drawStatusBadge(ctx, "ONE LEG • ARMS OUT • EYES CLOSED", 480, 114);
      else if (pct < 1) drawStatusBadge(ctx, `HOLD STEADY: ${Math.round(pct * 60)}s / 60s`, 480, 114, "#38bdf8");
      else { drawConfetti(ctx, cx, 240, t - 13.0); drawStatusBadge(ctx, "✓ 60 SECONDS BALANCED!", 480, 114, "#4ade80"); }
    }
  };

  const PACE_SCALE = 1.4;
  Object.keys(GAME_VIDEO_CONFIGS).forEach((id) => {
    const c = GAME_VIDEO_CONFIGS[id];
    c.baseDuration = c.duration;
    c.duration = Math.round(c.duration * PACE_SCALE);
    c.steps = c.steps.map((s) => ({ ...s, at: s.at * PACE_SCALE }));
    c.narration = c.narration.map((n) => ({ ...n, at: n.at * PACE_SCALE }));
  });

  function drawWrappedCaption(ctx, text, cx, cy, maxWidth, lineHeight) {
    const words = text.split(" ");
    const lines = [];
    let current = "";
    for (let i = 0; i < words.length; i++) {
      const test = current ? current + " " + words[i] : words[i];
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = words[i];
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);

    if (lines.length <= 1) {
      ctx.fillText(text, cx, cy, maxWidth);
    } else {
      const startY = cy - ((lines.length - 1) * lineHeight) / 2;
      lines.forEach((line, idx) => {
        ctx.fillText(line, cx, startY + idx * lineHeight, maxWidth);
      });
    }
  }

  function renderFrame(ctx, W, H, game, t, bgImg, bgReady) {
    const cfg = GAME_VIDEO_CONFIGS[game.id] || GAME_VIDEO_CONFIGS[1];
    const dur = cfg.duration || 22;
    const animT = t / PACE_SCALE;
    ctx.clearRect(0, 0, W, H);

    // 1. Full-bleed Drakensberg Camping Photo with gentle Ken Burns zoom
    const zoom = 1.0 + (t / dur) * 0.06;
    if (bgReady) {
      const iw = W * zoom, ih = H * zoom;
      ctx.drawImage(bgImg, (W - iw) / 2, (H - ih) / 2, iw, ih);
    } else {
      const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
      bgGrad.addColorStop(0, "#1e293b");
      bgGrad.addColorStop(1, "#0f172a");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);
    }

    // Cinematic scrim
    const scrim = ctx.createLinearGradient(0, 0, 0, H);
    scrim.addColorStop(0, "rgba(15, 23, 42, 0.48)");
    scrim.addColorStop(0.32, "rgba(15, 23, 42, 0.18)");
    scrim.addColorStop(0.68, "rgba(15, 23, 42, 0.42)");
    scrim.addColorStop(1, "rgba(2, 6, 23, 0.86)");
    ctx.fillStyle = scrim;
    ctx.fillRect(0, 0, W, H);

    // Top-left Drakensberg + Game Title Badge
    const headerText = `⛰️ ATKV DRAKENSVILLE • #${game.id} ${game.title.toUpperCase()}`;
    ctx.font = "800 14px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
    const badgeW = Math.min(540, ctx.measureText(headerText).width + 32);
    rrect(ctx, 24, 20, badgeW, 38, 19);
    ctx.fillStyle = "rgba(15, 23, 42, 0.80)";
    ctx.fill();
    ctx.strokeStyle = "rgba(252, 211, 77, 0.45)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = "#fcd34d";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(headerText, 38, 39);

    // Top-right 60s pill
    const pulse = t > dur - 4.2 ? 1 + Math.sin(t * 10) * 0.05 : 1;
    ctx.save();
    ctx.translate(W - 96, 39);
    ctx.scale(pulse, pulse);
    rrect(ctx, -72, -19, 144, 38, 19);
    ctx.fillStyle = t > dur - 4.2 ? "rgba(234, 88, 12, 0.9)" : "rgba(15, 23, 42, 0.80)";
    ctx.fill();
    ctx.strokeStyle = "rgba(252, 211, 77, 0.55)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = "#f8fafc";
    ctx.font = "800 15px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("⏱️ 60 SECONDS", 0, 1);
    ctx.restore();

    // Stage spotlight panel over Drakensberg camp scene
    rrect(ctx, 220, 78, 520, 342, 24);
    ctx.fillStyle = "rgba(15, 23, 42, 0.62)";
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // 2. Game-specific animation (paced cleanly to match full narration)
    const fn = RENDERERS[game.id] || RENDERERS[1];
    fn(ctx, animT);

    // 3. Lower-Third TV Subtitle Caption Bar (auto-wrapped so text never clips)
    let activeStep = cfg.steps[0];
    for (let i = 0; i < cfg.steps.length; i++) {
      if (t >= cfg.steps[i].at) activeStep = cfg.steps[i];
    }

    rrect(ctx, 40, 434, W - 80, 88, 16);
    ctx.fillStyle = "rgba(15, 23, 42, 0.90)";
    ctx.fill();
    ctx.strokeStyle = "rgba(252, 211, 77, 0.45)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = "#f59e0b";
    ctx.font = "900 13px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(activeStep.label, W / 2, 454);

    ctx.fillStyle = "#f8fafc";
    ctx.font = "800 19px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
    drawWrappedCaption(ctx, activeStep.text, W / 2, 489, W - 124, 24);
  }

  window.GAME_VIDEO_ENGINE = {
    configs: GAME_VIDEO_CONFIGS,
    renderFrame
  };
})();
