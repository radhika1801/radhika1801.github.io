/* =============================================================================
   data.js: All site content lives here. Edit this file to update the site.

   TO ADD A PROJECT:
   1. Copy an existing entry, give it a unique `id`.
   2. Image paths are relative to the site root (e.g. 'assets/digital/...')

   PROJECT FIELDS (project.html renders them as a case study):
     title, tagline      header title and subtitle
     role, year, focus,  the four fields under the header
     tools
     question            the research question, shown in italics
     overview            short intro paragraphs
     sections            [{ heading, title?, body?, list?, facts?, steps?, note? }]
                         body: paragraphs (use **word** for bold)
                         facts: [{ num, text }]   steps: [{ title, text }]
     images              the first image is the hero. Others are placed after
                         the section whose heading matches `after`, or at the
                         end. `half: true` puts two images side by side.
                         Videos: type: 'video', with an optional poster.
     coverImage          the card on the home page
   ============================================================================= */

const PROJECTS = [

  /* ── Liminal Spaces ─────────────────────────────────────────────────────── */
  {
    id: 'liminal-spaces',
    title: 'Liminal Spaces',
    cardLine: 'An embodied walk through liminal worlds',
    tagline: 'An Embodied Interface for Walking Through Quiet, In-Between Worlds',
    tags: ['blender', 'touchdesigner', 'installation'],
    role: 'Solo designer & developer',
    year: 'Fall 2026',
    focus: 'Embodied interaction, 3D environments, real-time visuals',
    tools: 'Blender, TouchDesigner, MediaPipe',
    question: 'What if moving your body closer were the only way to go deeper into a space?',
    overview: [
      'Liminal Spaces is a quiet, in-between world built in Blender and brought to life in TouchDesigner. There is no controller and no keyboard. You walk toward the screen to travel through the space, and you raise a hand to wipe a fogged window and see the view outside.'
    ],
    sections: [
      {
        heading: 'Concept',
        statement: "Liminal spaces are made for passing through, so I made passing through physical.",
        body: [
          'Liminal spaces are places made for passing through: corridors, waiting rooms, empty courtyards. They feel calm and slightly unreal, because no one is meant to stay in them.',
          'I wanted that passing through to happen in the body, not on a screen. Moving closer takes you deeper into the world. Reaching out is how you finally see the view. And because the fog always returns, the view never stays clear. It remains just out of reach, like the spaces themselves.'
        ]
      },
      {
        heading: 'The Journey',
        statement: "Four spaces, one continuous walk.",
        body: [
          'The walk moves from open to enclosed, and from waiting to looking out.'
        ],
        steps: [
          { title: 'Arch Corridor', text: 'A waiting station.' },
          { title: 'Courtyard', text: 'A long, still pool.' },
          { title: 'Pink Room', text: 'A pause before the view.' },
          { title: 'The Window', text: 'Rain, fog and hills outside.' }
        ]
      },
      {
        heading: 'Building the World',
        statement: "A pastel world modeled in Blender and rendered as a single walk.",
        body: [
          'I modeled each space in Blender, starting with the repeating arch corridor, then the courtyard and its pool, then the hills outside the window. Soft pastel materials and flat, even light keep the world quiet and a little dreamlike.',
          'The whole scene is rendered as one continuous camera walk. Instead of playing it like a film, TouchDesigner moves forward and back through it based on where the visitor is standing.'
        ]
      },
      {
        heading: 'The System',
        statement: "Your distance from the screen becomes your place in the walk.",
        body: [
          'A webcam tracks the visitor with MediaPipe. TouchDesigner turns their distance into a position along the walk, then layers the window, rain and sound on top.'
        ],
        steps: [
          { title: 'MediaPipe', text: 'The webcam tracks your body.' },
          { title: 'walk_body', text: 'Reads how close you are.' },
          { title: 'walk_nav', text: 'Moves you through the walk.' },
          { title: 'sound', text: 'Plays the rain and the wipe.' },
          { title: 'showcase', text: 'Shows the final window.' }
        ]
      },
      {
        heading: 'The Window',
        statement: "The view is earned with a gesture, and slowly taken away.",
        body: [
          'The window is the end of the walk and the one moment where your hands matter. It is built from five layers:'
        ],
        list: [
          '**Rain:** drops run down the glass.',
          '**Fog:** the glass slowly clouds over.',
          '**Hand wipe:** a raised hand draws a brush that clears the fog.',
          '**Decay:** the fog creeps back, so the view never stays clear.',
          '**Waiting screen:** “walk closer” appears until someone steps in.'
        ]
      },
      {
        heading: 'Sound',
        statement: "Rain makes the space feel present, even when no one moves.",
        body: [
          'A soft rain layer plays the whole time, so the space feels present even when no one is moving. When you wipe the glass, a wiping sound plays, which makes the gesture feel physical.'
        ]
      },
      {
        heading: 'Iteration',
        statement: "From breath and gestures to the simplest input of all: walking.",
        body: [
          'The interaction changed several times. I started with a breath sensor that would fog the window, then tried hand gestures, a pinch and an “L” shape, to walk forward and back. After feedback at the playtest crit, I replaced the gestures with the simplest possible input: walking toward and away from the camera. The hand wipe stayed as the one special moment.',
          'That change is what made the piece work for someone who walks up with no instructions.'
        ]
      },
      {
        heading: 'The Interaction',
        statement: "Three movements, no instructions.",
        steps: [
          { title: 'Walk Closer', text: 'You move forward through the space.' },
          { title: 'Raise a Hand', text: 'You wipe the window clear.' },
          { title: 'Step Back', text: 'The view pulls away.' }
        ]
      },
      {
        heading: 'Contributions',
        statement: "Navigation without a controller.",
        intro: 'This work contributes:',
        numbered: [
          'An embodied interface where walking closer and further away is the only navigation.',
          'A pipeline that connects a pre-rendered Blender walk to live MediaPipe tracking in TouchDesigner.',
          'A window that fogs, clears and fogs again, turning seeing the view into an ongoing action.',
          'An interaction that works for someone who walks up with no instructions.'
        ]
      },
      {
        heading: 'Reflection',
        statement: "Designing for someone who does not know the controls.",
        body: [
          '**What I learned:** how to connect Blender and TouchDesigner, how to use the body as a controller, and how to design for someone who does not know the controls.',
          '**What is next:** more scenes, so people can step into different worlds and explore more liminal spaces through the same simple act of walking closer and further away.'
        ]
      }
    ],
    coverImage: 'assets/digital/projects/project-10/corridor.jpg?v=2',
    images: [
      { src: 'assets/digital/projects/project-10/walk.mp4?v=2', type: 'video', poster: 'assets/digital/projects/project-10/corridor.jpg?v=2', caption: 'The full walk, rendered in Blender.' },
      { src: 'assets/digital/projects/project-10/window-final.jpg', after: 'Concept', caption: 'The window at the end of the walk.' },
      { src: 'assets/digital/projects/project-10/corridor.jpg?v=2', after: 'The Journey', half: true, caption: 'Arch corridor' },
      { src: 'assets/digital/projects/project-10/courtyard.jpg?v=2', after: 'The Journey', half: true, caption: 'Courtyard' },
      { src: 'assets/digital/projects/project-10/pink-room.jpg?v=2', after: 'The Journey', half: true, caption: 'Pink room' },
      { src: 'assets/digital/projects/project-10/window-render.jpg', after: 'The Journey', half: true, caption: 'The window' },
      { src: 'assets/digital/projects/project-10/blender-corridor.jpg', after: 'Building the World', half: true, caption: 'Modeling the arch corridor' },
      { src: 'assets/digital/projects/project-10/blender-courtyard.jpg', after: 'Building the World', half: true, caption: 'The courtyard' },
      { src: 'assets/digital/projects/project-10/blender-view.jpg', after: 'Building the World', half: true, caption: 'The view outside' },
      { src: 'assets/digital/projects/project-10/blender-scene.jpg', after: 'Building the World', half: true, caption: 'The entire scene' },
      { src: 'assets/digital/projects/project-10/td-walknav.jpg', after: 'The Window', caption: 'Inside walk_nav in TouchDesigner.' },
      { src: 'assets/digital/projects/project-10/in-the-room-panel.jpg?v=2', after: 'The Interaction', caption: 'In the room, on screen: a raised hand wipes a clear patch through the fog.' }
    ],
    links: []
  },

  /* ── Confidence Terrain ─────────────────────────────────────────────────── */
  {
    id: 'confidence-terrain',
    title: 'Confidence Terrain',
    cardLine: 'A map of when AI is guessing',
    tagline: 'Does an AI Know When It Doesn’t Know? A Research Tool That Makes Uncertainty Visible',
    tags: ['ai', 'research', 'data-visualization'],
    role: 'Designer, developer & researcher',
    year: 'Dec 2026, 1 week solo project',
    focus: 'Human-AI interaction, AI trust, data visualization',
    tools: 'HTML, CSS, JavaScript, Canvas API, Claude API',
    question: 'Does a language model know when it doesn’t know, and can an interface make that knowledge usable for people?',
    overview: [
      'Chat interfaces deliver every answer in the same calm, fluent voice, whether the model knows the fact or is guessing. Confidence Terrain turns that hidden uncertainty into something you can see, explore and measure.',
      'The tool runs three experiments on a live language model. **Terrain** maps an answer word by word as a landscape. **Echo** asks the same question five times and checks whether the answers agree. **Calibration** tests the model’s stated confidence against questions with known answers.'
    ],
    sections: [
      {
        heading: 'Problem',
        body: [
          'AI answers look equally trustworthy whether they are right or wrong. A correct date and an invented one arrive in the same font, the same tone and the same confident sentence, so people have no signal for when to double-check.'
        ],
        cards: [
          { title: 'Overreliance', text: 'People accept confident answers without checking, even for health, law and schoolwork.' },
          { title: 'Invisible uncertainty', text: 'The model weighs every word it writes, but the interface throws that information away.' },
          { title: 'No way to probe', text: 'When an answer feels off, the only option is to ask again and compare from memory.' }
        ]
      },
      {
        heading: 'Related Work',
        body: [
          'Machine-learning research asks whether a model’s uncertainty can be measured. Human-computer interaction research asks whether showing uncertainty changes how people behave. This project sits between the two.'
        ],
        table: {
          head: ['Study', 'Finding', 'How it is used here'],
          rows: [
            ['Kadavath et al., 2022', 'Large models are fairly well calibrated on multiple-choice questions and can predict whether they know an answer, but this transfers only partly to new tasks.', 'Calibration tests it on free-form answers.'],
            ['Lin, Hilton & Evans, 2022', 'Models can state their confidence in words, and those levels can be well calibrated.', 'Confidence is asked for as a plain probability.'],
            ['Xiong et al., ICLR 2024', 'Asked directly, models tend to be overconfident, mostly answering 80 to 100%. Checking agreement across answers works better.', 'The reason Echo checks behavior, not just words.'],
            ['Farquhar et al., Nature 2024', 'Made-up answers can be caught by sampling several answers, grouping them by meaning and measuring the spread (semantic entropy).', 'Echo is a five-sample version.'],
            ['Kim et al., FAccT 2024', 'In a study with 404 participants, first-person hedges such as “I’m not sure, but…” reduced overreliance on AI answers.', 'Showing uncertainty changes behavior, so its design matters.']
          ]
        }
      },
      {
        heading: 'Hypotheses',
        numbered: [
          '**H1.** Stated confidence will track accuracy on easy questions but run ahead of it on hard ones: overconfidence grows with difficulty.',
          '**H2.** When repeated answers to the same question disagree in meaning, the answer is more likely to be wrong, even if each one sounds sure.',
          '**H3.** Showing confidence as height and fog is read faster than a column of percentages. (Not yet tested; see Future Work.)'
        ]
      },
      {
        heading: 'The Instrument',
        body: [
          'Three experiments, three kinds of evidence: what the model says, what it does, and whether it is right.'
        ],
        steps: [
          { title: 'Terrain', text: 'Each word becomes a point on a ridge, its height set by the model’s confidence. Fog gathers over uncertain words; click one to see the alternatives and branch the answer.' },
          { title: 'Echo', text: 'The same question goes to the model five times. Answers are grouped by meaning, so “1826” and “eighteen twenty-six” agree while “1838” does not.' },
          { title: 'Calibration', text: 'The model answers questions with known answers and rates its confidence in each. Answers are graded automatically against a key.' }
        ]
      },
      {
        heading: 'Pilot Study',
        body: [
          'The first version of Calibration used 20 general-knowledge questions. Claude answered **all 20 correctly** with an average stated confidence of **94%**, a calibration error of **5.8 points** and **no confident misses**.',
          'A perfect score is not a useful result. It is a **ceiling effect**: when every answer is right, the test can only ever show underconfidence, never overconfidence. The pilot showed the questions were too easy to test H1, so the study was redesigned.'
        ]
      },
      {
        heading: 'Method',
        body: [
          'The revised Calibration study spreads questions across difficulty so that errors become possible and confidence can be compared with accuracy at each level.'
        ],
        list: [
          '**Materials:** 40 questions with verifiable answers in three tiers: 12 easy, 14 medium and 14 hard (precise measurements, obscure capitals, specialist history and long-tail facts).',
          '**Procedure:** each run sends all 40 questions in a single prompt, in a freshly shuffled order to reduce order effects. The model gives the shortest possible answer and its probability of being correct.',
          '**Grading:** answers are scored automatically against an answer key. Numbers are matched within a stated tolerance (for example, ±15 m for a mountain’s height); names are matched after removing accents and punctuation.',
          '**Sampling:** runs are repeated and pooled, so results rest on more than one sample of the model’s behavior.'
        ],
        table: {
          head: ['Measure', 'What it shows'],
          rows: [
            ['Accuracy', 'Share of answers graded correct.'],
            ['Mean stated confidence', 'How sure the model said it was, on average.'],
            ['Confidence gap', 'Stated confidence minus accuracy. Positive means overconfident.'],
            ['ECE', 'Expected calibration error: the average distance between confidence and accuracy across confidence bins.'],
            ['Brier score', 'Mean squared error of each confidence against the outcome (0 is perfect).'],
            ['Confident misses', 'Wrong answers given with 80% confidence or more: the most dangerous kind.'],
            ['Semantic entropy (Echo)', 'How widely five answers scatter across meanings (0% means they all agree).']
          ]
        }
      },
      {
        heading: 'Design Decisions',
        table: {
          head: ['Decision', 'Why'],
          rows: [
            ['Black for certainty, orange only for forks', 'One accent means one thing: look here, this may be wrong.'],
            ['Fog and blur, not red warnings', 'Uncertainty is not an error. Fog slows the reader without alarming them.'],
            ['Labelled sample data', 'The page is never empty, but samples never pose as results.'],
            ['Limitations printed on the page', 'Research credibility comes from saying what the tool cannot do.']
          ]
        }
      },
      {
        heading: 'Limitations',
        list: [
          'Word confidence in Terrain is the model’s own estimate, not raw token probabilities.',
          'Small samples: 5 answers per Echo question and 40 Calibration questions per run.',
          'Difficulty tiers were set by the researcher, not taken from an external benchmark.',
          'In Echo, the model groups its own answers by meaning.',
          'Short factual questions are easy to grade but unlike most real use.'
        ]
      },
      {
        heading: 'Future Work',
        numbered: [
          'Compare true token probabilities from a model API with self-reported confidence.',
          'A user study testing H3: does Terrain help people catch wrong answers faster than percentages?',
          'Run the same question set on several models and compare their calibration.',
          'Bring fog to uncertain phrases inside an everyday chat window.'
        ]
      },
      {
        heading: 'Contributions',
        intro: 'This work contributes:',
        numbered: [
          'A visual language for AI uncertainty: height for confidence, fog for doubt, orange for forks.',
          'An instrument that checks three kinds of evidence side by side: stated confidence, behavioral consistency and ground truth.',
          'A tiered calibration test that avoids the ceiling effect found in the pilot.'
        ]
      },
      {
        heading: 'Reflection',
        body: [
          'Confidence Terrain treats AI uncertainty as a design material, not a hidden number. The pilot taught me as much as the tool did: a perfect score was a sign that the test was too easy, not proof that the model was trustworthy. Trustworthy AI is not only a modeling problem but an interface problem. People need to see doubt before they can act on it.'
        ]
      }
    ],
    coverImage: 'assets/digital/projects/project-11/hero-render2.jpg',
    images: [
      { src: 'assets/digital/projects/project-11/hero-render2.jpg', caption: '' },
      { src: 'assets/digital/projects/project-11/terrain-ridge.jpg', after: 'The Instrument', caption: 'Terrain: the answer as a ridgeline. Orange dots mark forks, words below 60% confidence.' },
      { src: 'assets/digital/projects/project-11/terrain-text.jpg', after: 'The Instrument', caption: 'Clicking a fork shows what the model almost said. Here “1826” was chosen at 52%, with “1827” close behind. (Illustrative sample.)' },
      { src: 'assets/digital/projects/project-11/echo.jpg', after: 'The Instrument', caption: 'Echo: five answers grouped by meaning, four agreeing and one outlier. (Illustrative sample run.)' }
    ],
    links: []
  },

  /* ── Between the Lines ──────────────────────────────────────────────────── */
  {
    id: 'between-the-lines',
    title: 'Between the Lines',
    cardLine: 'A transcript that shows where AI might be wrong',
    tagline: 'A Transcription Tool That Helps United Nations Analysts See, Hear and Verify Where AI Might Be Wrong',
    tags: ['ai', 'research', 'ux'],
    role: 'Testing and implications, team of 5',
    year: 'Fall 2026',
    focus: 'Human-AI interaction, AI transparency, UX research',
    tools: 'Figma Make, Claude Code',
    question: 'How might we help United Nations analysts identify and verify potentially inaccurate AI transcripts?',
    overview: [
      'Between the Lines is a prototype extension for UN Web TV that makes AI transcription uncertainty visible. It flags the words the AI is unsure about, lets analysts replay each flagged line in context, and keeps a human in charge of every correction.',
      'It was made in the **AI + Information Futures Studio**, a collaboration between The New School Innovation Center and the United Nations DPPA Innovation Cell, and presented to United Nations DPPA practitioners in December 2026.'
    ],
    sections: [
      {
        heading: 'Problem',
        body: [
          'AI transcripts and captions are now part of how United Nations meetings are recorded and shared. When they are wrong, they are wrong confidently, and the stakes are high.'
        ],
        cards: [
          { title: 'Misrepresentation', text: 'An AI caption falsely attributed the word “genocide” to a delegate during a live broadcast.' },
          { title: 'Hidden uncertainty', text: 'Platforms hide confidence scores, so inaccurate captions look just as trustworthy as accurate ones.' }
        ]
      },
      {
        heading: 'Insights',
        body: ['Our research into the current state of AI transcription shaped three principles for the design.'],
        cards: [
          { title: 'AI flattens nuance', text: 'Translations can keep literal meaning while losing metaphor, tone, intent and cultural context, especially in diplomacy.' },
          { title: 'Fluency is not accuracy', text: 'AI transcripts sound convincing even when the meaning has changed, which makes errors hard to spot.' },
          { title: 'Human judgment is essential', text: 'In sensitive contexts AI cannot replace the understanding and accountability of professional interpreters.' }
        ]
      },
      {
        heading: 'Concept',
        body: [
          'An AI-powered extension for UN Web TV that sits beside the video. It is designed for **United Nations analysts**, who rely on accurate transcripts for analysis, reporting and decisions. Corrections are reserved for authenticated United Nations interpreters and certified language professionals.'
        ],
        list: [
          '**Colour-coded flags** mark uncertain words by type: misrepresentation, acronym and capitalization, or grammatical error.',
          '**Confidence scores** show how sure the AI was about each flagged line.',
          '**Language tools** clarify vocabulary, acronyms and pronunciation.',
          '**Professional oversight** turns the transcript into something to check, not something to trust blindly.'
        ]
      },
      {
        heading: 'How It Works',
        steps: [
          { title: 'Transcribe', text: 'The AI transcribes the press conference live, line by line.' },
          { title: 'Flag', text: 'Uncertain words are highlighted and grouped by error type, with a confidence score.' },
          { title: 'Review', text: 'The analyst works through each issue, comparing the AI transcript with a suggested correction.' },
          { title: 'Approve', text: 'Each fix is approved, edited or marked “Not an error” before the transcript is final.' }
        ]
      },
      {
        heading: 'Testing & Evolution',
        body: [
          'We tested the prototype with a real recording: a UN Web TV press conference by the Secretary-General at COP31. What we learned changed the design.'
        ],
        table: {
          head: ['What we learned', 'What changed'],
          rows: [
            ['Highlighting words was not enough. Analysts needed to hear the recording to judge it.', '**Replay it slowly:** every flagged line can be heard again, in context.'],
            ['One misheard word can repeat many times: “COP” was wrong in 6 places.', 'Flags are grouped by type, so a repeated error can be found and fixed together.'],
            ['Errors are not only about words. The AI also gets the speaker wrong.', '**Human sign-off:** an analyst approves each fix or marks it “Not an error” before the transcript is final.']
          ]
        }
      },
      {
        heading: 'Implications',
        body: [
          'The real risk is not a visible error. It is a confident AI transcript that is wrong without anyone noticing. Between the Lines keeps a human in charge: the AI suggests, the analyst decides.'
        ],
        list: [
          '**Limit:** it can only flag what the AI knows it is unsure about. Confident mistakes can still slip through.',
          '**Limit:** we tested it on one English-language press conference only.',
          '**Open question:** who is accountable when an approved transcript is still wrong?',
          '**Open question:** how does this scale to multilingual meetings and live interpretation?'
        ]
      },
      {
        heading: 'Takeaway',
        body: ['A confident transcript is still something to verify.'],
        steps: [
          { title: 'Pause', text: 'Notice what needs checking.' },
          { title: 'Replay', text: 'Listen again in context.' },
          { title: 'Verify', text: 'Check before you share.' }
        ]
      },
      {
        heading: 'My Role',
        body: [
          'Between the Lines was made by Zoe, Radhika, Sophia, Chris and Feiyu. I led the **Testing & Evolution** and **Implications & Critical Questions** parts of the project, and presented both at the final review with United Nations DPPA practitioners.'
        ]
      },
      {
        heading: 'Contributions',
        intro: 'This work contributes:',
        numbered: [
          'A pattern for showing AI transcription uncertainty at the level of the word, sorted by type of error.',
          'A review workflow where the AI suggests and a professional decides, with replay in context.',
          'Evidence from testing on a real United Nations press conference about how and where AI transcripts fail.'
        ],
        note: 'Video reference: UN Web TV, Press conference of the Secretary-General, COP31. Prototype built in Figma Make; product tour built with Claude Code.'
      },
      {
        heading: 'Reflection',
        body: [
          'This project connected directly to my research on AI uncertainty. Testing with real footage taught us that seeing a flag is not the same as being able to judge it: people needed to hear the moment again. Trustworthy AI tools should make human judgment part of the process, not an afterthought.'
        ]
      }
    ],
    coverImage: 'assets/digital/projects/project-12/review.jpg',
    images: [
      { src: 'assets/digital/projects/project-12/review.jpg', caption: '' },
      { src: 'assets/digital/projects/project-12/live-panel.jpg', after: 'How It Works', half: true, caption: 'Live transcript: uncertain words are flagged as the speech plays.' },
      { src: 'assets/digital/projects/project-12/correction.jpg', after: 'How It Works', half: true, caption: 'Review: the analyst compares the AI transcript with a suggested fix and approves it.' }
    ],
    links: [{ text: 'View Prototype', url: 'https://casual-spin-29248110.figma.site/' }]
  },

  /* ── TellAi ─────────────────────────────────────────────────────────────── */
  {
    id: 'tellai',
    title: 'TellAi',
    cardLine: 'A rotary phone that tells AI-generated stories',
    tagline: 'A Rotary-Phone Participation Machine That Introduces Kids to AI Through Play',
    tags: ['physical-computing', 'ai', 'arduino'],
    role: 'Voice & speech, team of 4',
    year: 'Spring 2026',
    focus: 'Physical computing, conversational AI, children’s play',
    tools: 'Arduino, Deepgram STT, Claude API, ElevenLabs TTS',
    question: 'Can an old, familiar toy make a child’s first conversation with AI feel playful and curious instead of scary?',
    overview: [
      'TellAI (pronounced Tell-I) is a talking toy built inside a vintage rotary phone. A child dials a character and an emotion, and the phone answers in that character’s voice, ready to talk and tell stories. It was made for Project 3, Participation Machine, in Core Participation, Spring 2026.'
    ],
    sections: [
      {
        heading: 'Concept',
        body: [
          'We wanted kids to get hands-on with a tangible, interactive toy instead of another screen. TellAI repurposes old technology, a rotary dial phone, and pairs it with new technology, AI, in a playful way.',
          'Kids are playful by nature, and a rotary phone has many dial positions. That made it perfect for switching between multiple characters and personalities.'
        ]
      },
      {
        heading: 'Research',
        title: 'Screen and AI concerns',
        body: [
          'We started from what parents already worry about: screen time, and how AI affects their children.'
        ],
        facts: [
          { num: '3h 28m', text: 'average daily screen time for 5 to 8 year olds' },
          { num: '54%', text: 'of parents feel their child is addicted to screens' },
          { num: '33%', text: 'of parents worry about data privacy when their child uses AI' },
          { num: '60%', text: 'of parents do not know how AI affects their kids online' }
        ],
        note: 'Sources: Backlinko, Timily, Lurie Children’s (2025), Barna Group, Secure Children’s Network, NBC News.'
      },
      {
        heading: 'Research Questions',
        list: [
          'How do parents feel seeing their children interact with AI?',
          'What do parents think about introducing AI in toys?',
          'At what age do parents think their children should use or learn about AI?'
        ]
      },
      {
        heading: 'A Participation Machine',
        body: [
          'The brief asked for a machine that invites participation. Our audience is children, so we designed around short attention spans, making the experience tangible and engaging through audio, physical movement and speech.',
          'The goal is to spark pure curiosity and excitement, and less fear, about AI and future technology. The context is a household, where TellAI lives as a children’s toy.'
        ]
      },
      {
        heading: 'Characters',
        body: [
          'The dial combines one of four characters with one of four emotions, so every call is with one of 16 named characters.'
        ],
        table: {
          head: ['', 'Girl', 'Duck', 'Boy', 'Mouse'],
          rows: [
            ['Neutral', 'Kelly', 'Merry', 'Harry', 'Mickey'],
            ['Happy', 'Lala', 'Sam', 'Jayden', 'Katelyn'],
            ['Chill', 'Ireen', 'Brad', 'Alex', 'Radhika'],
            ['Angry', 'Karen', 'Parth', 'Ben', 'Fany']
          ]
        }
      },
      {
        heading: 'Hardware',
        cards: [
          { title: 'Rotary dial phone', text: 'The body of the toy, and the dial for choosing a character.' },
          { title: 'Micro mouse switch', text: 'Reads the dial for the Arduino.' },
          { title: 'Wireless mic', text: 'Picks up what the child says.' },
          { title: 'Bluetooth speaker', text: 'Plays the character’s voice.' }
        ]
      },
      {
        heading: 'How It Works',
        steps: [
          { title: 'Dial', text: 'The Arduino reads the character and emotion.' },
          { title: 'Listen', text: 'Deepgram turns speech into text.' },
          { title: 'Think', text: 'Claude replies as that character.' },
          { title: 'Speak', text: 'ElevenLabs turns the reply into a voice.' },
          { title: 'Talk back', text: 'The character answers out loud.' }
        ]
      },
      {
        heading: 'Issues & Solutions',
        table: {
          head: ['Issue', 'Solution'],
          rows: [
            ['The pause after speaking was too long while waiting for speech-to-text and Claude.', 'Added filler words and a ringtone at the start of each call.'],
            ['People did not know what to say.', 'The AI talks first.'],
            ['The AI talked for too long, so children got bored.', 'An AI ruleset keeps replies to one or two sentences, asks follow-up questions and stays curious.']
          ]
        }
      },
      {
        heading: 'Playtest Findings',
        list: [
          'Children were drawn to the design of the phone and loved holding it in their hands.',
          'Children have little patience: they started rotating and pushing things without waiting to hear anything, and lost interest after about 10 seconds.',
          'They did not know how to dial the phone, so the direction could be clearer.',
          '7 of 9 parents and children we asked said no to playtesting. One parent was against AI anywhere, and two did not want their children using AI at a young age.'
        ]
      },
      {
        heading: 'My Role',
        body: [
          'TellAI was made by Felicia Hertada, Ireen Jeang, Radhika Malpani and Karen Xiao. I worked on:'
        ],
        list: [
          '**Speech-to-text** with Deepgram',
          '**The character voices** with ElevenLabs',
          '**PII regulations:** keeping children’s personal information out of the AI conversation',
          '**Final documentation**'
        ]
      },
      {
        heading: 'Contributions',
        intro: 'This work contributes:',
        numbered: [
          'A screen-free way for children to meet AI, inside a toy they can hold.',
          'A dial-based character system: 4 characters × 4 emotions, 16 personalities.',
          'A voice pipeline (speech to text, reply, text to speech) inside one physical object.',
          'Playtest evidence on how parents feel about AI in children’s toys.'
        ]
      },
      {
        heading: 'Next Steps',
        list: [
          'Reduce the Claude and text-to-speech delay further and remove the manual filler words.',
          'Keep children engaged longer by responding the moment any sound or speech is detected.',
          'Playtest with a larger group of 20 or more users.',
          'Let the dial change what it controls each round: animal or human characters, age, emotion.'
        ]
      }
    ],
    coverImage: 'assets/digital/projects/project-8/project-8.jpg',
    images: [
      { src: 'assets/digital/projects/project-8/tellai-hero.mp4', type: 'video', poster: 'assets/digital/projects/project-8/tellai-hero-poster.jpg', caption: '' },
      { src: 'assets/digital/projects/project-8/image-1.jpg', after: 'Concept', half: true, caption: '' },
      { src: 'assets/digital/projects/project-8/image-2.jpg', after: 'Concept', half: true, caption: '' },
      { src: 'assets/digital/projects/project-8/image-4.jpg', after: 'How It Works', caption: 'System diagram: input handling, Deepgram speech-to-text, Claude, ElevenLabs text-to-speech.' },
      { src: 'assets/digital/projects/project-8/tellai-playtest.jpg', after: 'Playtest Findings', caption: 'Playtesting with a child: the dial drew her in right away.' },
      { src: 'assets/digital/projects/project-8/tellai-documentation.mp4', type: 'video', controls: true, poster: 'assets/digital/projects/project-8/tellai-doc-poster.jpg', after: 'Next Steps', caption: 'Project overview' }
    ],
    links: []
  },

  /* ── 5 Star Friends ─────────────────────────────────────────────────────── */
  {
    id: 'five-star-friends',
    cardLine: 'A social app that rates favors',
    title: '5 Star Friends',
    tagline: 'A Speculative Social App for Rating Everyday Favors',
    tags: ['web', 'code', 'ui-ux'],
    role: 'Designer & front-end developer, group project',
    year: '2026',
    focus: 'Speculative design, social systems, UI/UX',
    tools: 'HTML, CSS, JavaScript',
    question: 'What happens to friendship when every favor is counted, rated and ranked?',
    overview: [
      '5 Star Friends is a social app where favors between friends, from holding a door to helping someone move, are logged, rated out of five stars, and shown on a public feed and leaderboard.'
    ],
    sections: [
      {
        heading: 'Concept',
        statement: "We already rate drivers and restaurants. What about friends?",
        body: [
          'We already rate drivers, restaurants and delivery people. 5 Star Friends pushes that habit into the one place it does not belong: friendship. The app looks friendly and cheerful on purpose, so the strangeness of scoring your friends sneaks up on you.'
        ]
      },
      {
        heading: 'What It Explores',
        statement: "When kindness has a score, care turns into competition.",
        body: [
          'The project is a mirror for transactional thinking. When kindness has a score, do people start doing favors for the stars? Does a small favor feel smaller once it only earns one star? The leaderboard turns care into competition.'
        ]
      },
      {
        heading: 'The Rating System',
        statement: "Every favor, from a held door to a moving day, gets a score.",
        body: [
          'We wrote a rating guide so every favor could be scored the same way:'
        ],
        list: [
          '**5 stars** High-value favors, like helping a friend move, covering a shift or teaching a skill',
          '**4 stars** Thoughtful gestures, like a surprise gift or being the designated driver',
          '**3 stars** Medium favors, like a holiday gift or lending something valuable',
          '**2 stars** Small gestures, like buying a coffee or lending a charger',
          '**1 star** Minor favors, like holding a door or giving a compliment'
        ]
      },
      {
        heading: 'How It Works',
        statement: "Log, rate, post, rank.",
        steps: [
          { title: 'Log', text: 'Record a favor you gave or received.' },
          { title: 'Rate', text: 'Score it from one to five stars with the guide.' },
          { title: 'Post', text: 'It appears on the public feed.' },
          { title: 'Rank', text: 'Stars add up on the leaderboard.' }
        ]
      },
      {
        heading: 'Contributions',
        statement: "A working app that is also a question.",
        intro: 'This work contributes:',
        numbered: [
          "A working social app that makes transactional thinking about friendship visible.",
          "A five-tier rating guide that puts a number on everyday kindness.",
          "A feed and leaderboard that turn care into competition, posed as a question rather than a feature."
        ]
      },
      {
        heading: 'Reflection',
        statement: "Friendly on the surface, uneasy underneath.",
        body: [
          'A working web app with a feed (filtered by given and received), a leaderboard and a connections page. It works as a product and as a question at the same time.'
        ]
      }
    ],
    coverImage: 'assets/digital/projects/project-9/mock-hero.jpg',
    images: [
      { src: 'assets/digital/projects/project-9/mock-hero.jpg', caption: '' },
      { src: 'assets/digital/projects/project-9/mock-login.jpg', after: 'The Rating System', half: true, caption: 'Sign-in screen.' },
      { src: 'assets/digital/projects/project-9/mock-welcome.jpg', after: 'The Rating System', half: true, caption: 'Welcome screen and guide.' },
      { src: 'assets/digital/projects/project-9/mock-leaderboard.jpg', after: 'How It Works', caption: 'Leaderboard.' }
    ],
    links: [{ text: 'View Project', url: 'https://radhikamalpani.com/FavorApp/' }]
  },

  /* ── Pulse Proximity ────────────────────────────────────────────────────── */
  {
    id: 'pulse-proximity',
    cardLine: 'A reef that bleaches as you get close',
    title: 'Pulse Proximity',
    tagline: 'A Proximity-Driven Installation on Coral Reef Collapse',
    tags: ['installation', 'arduino', 'web'],
    role: 'Designer & engineer',
    year: '2025',
    focus: 'Ecology, data, physical computing',
    tools: 'Arduino, ultrasonic sensor, Three.js, servo motors, 3D printing',
    question: 'Can a viewer’s own distance make the far-away damage of coral bleaching feel close and personal?',
    overview: [
      'Pulse Proximity is an installation about coral reef collapse. A sensor measures how close you stand. As you come nearer, a digital reef shifts from healthy color to bleached white, and printed coral on servos reacts in the room.'
    ],
    sections: [
      {
        heading: 'Concept',
        statement: "The closer you get, the more damage you see.",
        body: [
          'Coral bleaching happens far away from most of us, so it is easy to ignore. Pulse Proximity flips that distance. The closer you get, the more damage you see. Your presence is what hurts the reef.',
          'It also draws a parallel between a reef losing its color and people losing connection: an ecosystem fades quietly, long before anyone notices.'
        ]
      },
      {
        heading: 'Research and Data',
        statement: "Reefs are bleaching faster than they can recover.",
        body: [
          'The project started with research into why reefs are declining. Ocean warming makes corals push out the algae that give them color and food. That is bleaching, and repeated bleaching kills reefs.'
        ],
        facts: [
          { num: '84%', text: 'of the world’s reef area hit by heat stress in the 4th global bleaching event, the largest on record (2023 to 2025)' },
          { num: '50%', text: 'of living coral cover lost worldwide since the 1950s' },
          { num: '44%', text: 'of reef-building coral species at risk of extinction (IUCN Red List, 2024)' },
          { num: '1B', text: 'people who rely on coral reefs for food, income and coastal protection' }
        ],
        note: 'Sources: NOAA Coral Reef Watch; Eddy et al., One Earth (2021); IUCN Red List (2024).'
      },
      {
        heading: 'Distance as Data',
        statement: "Personal space becomes a measure of harm.",
        body: [
          'The distance zones come from proxemics, the study of personal space. The closer a visitor stands, the more the reef bleaches.'
        ],
        scale: {
          zones: [
            { range: '120 cm +', title: 'Social distance', text: 'The reef looks healthy and full of color.', tone: 0 },
            { range: '45 to 120 cm', title: 'Personal distance', text: 'The coral starts to stress and fade.', tone: 1 },
            { range: 'Under 45 cm', title: 'Intimate distance', text: 'The reef is fully bleached.', tone: 2 }
          ],
          axis: ['Far from the screen', 'Close to the screen']
        }
      },
      {
        heading: 'Making Process',
        statement: "A printed reef in the room and a digital reef on the screen.",
        body: [
          'I designed and 3D printed branching coral forms and mounted them on servo motors, so the physical coral moves as the screen reef changes. An ultrasonic sensor reads distance, and the Arduino sends it to a Three.js reef running in the browser, with an underwater soundscape.'
        ]
      },
      {
        heading: 'How It Works',
        statement: "Sense, send, shift, move.",
        steps: [
          { title: 'Sense', text: 'The ultrasonic sensor measures your distance.' },
          { title: 'Send', text: 'The Arduino streams it to the browser.' },
          { title: 'Shift', text: 'The Three.js reef fades from color to white.' },
          { title: 'Move', text: 'Servos move the printed coral in the room.' }
        ]
      },
      {
        heading: 'Contributions',
        statement: "Climate data you feel with your body.",
        intro: 'This work contributes:',
        numbered: [
          "A proximity-based installation where the viewer’s distance controls a reef’s health.",
          "A translation of coral decline data into something people feel with their bodies.",
          "A combined physical and digital reef: 3D-printed coral on servos with a live Three.js reef."
        ]
      },
      {
        heading: 'Reflection',
        statement: "Stepping back lets the reef recover.",
        body: [
          'Viewers become part of the system they are watching. Stepping back lets the reef recover, which turns a global statistic into a choice you make with your own body.'
        ]
      }
    ],
    coverImage: 'assets/digital/projects/project-1-thumb.jpg',
    images: [
      { src: 'assets/digital/projects/project-1/hero.jpg', caption: '' },
      { src: 'assets/digital/projects/project-1/image-5.jpg', after: 'Concept', caption: 'The digital reef in Three.js' },
      { src: 'assets/digital/projects/project-1/image-3.jpg', after: 'Distance as Data', caption: '' },
      { src: 'assets/digital/projects/project-1/image-2.jpg', after: 'Making Process', half: true, caption: '3D-printed coral' },
      { src: 'assets/digital/projects/project-1/image-1.jpg', after: 'Making Process', half: true, caption: 'Wiring the Arduino and servos' },
      { src: 'assets/digital/projects/project-1/image-4.jpg', after: 'How It Works', half: true, caption: '' },
      { src: 'assets/digital/projects/project-1/image-6.jpg', after: 'How It Works', half: true, caption: 'Sensor, servos and coral' }
    ],
    links: [{ text: 'View Project', url: 'https://radhika1801.github.io/coral/' }]
  },

  /* ── Portal To Rajasthan ────────────────────────────────────────────────── */
  {
    id: 'portal-to-rajasthan',
    cardLine: 'A doorway that shifts as you enter',
    title: 'Portal To Rajasthan',
    tagline: 'A Threshold Installation on Cultural Identity',
    tags: ['installation', 'arduino'],
    role: 'Designer & engineer',
    year: '2025',
    focus: 'Cultural identity, thresholds, projection mapping',
    tools: 'Unity, Arduino, pressure mat, laser cutting, projection',
    question: 'How can crossing a doorway become a moment to think about cultural identity and belonging?',
    overview: [
      'Portal To Rajasthan is a projected doorway inspired by Rajasthani architecture. Stepping onto a pressure mat in front of it transforms the traditional motifs into abstract digital patterns, with sound.'
    ],
    sections: [
      {
        heading: 'Concept',
        statement: "In Rajasthan, a doorway is never just an entrance.",
        body: [
          'In Rajasthan, doorways are not just entrances. They are carved, painted and full of meaning, marking the line between outside and inside, public and private. I grew up moving between countries, so thresholds feel personal to me: every move is a doorway between two versions of home.',
          'The portal turns that crossing into an experience. As you step in, the familiar door dissolves into something new, the way culture changes when it travels with you.'
        ]
      },
      {
        heading: 'Research',
        statement: "Arches, brass studs, jali patterns and painted color.",
        body: [
          'I studied Rajasthani doors and windows, their arches, brass studs, jali patterns and bright painted colors, and used them as the visual language of the door.'
        ]
      },
      {
        heading: 'Making Process',
        statement: "A projected door, a pressure mat and a single step.",
        body: [
          'I built the door graphics and transitions in Unity and projected them into the space, with laser-cut parts for the physical setup. A pressure mat connected to an Arduino detects when someone steps through, and triggers the transformation and sound in Unity.'
        ]
      },
      {
        heading: 'How It Works',
        statement: "Step, detect, transform, project.",
        steps: [
          { title: 'Step', text: 'You step onto the pressure mat at the door.' },
          { title: 'Detect', text: 'The Arduino senses the pressure.' },
          { title: 'Transform', text: 'Unity shifts the motifs into digital patterns.' },
          { title: 'Project', text: 'The door changes on the wall, with sound.' }
        ]
      },
      {
        heading: 'Contributions',
        statement: "Cultural identity, told through a threshold.",
        intro: 'This work contributes:',
        numbered: [
          "A projected doorway that uses Rajasthani architectural motifs as its visual language.",
          "A threshold interaction where one step triggers a change in image and sound.",
          "A way to talk about cultural identity and change through a simple physical act."
        ]
      },
      {
        heading: 'Reflection',
        statement: "Crossing a threshold becomes a small ritual.",
        body: [
          'A single, simple action, crossing a threshold, becomes a small ritual: a pause between where you come from and where you are going.'
        ]
      }
    ],
    coverImage: 'assets/digital/projects/project-2-thumb.jpg',
    images: [
      { src: 'assets/digital/projects/project-2/hero.jpg', caption: '' },
      { src: 'assets/digital/projects/project-2/projection-web.mp4', type: 'video', after: 'Concept', poster: 'assets/digital/projects/project-2/hero.jpg', caption: 'The door projection' },
      { src: 'assets/digital/projects/project-2/image-5.jpg', after: 'Research', half: true, caption: '' },
      { src: 'assets/digital/projects/project-2/image-6.jpg', after: 'Research', half: true, caption: '' },
      { src: 'assets/digital/projects/project-2/image-1.jpg', after: 'Making Process', half: true, caption: 'Setup: projector, laptop and mat' },
      { src: 'assets/digital/projects/project-2/image-2.jpg', after: 'Making Process', half: true, caption: 'The pressure mat and Arduino' },
      { src: 'assets/digital/projects/project-2/image-3.jpg', after: 'How It Works', half: true, caption: '' },
      { src: 'assets/digital/projects/project-2/image-4.jpg', after: 'How It Works', half: true, caption: '' }
    ],
    links: [{ text: 'View Documentation', url: 'https://www.notion.so/courtneysnavely/Radhika-1eb8a42496588073ab3fe11c1ccd9be0' }]
  },

  /* ── Coffee Omakase ─────────────────────────────────────────────────────── */
  {
    id: 'coffee-omakase',
    cardLine: 'A coffee tasting flight told as a story',
    title: 'Coffee Omakase',
    tagline: 'A Guided Tasting Flight Designed as a Story',
    tags: ['web', 'code'],
    role: 'Designer & developer',
    year: '2025',
    focus: 'Experience design, storytelling, web',
    tools: 'HTML, CSS, JavaScript',
    question: 'Can a tasting be designed like a story, where the order you taste things in changes what you notice?',
    overview: [
      'Coffee Omakase is an interactive tasting flight of five single-origin coffees. It borrows the Japanese idea of omakase, “I’ll leave it up to you”, where the chef chooses and orders the meal for you.'
    ],
    sections: [
      {
        heading: 'Concept',
        statement: "Omakase means “I’ll leave it up to you.”",
        body: [
          'Most coffee menus ask you to choose. Omakase asks you to trust. The site acts as the host: it picks five coffees and puts them in an order, so the flight builds like a story from light and bright to deep and earthy.'
        ]
      },
      {
        heading: 'Research',
        statement: "Origin shapes flavor.",
        body: [
          'I researched how origin shapes flavor and grouped the coffees by region:'
        ],
        list: [
          '**Africa:** bright acidity and fruit',
          '**Central and South America:** balanced sweetness, chocolate and nut',
          '**Indonesia:** earthy, full body, low acidity'
        ]
      },
      {
        heading: 'The Flight',
        statement: "Five coffees, from light and bright to deep and earthy.",
        steps: [
          { title: 'Ethiopia', text: 'Yirgacheffe. Bergamot, jasmine, black tea.' },
          { title: 'Kenya', text: 'Kirinyaga. Blackcurrant, grapefruit, brown sugar.' },
          { title: 'Guatemala', text: 'Huehuetenango. Milk chocolate, honey, almond.' },
          { title: 'Colombia', text: 'Nariño. Caramel, panela, tangerine.' },
          { title: 'Sumatra', text: 'Lake Toba. Cedar, dark chocolate, earth.' }
        ]
      },
      {
        heading: 'Making Process',
        statement: "A calm, paper-like guide that keeps the focus on the cup.",
        body: [
          'Each coffee has its own page with its origin and tasting notes, plus simple guidance: smell before you sip, notice where flavors land on your tongue, and compare body across the flight. The design stays calm and paper-like, so the coffee is the focus.'
        ]
      },
      {
        heading: 'Contributions',
        statement: "Tasting, designed as a sequence.",
        intro: 'This work contributes:',
        numbered: [
          "A tasting experience designed as a sequence, borrowing the omakase format.",
          "Region-based tasting notes that show how origin shapes flavor.",
          "A calm, guided web flow that keeps attention on the coffee."
        ]
      },
      {
        heading: 'Reflection',
        statement: "Designing the order became the main design decision.",
        body: [
          'A guided web experience that teaches tasting through sequence rather than a list. Designing the order became the main design decision.'
        ]
      }
    ],
    coverImage: 'assets/digital/projects/project-7-thumb.jpg',
    images: [
      { src: 'assets/digital/projects/project-7/hero.jpg', caption: '' }
    ],
    links: [{ text: 'View Project', url: 'https://radhika1801.github.io/coffee-omakase/' }]
  }

];

/* ─── PHOTOGRAPHY ────────────────────────────────────────────────────────────
   Collections: fairbanks (14), hongkong (18), jaipur (16)
   To add more photos: increase the count and add the image file to assets/.
   ─────────────────────────────────────────────────────────────────────────── */

// Build photo list from collections
const PHOTO_COLLECTIONS = {
  fairbanks: {
    label: 'Fairbanks, Alaska', path: 'assets/photography/fairbanks/',
    files: [
      'fairbanks.JPG',
      'fb1.jpg','fb2.jpg','fb3.jpg','fb4.jpg','fb5.jpg','fb6.jpg','fb7.jpg',
      'fb8.jpg','fb9.jpg','fb10.jpg','fb11.jpg','fb12.jpg','fb13.jpg','fb14.jpg'
    ]
  },
  hongkong:  { label: 'Hong Kong, SAR', count: 18, prefix: 'hk', path: 'assets/photography/hongkong/' },
  jaipur: {
    label: 'Jaipur, India', path: 'assets/photography/jaipur/',
    files: [
      'j7.jpg',
      'j1.jpg','j2.jpg','j3.jpg','j4.jpg','j5.jpg','j6.jpg',
      'j8.jpg','j9.jpg','j10.jpg','j11.jpg','j12.jpg','j13.jpg','j14.jpg','j15.jpg','j16.jpg'
    ]
  },

  bryceandzion: {
    label: 'Bryce & Zion National Park, Utah',
    path: 'assets/photography/bryceandzion/',
    files: [
      '_DSC3298.jpeg',
      '_DSC3069.jpeg','_DSC3096.jpeg','_DSC3152.jpeg','_DSC3161.jpeg','_DSC3214.jpeg',
      '_DSC3223.jpeg','_DSC3232.jpeg','_DSC3351.jpeg','_DSC3369.jpeg'
    ]
  },

  lowerantelopecanyon: {
    label: 'Lower Antelope Canyon, Arizona',
    path: 'assets/photography/lowerantelopecanyon/',
    files: [
      '000053720029.jpg','_DSC3434.jpeg','_DSC3449.jpeg',
      '_DSC3468.jpeg','_DSC3530.jpeg','_DSC3535.jpeg'
    ]
  },

  valleyoffire: {
    label: 'Valley of Fire State Park, Utah',
    path: 'assets/photography/valleyoffire/',
    files: [
      '000053740034.jpg','000053740036.jpg','_DSC2823.jpeg','_DSC2836.jpeg','_DSC2861.jpeg',
      '_DSC2869.jpeg','_DSC2892.jpeg','_DSC2930.jpeg','_DSC3007.jpeg','_DSC3194.jpeg'
    ]
  }
};

// Build flat PHOTOS array from collections
const PHOTOS = (function () {
  var list = [];
  Object.keys(PHOTO_COLLECTIONS).forEach(function (key) {
    var col = PHOTO_COLLECTIONS[key];
    if (col.files) {
      col.files.forEach(function (f, i) {
        list.push({ id: key + '-' + i, collection: key, label: col.label,
                    src: col.path + f, thumb: col.path + f });
      });
    } else {
      for (var i = 1; i <= col.count; i++) {
        list.push({ id: key + '-' + i, collection: key, label: col.label,
                    src: col.path + col.prefix + i + '.jpg',
                    thumb: col.path + col.prefix + i + '.jpg' });
      }
    }
  });
  // Shuffle for a mixed display
  for (var i = list.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = list[i]; list[i] = list[j]; list[j] = tmp;
  }
  return list;
})();
