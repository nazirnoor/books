import { useState, useMemo, useEffect, useRef } from "react";

const BOOKS = [
  // ─── PSYCHOLOGY & MIND ───────────────────────────────────────────────
  {
    id: 1, title: "Thinking, Fast and Slow", author: "Daniel Kahneman", year: 2011,
    category: "Psychology",
    soul: "Your brain has two operating systems. One is fast, automatic, and wrong more than you think. The other is slow, deliberate, and lazy.",
    forWho: "Anyone who makes decisions, which is everyone.",
    lessons: [
      "System 1 (fast thinking) runs your life by default. It pattern-matches, fills gaps with fiction, and feels completely certain. System 2 (slow thinking) is the part that actually reasons, but it's exhausting to use, so you avoid it.",
      "Anchoring is brutal. The first number you hear warps every estimate after it. When a car salesman opens at $45,000, you've already been moved. The only defense is knowing it's happening.",
      "Loss aversion hits roughly twice as hard as equivalent gain. Losing $100 hurts about as much as winning $200 feels good. This means most people are risk-averse in a way that costs them, especially with investing and career bets.",
      "The planning fallacy is universal. You will underestimate how long everything takes. The fix: ask someone who's done it before, or look at how long similar projects actually took.",
      "Confidence is not accuracy. The most confident person in the room is often the one who's thought about it the least. Experts with decades in unstable environments (stock picking, political forecasting) are barely better than random.",
      "Two selves: the experiencing self lives moment to moment. The remembering self edits the story. A vacation with one bad last day can ruin the whole memory. Design endings deliberately.",
      "Regression to the mean explains more than talent. A pilot who gets praised after a great flight will probably fly worse next time regardless. A pilot who gets yelled at after a bad flight will probably fly better. The yelling didn't cause the improvement.",
    ],
    caveat: "Dense. Kahneman himself later walked back some of the priming research. The core framework still holds.",
    rating: 5,
  },
  {
    id: 2, title: "Man's Search for Meaning", author: "Viktor Frankl", year: 1946,
    category: "Psychology",
    soul: "Everything can be taken from you except your attitude toward what happens to you.",
    forWho: "Anyone going through something hard. Also: anyone who isn't, but will be.",
    lessons: [
      "Frankl survived Auschwitz. His whole family died. He noticed that people who held onto a sense of meaning, even in the camps, survived longer. Meaning is not a luxury. It's structural.",
      "You can't always control your circumstances. You can control the space between what happens and how you respond. That space is your freedom, and no one can take it.",
      "Logotherapy: people need a 'why' more than they need a 'how.' If you have a reason to live, you can tolerate almost any condition. When the why disappears, even comfort doesn't help.",
      "Don't aim at success. Aim at something that matters and let success follow as a byproduct. Chasing it directly usually kills it.",
      "Suffering is inevitable. But suffering without meaning is unbearable. Find what your suffering is teaching you or what it's making you fit to do.",
    ],
    caveat: "Short book. Read the whole thing, not just a summary.",
    rating: 5,
  },
  {
    id: 3, title: "The Body Keeps the Score", author: "Bessel van der Kolk", year: 2014,
    category: "Psychology",
    soul: "Trauma lives in the body, not just the mind, and talk therapy alone often can't reach it.",
    forWho: "Anyone who's been through something. Also therapists, parents, and people who wonder why they react the way they do.",
    lessons: [
      "Trauma rewires the brain's alarm system. The amygdala, your threat detector, gets hypersensitive. This is why trauma survivors overreact to things that seem small. The body is still running a threat response from years ago.",
      "Language doesn't always reach trauma. When someone is triggered, Broca's area (speech and narrative) goes offline. This is why 'just talk about it' fails. The body needs to process it too.",
      "EMDR, yoga, theater, and somatic therapies work partly because they bypass words and work directly with the nervous system. The breath and the body are entry points.",
      "Dissociation is a protective mechanism, not weakness. The mind disconnects from unbearable experience to survive. Understanding this removes shame.",
      "Attachment patterns in childhood wire the template for adult relationships. Not destiny, but a strong default.",
    ],
    caveat: "Occasionally sensational. But the core neuroscience is solid and the clinical insights are real.",
    rating: 4,
  },
  {
    id: 4, title: "Influence", author: "Robert Cialdini", year: 1984,
    category: "Psychology",
    soul: "There are 6 predictable shortcuts human beings use to decide, and anyone who knows them can pull your strings.",
    forWho: "Anyone who sells, negotiates, leads, parents, or just wants to stop being manipulated.",
    lessons: [
      "Reciprocity: if someone gives you something, you feel obligated. Marketers exploit this constantly with free samples. The defense is to recognize gifts designed to obligate you.",
      "Commitment and consistency: once you say yes to something small, you'll say yes to the bigger ask. Foot-in-the-door works because people need to feel consistent with their prior choices.",
      "Social proof: when you don't know what to do, you copy others. This is why fake reviews work, why canned laughter exists, and why crowded restaurants seem better.",
      "Authority: a title, a uniform, a credential moves people. The words 'studies show' are powerful even when no study is cited.",
      "Liking: you buy from people you like. Salespeople make themselves likable deliberately. Know this and keep your evaluation separate from your feelings about the salesperson.",
      "Scarcity: 'limited time only' creates desire from nothing. The value of something rises when it might disappear. This is mostly a trick.",
    ],
    caveat: "Updated in 2021 with a 7th principle (Unity). The original 6 are the ones everyone knows.",
    rating: 5,
  },
  {
    id: 5, title: "Flow", author: "Mihaly Csikszentmihalyi", year: 1990,
    category: "Psychology",
    soul: "The best moments in life aren't passive or relaxing. They're when you're stretched to your limit doing something that matters.",
    forWho: "Anyone who wants to understand happiness beyond hedonic pleasure.",
    lessons: [
      "Flow is the state of complete absorption in a challenging activity. Time distorts. Self-consciousness drops. You're just in it. Athletes call it being in the zone.",
      "Flow requires a specific balance: the task has to be hard enough to engage you fully but not so hard it induces anxiety. Too easy = boredom. Too hard = panic.",
      "Autotelic experience: doing something for its own sake, not for external rewards. The activity becomes the reward. This is what intrinsic motivation actually feels like.",
      "You can design your life to increase flow. Seek work that challenges you at the right level. If your job is too easy, add complexity. If it's too hard, build skills.",
      "Leisure and happiness don't track the way we expect. Passive consumption (TV, scrolling) rarely produces flow. Active engagement almost always beats it.",
    ],
    caveat: "Academic in spots. Skim the dry parts and dig into the cases.",
    rating: 4,
  },
  {
    id: 6, title: "Emotional Intelligence", author: "Daniel Goleman", year: 1995,
    category: "Psychology",
    soul: "IQ gets you in the room. EQ determines what happens once you're there.",
    forWho: "Anyone who works with or relates to other humans.",
    lessons: [
      "EQ has 5 components: self-awareness, self-regulation, motivation, empathy, and social skills. You can develop all of them deliberately, unlike IQ, which is largely fixed.",
      "The amygdala hijack: when emotionally flooded, the rational brain goes offline. You say things you regret. The fix is to notice the physical signal first (heart rate, jaw tension) and pause before responding.",
      "Self-awareness is the foundation. You can't regulate what you can't name. People with high self-awareness make better decisions, have better relationships, and perform better at work.",
      "Empathy is a skill, not just a trait. Listening without fixing. Reflecting back what you heard. Resisting the urge to immediately solve or judge.",
      "Emotional contagion: emotions spread like viruses in groups. Leaders set the emotional weather of a room. Walk in anxious and the team catches it.",
    ],
    caveat: "The research on EQ predicting success has been criticized for overstating. Still practically useful.",
    rating: 4,
  },
  {
    id: 7, title: "Atomic Habits", author: "James Clear", year: 2018,
    category: "Psychology",
    soul: "You don't rise to the level of your goals. You fall to the level of your systems.",
    forWho: "Anyone who's tried to change a behavior and failed.",
    lessons: [
      "1% better every day compounds to 37x better in a year. 1% worse every day leaves you at nearly zero. Small changes feel meaningless until they suddenly aren't.",
      "The habit loop: cue, craving, response, reward. To build a habit, make the cue obvious, the craving attractive, the response easy, and the reward satisfying. To break one, invert all four.",
      "Identity is the real lever. 'I'm trying to quit smoking' loses to 'I'm not a smoker.' Behavior follows who you believe you are.",
      "Environment design beats willpower. If the fruit is on the counter and the chips are in a cabinet, you eat more fruit. Don't rely on motivation. Change the environment.",
      "Two-minute rule: if a habit takes less than 2 minutes, do it now. Also: scale any new habit down to a 2-minute version to start. You're not running 5 miles on day 1. You're putting on your running shoes.",
      "Habit stacking: attach a new habit to an existing one. 'After I pour my morning coffee, I will meditate for 5 minutes.' The existing habit becomes the cue.",
    ],
    caveat: "Some of it is common sense repackaged. But the packaging is genuinely useful.",
    rating: 5,
  },
  {
    id: 8, title: "The Power of Now", author: "Eckhart Tolle", year: 1997,
    category: "Psychology",
    soul: "Most human suffering is generated by a mind that lives in the past or future. The present is the only place life actually happens.",
    forWho: "People stuck in anxiety about the future or regret about the past.",
    lessons: [
      "The 'pain body': accumulated emotional pain from the past that reactivates in the present. When you overreact, you're often not reacting to now but to an old wound.",
      "You are not your thoughts. You are the awareness behind them. The moment you observe a thought, you've created a gap between yourself and it. That gap is where freedom lives.",
      "Resistance causes suffering more than circumstances do. What you fight, you amplify. Accepting a situation doesn't mean approving of it. It means you stop adding your resistance to the weight of it.",
      "Presence is a physical skill. Bring attention to body sensations, breath, sounds. This interrupts the thinking mind and drops you into now.",
    ],
    caveat: "Can feel abstract. Tolle's style is either resonant or annoying depending on the reader. Skip the metaphysical sections if they lose you.",
    rating: 4,
  },
  {
    id: 9, title: "Mindsight", author: "Daniel Siegel", year: 2010,
    category: "Psychology",
    soul: "You can literally reshape your brain by learning to observe your own mind.",
    forWho: "People interested in therapy, parenting, or self-understanding who want the neuroscience behind it.",
    lessons: [
      "Integration is the key concept: linking differentiated parts of the brain, the body, and relationships. Rigid or chaotic behavior is a sign of poor integration. Health is flexible and connected.",
      "The window of tolerance: a zone where you're neither flooded (too much emotion) nor shut down (too little). Therapy and good parenting expand this window.",
      "Reflection reshapes neural pathways. Writing about experiences, therapy, and meditation all work partly because observing your own mental states activates the prefrontal cortex, which can then regulate the limbic system.",
      "Attachment patterns from childhood are not destiny. Earned security is real. People with difficult childhoods can develop secure attachment through coherent self-reflection.",
    ],
    caveat: "Siegel coined many of his own terms, which can feel proprietary. The concepts are real though.",
    rating: 4,
  },
  {
    id: 10, title: "Learned Optimism", author: "Martin Seligman", year: 1990,
    category: "Psychology",
    soul: "Pessimism is a learned habit of explaining bad events as permanent, pervasive, and personal. You can unlearn it.",
    forWho: "People who notice they catastrophize, give up easily, or feel helpless.",
    lessons: [
      "Explanatory style: how you explain bad events to yourself determines your resilience. Pessimists say 'This always happens, it affects everything, and it's my fault.' Optimists say 'This time, in this situation, for this reason.'",
      "Learned helplessness is what happens when you repeatedly experience situations where nothing you do matters. The brain stops trying. This explains depression more cleanly than almost anything else.",
      "The ABCDE method: Adversity, Belief, Consequence, Disputation, Energization. When something bad happens, dispute your automatic interpretation the way a lawyer disputes a weak argument.",
      "Optimism and pessimism are both useful. Optimists perform better and live longer. Pessimists are more accurate. Use optimism for action and pessimism for risk assessment.",
    ],
    caveat: "Positive psychology has been critiqued for toxic positivity. Seligman is more nuanced than his popularizers.",
    rating: 4,
  },

  // ─── PHILOSOPHY & STOICISM ───────────────────────────────────────────
  {
    id: 11, title: "Meditations", author: "Marcus Aurelius", year: 180,
    category: "Philosophy",
    soul: "A Roman emperor's private journal about how to be good despite power, responsibility, and the constant temptation to coast.",
    forWho: "Anyone in a position of power or responsibility. Also anyone alive.",
    lessons: [
      "You will wake up and people will be difficult, ungrateful, and dishonest. Know this ahead of time. Prepare for it. It won't surprise you and you won't respond reactively.",
      "Control what you can (your judgments, your effort, your response). Release what you can't (other people, outcomes, reputation). Almost all anxiety is about the second category.",
      "The obstacle is the path. Every impediment to action is a chance to demonstrate a virtue. Frustration is an opportunity to practice patience. Injustice is an opportunity to practice fairness.",
      "You could die today. This isn't morbid; it's clarifying. Most of what you're worried about won't matter. Do what matters now.",
      "Don't wait to be good. Don't delay being the person you want to be until conditions are better. The conditions will never be perfect. Be it now.",
    ],
    caveat: "Never meant to be published. Written for himself. Read it that way.",
    rating: 5,
  },
  {
    id: 12, title: "Letters from a Stoic", author: "Seneca", year: 65,
    category: "Philosophy",
    soul: "Letters from a man who knew he could be executed at any moment, writing about how to live well anyway.",
    forWho: "Anyone who procrastinates on living.",
    lessons: [
      "'Omnia aliena sunt, tempus tantum nostrum est.' Everything is alien to us; only time is ours. Guard your time more jealously than your money. Money can be replaced. Time can't.",
      "Voluntary discomfort: occasionally sleep on the floor, skip meals, wear cheap clothes. You'll discover two things: it's bearable, and most of your comfort-seeking is fear, not need.",
      "Choose your friends carefully. You become what you spend time around. Seneca says associate with those who will improve you and let in those you can improve.",
      "Philosophy is not for classrooms. It's for when you're afraid, when you're angry, when you've lost something. It's a practice for difficulty.",
    ],
    caveat: "Seneca was rich, influential, and occasionally hypocritical about his own teachings. He knew this. He wrote about it.",
    rating: 5,
  },
  {
    id: 13, title: "Discourses", author: "Epictetus", year: 108,
    category: "Philosophy",
    soul: "A former slave who became the most respected philosopher of his age. His starting point: you own nothing except your will.",
    forWho: "Anyone dealing with circumstances they didn't choose.",
    lessons: [
      "The dichotomy of control is the sharpest tool in Stoicism. Some things are 'up to us' (opinions, desires, aversions, goals). Everything else is 'not up to us.' Put your energy only in the first category.",
      "Don't say 'I've lost it.' Say 'I've returned it.' Your child, your spouse, your property were always on loan. The universe gives and takes. The attachment was always the problem.",
      "If someone angers you, what angers you is your judgment about them, not what they did. They held up a sword. You chose to pick it up.",
      "Act according to your role. You're a parent, a friend, a citizen. Each role has duties. Perform them well. External rewards are irrelevant.",
    ],
    caveat: "Harsh. Epictetus doesn't make concessions. That's the point.",
    rating: 5,
  },
  {
    id: 14, title: "The Obstacle Is the Way", author: "Ryan Holiday", year: 2014,
    category: "Philosophy",
    soul: "The Stoic framework applied to real people in real crises: perception, action, will.",
    forWho: "People who want Stoicism but find the ancient texts difficult.",
    lessons: [
      "Perception: see obstacles objectively. Not as disasters but as situations. Strip the emotion, see the facts, find the opportunity.",
      "Action: be deliberate, persistent, and creative. When one door closes, you work on another. Failure is data, not identity.",
      "Will: accept what you cannot change. Build an inner fortress that circumstances can't breach. Reserve clause: plan to succeed but accept setbacks with equanimity.",
      "Case studies from Rockefeller, Lincoln, Amelia Earhart, Ulysses Grant. These people didn't succeed despite obstacles. They were built by them.",
    ],
    caveat: "Holiday's style is punchy to a fault. Some of the history is simplified.",
    rating: 4,
  },
  {
    id: 15, title: "Beyond Good and Evil", author: "Friedrich Nietzsche", year: 1886,
    category: "Philosophy",
    soul: "Every moral system is a power grab by someone. Think for yourself or be ruled by someone else's values.",
    forWho: "People ready to question where their values actually came from.",
    lessons: [
      "Slave morality vs master morality: slave morality calls weakness 'humility' and resentment 'justice.' Master morality is about self-creation. Neither is comfortable.",
      "The will to power isn't about domination. It's about self-overcoming. The greatest humans are those who impose form on chaos, starting with themselves.",
      "Perspectivism: there is no view from nowhere. Every truth claim is from a position, with a history and a motivation. Acknowledging this isn't nihilism; it's intellectual honesty.",
      "Philosophers haven't sought truth. They've sought confirmation of what they already believed. Most philosophy is autobiography.",
    ],
    caveat: "Dense, aphoristic, often offensive. Don't read Nietzsche if you want conclusions. Read him to be destabilized.",
    rating: 4,
  },
  {
    id: 16, title: "The Republic", author: "Plato", year: 380,
    category: "Philosophy",
    soul: "What is justice? And what does a truly good person look like from the inside?",
    forWho: "Anyone interested in politics, ethics, or what it means to build a good society.",
    lessons: [
      "The Allegory of the Cave: most people live in a world of shadows, mistaking representations for reality. Education is the painful process of turning toward the light.",
      "Justice in the soul: when reason governs spirit governs appetite, you're just. When appetite runs the show, you're a tyrant, even if only to yourself.",
      "The philosopher-king problem: the people most suited to rule are those least interested in ruling. Anyone who wants power badly is probably disqualified by that wanting.",
      "Democracy, Plato argues, tends toward tyranny because freedom without discipline produces people who want a strong leader to make the confusion stop.",
    ],
    caveat: "Long. Some parts are wrong (eugenics, misogyny). Read it as a thought experiment, not a blueprint.",
    rating: 4,
  },
  {
    id: 17, title: "Nicomachean Ethics", author: "Aristotle", year: 350,
    category: "Philosophy",
    soul: "Happiness isn't a feeling. It's the activity of living well in accordance with your highest capacities.",
    forWho: "People who want a rigorous framework for what a good life actually is.",
    lessons: [
      "Eudaimonia: often translated as 'happiness' but closer to 'flourishing.' It's not pleasure but excellence in living. It's a state, not a moment.",
      "Virtue is a habit, not a talent. You become just by doing just acts. You become courageous by doing courageous things when afraid. Character is the residue of repeated action.",
      "The golden mean: virtue sits between two vices. Courage is between cowardice and recklessness. Generosity is between stinginess and wastefulness. Find the middle appropriate to the situation.",
      "Friendship is essential to the good life. There are three kinds: friendships of utility, pleasure, and virtue. Only the third is complete.",
    ],
    caveat: "Lectures, not prose. Dense. But the ideas are foundational to Western ethics.",
    rating: 5,
  },
  {
    id: 18, title: "The Consolation of Philosophy", author: "Boethius", year: 524,
    category: "Philosophy",
    soul: "Written while waiting to be executed. About why fortune's gifts were never really yours to begin with.",
    forWho: "People at the bottom, after a reversal, trying to make sense of it.",
    lessons: [
      "Fortune is a wheel. She doesn't owe you stability. The people who suffer most at reversals are the ones who expected the wheel not to turn.",
      "True goods (wisdom, virtue, self-possession) can't be taken from you. False goods (wealth, status, power) were never yours. They were on loan.",
      "Philosophy, personified as a woman, says: you're grieving things that were never really good. Realign what you call good and your grief dissolves.",
    ],
    caveat: "Medieval Christian framing. Still one of the most clear-eyed books on suffering ever written.",
    rating: 4,
  },
  {
    id: 19, title: "The Enchiridion", author: "Epictetus", year: 125,
    category: "Philosophy",
    soul: "The shortest, sharpest Stoic field manual. 53 paragraphs. Read it in 30 minutes. Keep it forever.",
    forWho: "Beginners to Stoicism. Also veterans who need a reminder.",
    lessons: [
      "Opening paragraph: some things are in our power, some are not. Start there. Everything else follows.",
      "When something upsets you, pause and ask: is this about something in my control? If no, releasing it isn't weakness. It's sanity.",
      "Don't seek for things to happen as you wish. Wish for things to happen as they do. Then you'll have peace.",
    ],
    caveat: "A summary of Discourses. Read both.",
    rating: 5,
  },
  {
    id: 20, title: "The Myth of Sisyphus", author: "Albert Camus", year: 1942,
    category: "Philosophy",
    soul: "Life has no inherent meaning. Acknowledging this and living anyway is the only honest and courageous response.",
    forWho: "People in an existential crisis. Also people who haven't had one yet but will.",
    lessons: [
      "The absurd: humans want meaning, the universe offers none. The tension between the need and the silence is the absurd. You can't resolve it. You have to live in it.",
      "Three responses to the absurd: suicide (refusing the problem), philosophical suicide (religion, ideology), or revolt. Camus says revolt: stay alive, stay conscious, stay free.",
      "Sisyphus rolls his boulder up every day and watches it fall back. Camus's conclusion: we must imagine Sisyphus happy. He owns his fate. That ownership is everything.",
    ],
    caveat: "Dense philosophical essay. The Sisyphus section at the end is the payoff. Worth getting there.",
    rating: 5,
  },

  // ─── SELF-DEVELOPMENT ─────────────────────────────────────────────────
  {
    id: 21, title: "The 7 Habits of Highly Effective People", author: "Stephen Covey", year: 1989,
    category: "Self-Development",
    soul: "Effectiveness isn't a set of tricks. It's a character ethic that starts with private victories before public ones.",
    forWho: "Anyone managing their life, not just their schedule.",
    lessons: [
      "Be proactive: you are the creative force of your life. Between stimulus and response is your freedom to choose. Most people never use this gap.",
      "Begin with the end in mind: write your own eulogy. What do you want said? Let that be the operating system for your decisions.",
      "Put first things first: urgency is a trap. The most important things are rarely urgent. Schedule them or they never happen. The quadrant that changes your life is important-but-not-urgent.",
      "Think win-win: most people default to competitive thinking in contexts that would reward cooperative thinking. Win-win isn't naive; it's a higher level of skill.",
      "Seek first to understand: most people listen to reply. Listening to understand changes every conversation.",
      "Sharpen the saw: renewal is not a reward for hard work. It's the precondition for it. Sleep, relationships, learning, health. These are the machine. Neglect them and the output degrades.",
    ],
    caveat: "A bit earnest. Some of the language is dated. The framework still holds.",
    rating: 5,
  },
  {
    id: 22, title: "Deep Work", author: "Cal Newport", year: 2016,
    category: "Self-Development",
    soul: "The ability to focus without distraction is becoming rare and simultaneously the most valuable skill in the economy.",
    forWho: "Knowledge workers, creators, anyone whose output depends on thinking.",
    lessons: [
      "Deep work: cognitively demanding work done in a state of distraction-free concentration. Shallow work: logistical, email, meetings, easy tasks. Most people spend their day doing shallow work and wonder why they feel unproductive.",
      "Attention residue: every time you switch tasks, part of your attention stays on the previous task. Constant switching means you're never fully present on anything.",
      "Schedule deep work like appointments. Don't hope to find time. Block it. Newport advocates 4 hours of deep work a day as the ceiling for most people.",
      "Quit social media unless it demonstrably helps your professional goals at a level that outweighs the cost to your attention. Most people can't make this case.",
      "Fixed-schedule productivity: set a hard end time for your workday and work backward from it. Constraints force prioritization.",
    ],
    caveat: "Newport can be prescriptive and slightly smug. But he practices what he preaches.",
    rating: 5,
  },
  {
    id: 23, title: "Mindset", author: "Carol Dweck", year: 2006,
    category: "Self-Development",
    soul: "The belief that your abilities are fixed destroys your potential. The belief they're developable changes everything you attempt.",
    forWho: "Everyone. Especially parents, teachers, and anyone who avoids challenges to protect their self-image.",
    lessons: [
      "Fixed mindset: I'm smart or I'm not. I'm talented or I'm not. Failure means I'm not. So avoid failure at all costs, even if that means avoiding challenge.",
      "Growth mindset: abilities are developed through effort and learning. Failure is information. Hard things are where you grow. The brain literally changes with learning.",
      "Praise matters enormously. 'You're so smart' induces fixed mindset. 'You worked hard on that' induces growth mindset. This is not a small difference. Studies show it changes how kids respond to future challenges.",
      "Process over results. Value the effort, the strategy, the learning. Let outcomes be a byproduct of good process.",
    ],
    caveat: "The replication of some of Dweck's original studies has been shaky. The concept is still the right framework.",
    rating: 4,
  },
  {
    id: 24, title: "The War of Art", author: "Steven Pressfield", year: 2002,
    category: "Self-Development",
    soul: "The thing stopping you from your creative work has a name. It's Resistance. And it shows up exactly when the work matters most.",
    forWho: "Writers, artists, entrepreneurs, anyone with a creative project they keep not doing.",
    lessons: [
      "Resistance is the internal force that blocks creative work. It's invisible but immovable. It manifests as procrastination, distraction, rationalization, and fear. It's always strongest in the direction of your highest calling.",
      "The professional shows up every day, whether inspired or not. The amateur waits for motivation. Pros write bad drafts; they write anyway. Inspiration follows action, not the reverse.",
      "Resistance feeds on your fear. The more important the work is to you, the stronger Resistance gets. So its intensity is actually a compass pointing you toward what matters.",
      "Turning pro means changing your identity. Pros don't take it personally. Pros separate their ego from their work. Criticism is data, not assault.",
    ],
    caveat: "Short. Read it in an afternoon. Some of the metaphysics (muses, angels) is overwrought but skip it if it's not your thing.",
    rating: 5,
  },
  {
    id: 25, title: "So Good They Can't Ignore You", author: "Cal Newport", year: 2012,
    category: "Self-Development",
    soul: "'Follow your passion' is bad advice. Passion follows mastery, not the other way around.",
    forWho: "Anyone in their 20s or 30s trying to figure out career direction.",
    lessons: [
      "Career capital: rare and valuable skills are what give you leverage. Passion doesn't give you leverage. Skill does. Build the skill first.",
      "The craftsman mindset: instead of asking 'what can the world offer me?' ask 'what can I offer the world?' Put your attention on getting better, not on finding meaning.",
      "Control is the real goal. Autonomy over your time, projects, and location. You earn control with career capital. Trying to get it without the capital first is naive.",
      "The adjacent possible: the meaningful career moves available to you are just outside your current skill set. You can't see across the ocean. You can see the next island.",
    ],
    caveat: "Newport pushes back hard against the passion narrative. He's probably overcorrecting. Both probably matter.",
    rating: 4,
  },
  {
    id: 26, title: "Can't Hurt Me", author: "David Goggins", year: 2018,
    category: "Self-Development",
    soul: "You're probably operating at 40% of your capacity. The other 60% is blocked by comfort and a mind that quits early.",
    forWho: "People who want to go harder and stop making excuses. Also anyone who needs to see how much context can be overcome.",
    lessons: [
      "The 40% rule: when your mind says quit, you're at about 40% of your actual capacity. The mind quits to protect comfort, not from physical necessity.",
      "Callous your mind: expose yourself to discomfort deliberately and repeatedly. Cold. Hunger. Hard physical work. Each time you don't quit, you build a mental callus.",
      "Accountability mirror: write every insecurity, failure, and excuse on a mirror. Don't look away from it. Face the gap between who you are and who you want to be. Then close it.",
      "Cookie jar: build a mental archive of every hard thing you've done. Access it when you need proof you can handle something difficult.",
      "Goggins grew up abused, obese, and in poverty. Became a Navy SEAL, Army Ranger, ultra-marathon runner. The story is not 'you can do this too.' It's 'you don't know your ceiling.'",
    ],
    caveat: "Extreme. He genuinely damaged his body. Not a literal blueprint but a mental one.",
    rating: 4,
  },
  {
    id: 27, title: "Essentialism", author: "Greg McKeown", year: 2014,
    category: "Self-Development",
    soul: "Do less. Do only what matters. Do it better.",
    forWho: "People who are busy, spread thin, and feel like they're running hard but going nowhere.",
    lessons: [
      "Non-essentialism is the default. Society rewards busyness, not impact. You have to actively choose essentialism.",
      "The paradox of success: success creates options, options create more commitments, commitments dilute your focus, and suddenly the thing that made you successful is the thing you have no time for.",
      "The 90% rule: when evaluating an opportunity, if it isn't a 90/100 yes, treat it as a no. Most people set their bar at 50%.",
      "Schedule buffers. Things take longer than planned. Add 50% to every estimate and protect your schedule from creep.",
      "The art of graceful 'no': 'I can't commit to this with the focus it deserves.' Most people respect this more than you expect.",
    ],
    caveat: "Some of this is a privilege available to people with established careers. Harder advice for people early in.",
    rating: 4,
  },
  {
    id: 28, title: "The Alchemist", author: "Paulo Coelho", year: 1988,
    category: "Self-Development",
    soul: "Your deepest desire is trying to tell you something. Follow it, even when it terrifies you.",
    forWho: "People who've abandoned a dream and wonder if they should go back for it.",
    lessons: [
      "Personal Legend: everyone has something they were meant to do. The universe, Coelho argues, conspires to help those who pursue it.",
      "The closer you get to your dream, the more obstacles appear. This is the final test, not a sign to stop.",
      "Omens: pay attention to coincidences, gut feelings, and patterns. They're the language of the universe talking to you.",
      "The treasure was nearby the whole time. The journey was necessary to understand what you were looking for.",
    ],
    caveat: "Fable, not strategy. Read it as poetry, not instruction.",
    rating: 4,
  },
  {
    id: 29, title: "The Compound Effect", author: "Darren Hardy", year: 2010,
    category: "Self-Development",
    soul: "Small, consistent actions compounded over time create results that look miraculous from the outside.",
    forWho: "People who want results but are impatient with slow, undramatic progress.",
    lessons: [
      "Every choice you make is a seed. You don't see the harvest for a long time. Most people quit before the harvest. The few who don't look like overnight successes.",
      "Track everything. What gets measured gets managed. Most people have no idea what they're actually doing with their time, money, or calories.",
      "Input controls output. You can't get wealthy outputs from broke inputs. Control your information diet, your relationships, and your daily rituals.",
    ],
    caveat: "Motivational-adjacent. The concepts are right even if the tone is occasionally Hype-y.",
    rating: 3,
  },
  {
    id: 30, title: "The ONE Thing", author: "Gary Keller", year: 2013,
    category: "Self-Development",
    soul: "Success is sequential, not simultaneous. Find the one thing that makes everything else easier or unnecessary.",
    forWho: "People drowning in priorities.",
    lessons: [
      "The focusing question: 'What's the one thing I can do such that by doing it everything else will be easier or unnecessary?' Ask it daily. It's deceptively hard to answer.",
      "Multitasking is a myth for complex tasks. You switch, not multitask. Every switch costs you.",
      "Time block your ONE thing. Protect it. Everything else works around it. Most people do the opposite.",
      "The domino effect: small things, lined up right, can knock over things 50% larger. The sequence matters as much as the effort.",
    ],
    caveat: "Could have been a long article. Still useful.",
    rating: 4,
  },

  // ─── BUSINESS & LEADERSHIP ────────────────────────────────────────────
  {
    id: 31, title: "Good to Great", author: "Jim Collins", year: 2001,
    category: "Business",
    soul: "Greatness isn't about personality. It's about discipline, honest confrontation with reality, and a hedgehog concept.",
    forWho: "Leaders, entrepreneurs, anyone building something durable.",
    lessons: [
      "Level 5 leadership: the best leaders combine fierce professional will with personal humility. They're determined about the mission and attribute success to others. They take blame, give credit.",
      "First who, then what: get the right people on the bus before you decide where to drive. Great companies are made of A-players who debate vigorously and commit fully.",
      "The Hedgehog Concept: the intersection of (1) what you're deeply passionate about, (2) what you can be the best in the world at, and (3) what drives your economic engine. Everything outside that intersection is a distraction.",
      "The Flywheel: there's no single great moment. There's sustained pushing on a heavy wheel until momentum takes over. It looks from the outside like an overnight success.",
      "Confront the brutal facts (Stockdale Paradox): hold two truths simultaneously. You will prevail in the end AND you must face current reality honestly. Optimism without honesty is delusion.",
    ],
    caveat: "Some of the 'great' companies in the book later failed. The framework is still useful. Specific predictions, less so.",
    rating: 5,
  },
  {
    id: 32, title: "Zero to One", author: "Peter Thiel", year: 2014,
    category: "Business",
    soul: "Competition is for losers. Build something monopolistic: a secret nobody else has found yet.",
    forWho: "Founders, entrepreneurs, people who want to build something original.",
    lessons: [
      "0 to 1 vs 1 to n: copying something is globalization (horizontal progress). Creating something new is technology (vertical progress). Only the second actually changes the world.",
      "Monopoly is the goal. Competitive markets make everyone fight for thin margins. Monopolies earn enough to invest in the future. Every great business is a monopoly.",
      "Secrets: there are still things people believe can't be done or aren't worth doing that are actually possible and valuable. Finding those is the founder's job.",
      "The founding team's dynamic sets the culture in ways that can never be fully undone. Choose co-founders like a marriage.",
      "Don't disrupt. Disruption is reactive. Build something so good that the old way becomes irrelevant without you needing to fight it.",
    ],
    caveat: "Thiel is brilliant and contrarian. Some of his takes are wrong. Read it to steal the lens, not the conclusions.",
    rating: 5,
  },
  {
    id: 33, title: "The Lean Startup", author: "Eric Ries", year: 2011,
    category: "Business",
    soul: "Most startups fail not from lack of effort but from building something nobody wants. Test before you scale.",
    forWho: "Entrepreneurs, product managers, anyone building something new.",
    lessons: [
      "Build-Measure-Learn: the fastest loop wins. Build a minimum viable product (MVP), measure actual behavior (not surveys), learn what's true, repeat.",
      "Validated learning: a startup's progress isn't features shipped. It's assumptions validated. One tested assumption beats 10 unvalidated features.",
      "Pivot or persevere: the hardest decision is knowing when to change direction vs. stay the course. You need data to make this call, not gut.",
      "Vanity metrics vs. actionable metrics: page views and sign-ups can look great while the business is dying. Track retention, revenue per user, and referral rate.",
    ],
    caveat: "More useful for B2C consumer products than B2B or deep tech. Principle is still right though.",
    rating: 4,
  },
  {
    id: 34, title: "The Hard Thing About Hard Things", author: "Ben Horowitz", year: 2014,
    category: "Business",
    soul: "Nobody tells you how awful being a CEO actually is. Here it is, unvarnished.",
    forWho: "Founders and executives, especially anyone whose startup is going through something terrible.",
    lessons: [
      "There's no clean answer. All your decisions will be between bad and worse. The skill is choosing the best bad option without agonizing.",
      "Take care of the people, the products, and the profits, in that order. In that order.",
      "Wartime vs. peacetime CEO: two very different jobs. Peacetime is culture and growth. Wartime is survival and intensity. Most frameworks only work in peacetime.",
      "Lay people off cleanly and fast. Bad news doesn't improve with age. False hope is cruelty dressed as kindness.",
      "Hire executives for where you're going, not where you've been. The VP who was great at 50 people might break the company at 500.",
    ],
    caveat: "Specific to tech startups. But the human wisdom is universal.",
    rating: 5,
  },
  {
    id: 35, title: "Principles", author: "Ray Dalio", year: 2017,
    category: "Business",
    soul: "Write down what you believe about how the world works, test it constantly, and build systems around the ones that survive.",
    forWho: "Leaders, decision-makers, anyone who wants to improve systematically.",
    lessons: [
      "Radical transparency: people perform better when they know the truth about themselves and the organization. Hiding problems from people is condescending and expensive.",
      "Meritocracy of ideas: the best idea wins regardless of where it came from. This requires people to separate their ego from their ideas.",
      "Pain + reflection = progress. Discomfort is data. When something hurts, don't avoid it. Diagnose it.",
      "Five-step process: goals, problems, diagnosis, design, execution. Most people skip diagnosis and design to stay busy with execution.",
    ],
    caveat: "Long. Some of it is Dalio's worldview dressed as universal principle. Skim the biography section.",
    rating: 4,
  },
  {
    id: 36, title: "Start with Why", author: "Simon Sinek", year: 2009,
    category: "Business",
    soul: "People don't buy what you do. They buy why you do it.",
    forWho: "Leaders, marketers, founders who want to build loyal customers and cultures.",
    lessons: [
      "The Golden Circle: Why (purpose), How (process), What (product). Most companies communicate outside-in (what, then how). Great ones communicate inside-out (why first).",
      "Apple doesn't sell computers. It sells the belief that individuals can challenge the status quo. The computer is how.",
      "People who buy into your why become evangelists. People who buy your what become customers. One of those is vastly more valuable.",
      "Leaders who inspire know their own why. People who don't know their why eventually feel hollow even when successful.",
    ],
    caveat: "The single insight (start with why) could have been a TED talk. It was a TED talk first. The book repeats the point many times.",
    rating: 3,
  },
  {
    id: 37, title: "Never Split the Difference", author: "Chris Voss", year: 2016,
    category: "Business",
    soul: "FBI hostage negotiation tactics applied to salary, business deals, and everyday life.",
    forWho: "Anyone who ever negotiates anything, which is everyone, constantly.",
    lessons: [
      "Tactical empathy: make people feel heard before you ask for anything. Acknowledgment defuses defensiveness. 'It sounds like you're frustrated with...' before anything else.",
      "Mirroring: repeat the last 3 words of what someone said. They'll keep talking. Silence is a tool.",
      "Calibrated questions: 'How am I supposed to do that?' puts the problem back on them without confrontation. 'What makes this so important to you?' gets you real information.",
      "The label: 'It seems like...' or 'It sounds like...' names the emotion without asserting it. Accurate labels reduce emotional intensity.",
      "The late-night FM DJ voice: drop your voice, slow down, project calm. It changes the emotional temperature of any conversation.",
      "'No' is a good start. Getting to no quickly is better than a yes that means nothing. No means they're thinking. No means they feel safe.",
    ],
    caveat: "Some tactics feel manipulative. They're more effective when used with genuine curiosity rather than as scripts.",
    rating: 5,
  },
  {
    id: 38, title: "The Innovator's Dilemma", author: "Clayton Christensen", year: 1997,
    category: "Business",
    soul: "Great companies fail not despite doing everything right, but because of it.",
    forWho: "Business leaders, strategists, people trying to understand why giants fall.",
    lessons: [
      "Disruptive innovation starts in low-margin markets that established players don't care about. By the time the disruptor moves upmarket, it's too late for incumbents.",
      "Good management is the problem: listening to your best customers, investing in your highest-margin products, and improving your core business are exactly what gets you blindsided.",
      "You need separate teams for disruptive projects because they require different processes, metrics, and cultures. A small team in the main company will always lose to political pressure.",
    ],
    caveat: "Academic. Dense with case studies. The insight is foundational even if the read is slow.",
    rating: 5,
  },
  {
    id: 39, title: "Shoe Dog", author: "Phil Knight", year: 2016,
    category: "Business",
    soul: "The founding of Nike, written with the kind of honesty most business memoirs avoid.",
    forWho: "Entrepreneurs, dreamers, anyone who wants to see what building something really looks like from the inside.",
    lessons: [
      "Knight almost went bankrupt more than once. Nike was days from zero cash multiple times in its first decade. The story told from the outside looks inevitable. From the inside it was terrifying.",
      "Crazy idea + total commitment + finding the right people = something real. Knight didn't have a strategy. He had a vision and a team who believed in it.",
      "Business is personal. The people who built Nike loved shoes. That love carried them through things that should have killed the company.",
    ],
    caveat: "Memoir, not a business manual. Some of Knight's ethical choices (labor practices) aren't explored critically.",
    rating: 5,
  },
  {
    id: 40, title: "The E-Myth Revisited", author: "Michael Gerber", year: 1995,
    category: "Business",
    soul: "Most small businesses fail because a technician had an entrepreneurial seizure and built themselves a job, not a business.",
    forWho: "Small business owners, freelancers, anyone starting a company.",
    lessons: [
      "Three personalities: the Entrepreneur (visionary), the Manager (organized), the Technician (doer). Most founders are dominant technicians who got excited. You need all three.",
      "Work on the business, not just in it. If you're always doing the work, who's designing the system?",
      "The franchise prototype: build your business as if you'll franchise it. Document every process. The system should run without you.",
    ],
    caveat: "A bit repetitive. The core insight is gold. Get it and apply it.",
    rating: 4,
  },

  // ─── FINANCE & WEALTH ─────────────────────────────────────────────────
  {
    id: 41, title: "The Psychology of Money", author: "Morgan Housel", year: 2020,
    category: "Finance",
    soul: "Financial success has less to do with intelligence and more to do with behavior, patience, and how you think about risk and enough.",
    forWho: "Everyone who earns and spends money.",
    lessons: [
      "Wealth is what you don't spend. The visible stuff (cars, clothes, houses) is the opposite of wealth. Rich is current income. Wealthy is accumulated assets. They're not the same thing.",
      "Compounding requires time and staying in the game. Warren Buffett's greatest advantage isn't his returns; it's that he's been investing for 80 years. Most people never give compounding long enough to work.",
      "Tail events drive everything. A few extraordinary investments in a portfolio explain most of the gains. A few decisions in a life explain most of the outcomes. Being right most of the time doesn't matter as much as being right on the big things.",
      "Enough is underrated. Defining what 'enough' looks like is one of the most important financial decisions you'll make. Without it, you'll always risk more than you should.",
      "Reasonable beats rational. You don't need the mathematically optimal portfolio. You need the one you'll stick with through a 40% crash.",
    ],
    caveat: "One of the best personal finance books ever written. Reads like essays, not a textbook.",
    rating: 5,
  },
  {
    id: 42, title: "The Millionaire Next Door", author: "Thomas Stanley & William Danko", year: 1996,
    category: "Finance",
    soul: "Most actual millionaires look nothing like what you imagine. They drive used cars, live in normal houses, and spend less than they earn.",
    forWho: "Anyone building wealth who's confused why lifestyle upgrades never feel like enough.",
    lessons: [
      "PAW vs UAW: Prodigious Accumulators of Wealth vs Under Accumulators of Wealth. High earners can be UAWs. Modest earners can be PAWs. It's about the gap between income and spending.",
      "Economic outpatient care: giving your children money undermines their wealth-building. Children who receive large financial gifts from parents accumulate less wealth themselves.",
      "Most millionaires are first-generation. The image of inherited wealth is statistically wrong. Self-made is the norm.",
    ],
    caveat: "Data from the 1990s. Some specifics are dated. The behavioral insight is still accurate.",
    rating: 4,
  },
  {
    id: 43, title: "Rich Dad Poor Dad", author: "Robert Kiyosaki", year: 1997,
    category: "Finance",
    soul: "The wealthy buy assets. Everyone else buys liabilities and calls them assets.",
    forWho: "People who never got a financial education and want a conceptual starting point.",
    lessons: [
      "Assets put money in your pocket. Liabilities take money out. A house can be a liability if it costs you more than it earns.",
      "The rat race: earn, pay taxes, buy stuff, need more money, work harder. Escape requires building assets that generate income.",
      "Financial education is not taught in schools. You have to seek it actively.",
    ],
    caveat: "The financial advice is not rigorous. Some of it is actively bad (skip the real estate specifics). Read it for the mindset, not the tactics.",
    rating: 3,
  },
  {
    id: 44, title: "The Intelligent Investor", author: "Benjamin Graham", year: 1949,
    category: "Finance",
    soul: "Investing is not speculation. The disciplined investor focuses on business value, not price movements, and uses Mr. Market's irrationality as an advantage.",
    forWho: "Serious long-term investors.",
    lessons: [
      "Mr. Market: imagine a manic-depressive business partner who offers to buy or sell his share every day at wildly varying prices. Your job is to take advantage of his irrationality, not follow his moods.",
      "Margin of safety: only buy when price is significantly below intrinsic value. This is the foundation of value investing. Protection from error comes from buying at a discount.",
      "Defensive vs. enterprising investor: most people should be defensive (index funds, bonds, diversification). The enterprising investor can do more but has to do far more work.",
    ],
    caveat: "Dense, dated in parts, but the updated chapters by Jason Zweig are essential. Graham's framework is why Buffett is Buffett.",
    rating: 5,
  },
  {
    id: 45, title: "A Random Walk Down Wall Street", author: "Burton Malkiel", year: 1973,
    category: "Finance",
    soul: "Stock prices follow a random walk. Nobody can consistently beat the market. Just buy the index.",
    forWho: "Investors who've been told stock picking or active management is worth paying for.",
    lessons: [
      "Efficient market hypothesis: prices reflect all available information. Any advantage you think you have is probably noise or luck.",
      "Active fund managers underperform their benchmarks after fees, consistently, across decades. The industry is selling a service that destroys value.",
      "Low-cost index funds beat most managed funds over any long-term period. Boring is optimal.",
    ],
    caveat: "Efficient market hypothesis is contested. It's useful as a prior, not a law.",
    rating: 4,
  },
  {
    id: 46, title: "I Will Teach You to Be Rich", author: "Ramit Sethi", year: 2009,
    category: "Finance",
    soul: "Personal finance is mostly automatable. Set it up once and stop agonizing.",
    forWho: "Young adults who want a practical system, not more theory.",
    lessons: [
      "Automate everything: savings, investments, bill pay. The goal is to make the right behavior frictionless.",
      "Conscious spending: spend lavishly on things you love, cut ruthlessly on things you don't. Stop optimizing the latte; optimize the big-ticket items.",
      "The infrastructure: 401k to employer match first, then Roth IRA to max, then taxable investment account. Order matters.",
    ],
    caveat: "US-centric. But the automation principle applies everywhere.",
    rating: 4,
  },
  {
    id: 47, title: "The Richest Man in Babylon", author: "George Clason", year: 1926,
    category: "Finance",
    soul: "Timeless financial principles told as parables set in ancient Babylon.",
    forWho: "People who want financial basics told in a way that actually sticks.",
    lessons: [
      "Pay yourself first: take at least 10% of everything you earn before any expenses. Non-negotiable.",
      "Control your expenses: learn to live on 90% of what you earn. Luxuries become necessities if you let them. They're not necessities.",
      "Make your money work: put savings into investments that multiply. Money sitting idle is opportunity dying.",
    ],
    caveat: "Thin on specifics. But the parable format makes the lessons memorable in a way dense nonfiction doesn't.",
    rating: 4,
  },
  {
    id: 48, title: "Money: Master the Game", author: "Tony Robbins", year: 2014,
    category: "Finance",
    soul: "A very long book synthesizing conversations with the world's best investors into a framework for financial freedom.",
    forWho: "People who want the cliff notes from Dalio, Bogle, Buffett, and others in one place.",
    lessons: [
      "Asset allocation is more important than security selection. How you divide between stocks, bonds, real estate, and alternatives determines 90% of your returns.",
      "The all-weather portfolio (Ray Dalio): designed to perform across economic conditions. 30% stocks, 40% long-term bonds, 15% mid-term bonds, 7.5% gold, 7.5% commodities.",
      "Financial freedom has levels. Define yours: security, vitality, independence, financial freedom, absolute freedom. Different targets require different amounts.",
    ],
    caveat: "Could be a third of the length. Heavy on Tony's style. The interviews are the value.",
    rating: 3,
  },
  {
    id: 49, title: "The Little Book of Common Sense Investing", author: "John Bogle", year: 2007,
    category: "Finance",
    soul: "Index funds are the closest thing to a free lunch in investing. The math is undeniable.",
    forWho: "Anyone who invests or should.",
    lessons: [
      "Costs compound against you just like returns compound for you. A 1% annual fee over 30 years destroys roughly 25% of your final wealth.",
      "The stock market returns roughly 7% annually in real terms over long periods. You capture that by staying in it. You lose it by trying to time it.",
    ],
    caveat: "Short. Focused. No reason not to read it.",
    rating: 5,
  },
  {
    id: 50, title: "Die With Zero", author: "Bill Perkins", year: 2020,
    category: "Finance",
    soul: "You're probably saving too much for a version of yourself that will be too old to spend it.",
    forWho: "High-earners who delay living. People who over-save at the expense of experience.",
    lessons: [
      "Memory dividends: experiences generate memories that pay dividends for years. The cost of a great trip at 35 returns far more lifetime value than the same trip at 75.",
      "The curve of experiences: your ability to enjoy things physically and mentally peaks and then declines. Align spending with your health timeline, not just your financial one.",
      "Give money to your kids while you're alive to see it used. Inheritance at 60 is less impactful than a gift at 30.",
    ],
    caveat: "Requires financial security to take seriously. Also Perkins is extreme. The principle, not the math, is the takeaway.",
    rating: 4,
  },

  // ─── RELATIONSHIPS & COMMUNICATION ───────────────────────────────────
  {
    id: 51, title: "How to Win Friends and Influence People", author: "Dale Carnegie", year: 1936,
    category: "Relationships",
    soul: "People don't want to be corrected or impressed. They want to feel understood and important.",
    forWho: "Anyone who works with, lives with, or talks to other humans.",
    lessons: [
      "Remember names. Use them. To people, their name is the sweetest sound in any language.",
      "Become genuinely interested in other people. Stop waiting for your turn to talk. Ask questions and actually listen.",
      "Never criticize, condemn, or complain. People don't change because you tell them they're wrong. They change when they feel safe and respected.",
      "Talk about what the other person wants. Let them feel the idea was theirs when possible. Ego is not an obstacle to manage; it's an engine to work with.",
      "Smile. It sounds ridiculous until you test it. The feedback it generates changes conversations.",
    ],
    caveat: "Published in 1936. Some of it reads as manipulative if applied cynically. Applied with genuine intention it's just good human conduct.",
    rating: 5,
  },
  {
    id: 52, title: "The 5 Love Languages", author: "Gary Chapman", year: 1992,
    category: "Relationships",
    soul: "People feel love differently. If you're speaking the wrong language, the message isn't arriving.",
    forWho: "People in relationships who feel unloved despite their partner's efforts, or whose partner feels unloved despite theirs.",
    lessons: [
      "5 languages: words of affirmation, acts of service, receiving gifts, quality time, physical touch. Most people give love in their own language, not their partner's.",
      "Your primary love language is often what you complain about not receiving. 'You never say you appreciate me' = words of affirmation. 'You're always on your phone when we're together' = quality time.",
      "Learning your partner's language and speaking it consistently is a choice, not a feeling. Love is a verb.",
    ],
    caveat: "Oversimplified but useful. Real people are more complex than 5 categories.",
    rating: 4,
  },
  {
    id: 53, title: "Attached", author: "Amir Levine & Rachel Heller", year: 2010,
    category: "Relationships",
    soul: "Your attachment style from childhood runs your adult relationships more than your intentions do.",
    forWho: "People who keep repeating the same patterns in relationships.",
    lessons: [
      "Three styles: secure (comfortable with closeness and independence), anxious (needs reassurance, fears abandonment), avoidant (discomforts with too much closeness, values independence above all).",
      "Anxious + avoidant pairings are common and painful. The anxious person's neediness confirms the avoidant person's discomfort with closeness. The avoidant's pulling away confirms the anxious person's fear of abandonment.",
      "Secure people make great partners. They're less exciting than anxious or avoidant types in early dating, but they're the ones who actually build lasting relationships.",
      "Attachment styles can shift with work and good relationships. You're not stuck.",
    ],
    caveat: "Overrelies on the three-type framework. Real attachment is a spectrum.",
    rating: 5,
  },
  {
    id: 54, title: "Nonviolent Communication", author: "Marshall Rosenberg", year: 1999,
    category: "Relationships",
    soul: "Most conflict is caused by evaluations disguised as observations. Separate what happened from what you made it mean.",
    forWho: "Anyone in a conflict, a hard conversation, or a relationship with friction.",
    lessons: [
      "4 steps: Observation (what factually happened), Feeling (what emotion you have), Need (the underlying need not being met), Request (a specific, doable ask). Most arguments never get past 'you always' and 'you never.'",
      "Distinguish observations from evaluations. 'You interrupted me 3 times' is an observation. 'You're disrespectful' is an evaluation. One opens dialogue, one closes it.",
      "Feelings point to needs. Behind anger is usually fear or grief. Behind fear is usually a need for safety. Track the feeling to the need.",
      "Empathy before advice. Before you solve anything, make sure the other person feels heard. Most 'solutions' offered before empathy land as dismissal.",
    ],
    caveat: "The formal NVC script sounds weird in real conversation. Learn the principle, not the template.",
    rating: 5,
  },
  {
    id: 55, title: "The Four Agreements", author: "Don Miguel Ruiz", year: 1997,
    category: "Relationships",
    soul: "Most human suffering comes from agreements we made as children about who we are and how the world works. Replace them.",
    forWho: "People carrying old stories about themselves that run the show.",
    lessons: [
      "Be impeccable with your word: say only what you mean. Don't use words to speak against yourself or others.",
      "Don't take anything personally: what others say and do is a projection of their own reality. When you take it personally, you become a prisoner of their perception.",
      "Don't make assumptions: ask. You'll save yourself enormous suffering.",
      "Always do your best: your best will vary day to day. Whatever your best is in this moment, do that. No self-judgment beyond it.",
    ],
    caveat: "Short and spiritual. The framework is essentially cognitive-behavioral reframing in a Toltec wrapper.",
    rating: 4,
  },
  {
    id: 56, title: "Men Are from Mars, Women Are from Venus", author: "John Gray", year: 1992,
    category: "Relationships",
    soul: "Men and women under stress have different default needs. Knowing this stops a lot of unnecessary conflict.",
    forWho: "People in cross-gender relationships who feel constantly misunderstood.",
    lessons: [
      "Men retreat to their cave under stress. They want to solve the problem alone and return. Women want to talk about it and feel supported in the feeling before the solution.",
      "Women don't always want advice. Often they want empathy first. 'That sounds really hard' lands better than a fix.",
      "Men keep score differently. Women tend to track many small acts of love equally. One romantic gesture doesn't offset 10 small neglects.",
    ],
    caveat: "Overly binary on gender. The patterns are tendencies, not rules. Apply loosely.",
    rating: 3,
  },
  {
    id: 57, title: "Crucial Conversations", author: "Kerry Patterson et al.", year: 2002,
    category: "Relationships",
    soul: "The conversations you avoid are usually the ones that most determine your relationships, health, and career.",
    forWho: "Anyone who has a hard conversation they've been avoiding.",
    lessons: [
      "Most people go silent or violent when stakes are high. Neither works. Safety is the precondition for real dialogue.",
      "Pool of shared meaning: the goal isn't to win. It's to get all relevant information into a shared pool so both people can make good decisions.",
      "STATE my path: Share facts, Tell your story, Ask for others' paths, Talk tentatively, Encourage testing. A framework for delivering hard feedback without triggering defensiveness.",
    ],
    caveat: "Corporate in tone. The examples can feel artificial. The principle is sound.",
    rating: 4,
  },
  {
    id: 58, title: "Hold Me Tight", author: "Sue Johnson", year: 2008,
    category: "Relationships",
    soul: "Love isn't a mystery. It's an attachment bond with predictable patterns that can be understood and repaired.",
    forWho: "Couples in distress. Also people who want to understand what secure love actually feels like.",
    lessons: [
      "EFT (Emotionally Focused Therapy): 7 conversations that turn a distressed relationship into a secure one. They're about accessibility, responsiveness, and emotional engagement.",
      "The villain in most relationship conflict is the demon dialogue: find-the-bad-guy, the freeze-and-flee, the protest polka. Recognizing the pattern is the first step to breaking it.",
      "Attachment injuries (betrayals or abandonments that happened in the relationship) block repair until they're explicitly acknowledged and processed.",
    ],
    caveat: "Research-backed. Better than most relationship books because it's grounded in clinical work.",
    rating: 5,
  },
  {
    id: 59, title: "The Relationship Cure", author: "John Gottman", year: 2001,
    category: "Relationships",
    soul: "Every interaction is a bid for connection. How you respond to those bids determines the quality of every relationship you have.",
    forWho: "Anyone who wants to improve any relationship: romantic, family, friendship, work.",
    lessons: [
      "Bids for connection: small moments of reaching out (a question, a touch, a comment about something you saw). You can turn toward (acknowledge), turn away (ignore), or turn against (dismiss).",
      "Turning toward bids consistently, in small ways, is what builds lasting connection. Not grand gestures.",
      "The Four Horsemen (criticism, contempt, defensiveness, stonewalling) are reliably predictive of relationship breakdown. Contempt is the most toxic.",
    ],
    caveat: "Gottman's data is from couples therapy. The bid concept applies everywhere.",
    rating: 5,
  },
  {
    id: 60, title: "Mating in Captivity", author: "Esther Perel", year: 2006,
    category: "Relationships",
    soul: "Desire and security pull in opposite directions. Long-term love requires maintaining mystery within intimacy.",
    forWho: "People in long-term relationships where sexual desire has faded.",
    lessons: [
      "The erotic and the domestic don't coexist naturally. Love needs closeness. Desire needs distance. The challenge of modern love is navigating both.",
      "Desire is stoked by what you don't possess. In long-term relationships, you can recapture it by seeing your partner as a distinct other, not an extension of yourself.",
      "Fantasy and play are not shallow. They're how partners maintain an erotic life that sustains the relationship.",
    ],
    caveat: "Perel is brilliant. Some of her ideas are culturally specific to Western progressive relationships.",
    rating: 5,
  },

  // ─── HISTORY & CIVILIZATION ───────────────────────────────────────────
  {
    id: 61, title: "Sapiens", author: "Yuval Noah Harari", year: 2011,
    category: "History",
    soul: "Homo sapiens conquered the earth not through physical superiority but through the ability to believe in shared fictions.",
    forWho: "Anyone curious about why humans are the way we are.",
    lessons: [
      "The Cognitive Revolution: 70,000 years ago, something changed in the human brain. Sapiens could imagine things that didn't exist: gods, nations, money, corporations. This unique ability to collectively believe in fictions is what makes large-scale cooperation possible.",
      "The Agricultural Revolution was a trap. Farmers worked harder, ate worse, had shorter lives than hunter-gatherers. Civilizations benefited but individual humans didn't. History doesn't optimize for individual wellbeing.",
      "Money is the most successful story ever told. It works only because everyone believes it simultaneously. Its power comes from shared imagination, not physical reality.",
      "Empires spread culture. The cultures they spread often outlast the empires. Much of what you think of as your culture arrived via conquest.",
      "Happiness hasn't increased with civilization. We have vastly more than our ancestors. We're not clearly happier.",
    ],
    caveat: "Harari oversimplifies complex history to make it readable. Great entry point, not a final word.",
    rating: 5,
  },
  {
    id: 62, title: "Guns, Germs, and Steel", author: "Jared Diamond", year: 1997,
    category: "History",
    soul: "European global dominance wasn't due to racial superiority. It was due to geography.",
    forWho: "Anyone who's wondered why the world is distributed the way it is.",
    lessons: [
      "Fertile Crescent's east-west axis allowed crops to spread without changing climate zones. This gave Eurasia a head start in agriculture that compounded into everything else.",
      "Domesticable animals gave Eurasians disease immunity that indigenous populations didn't have. More people were killed by germs than by guns in conquest.",
      "Power compounds. Early advantages in food production led to population growth, specialization, writing, governments, and military technology. Geography set the terms.",
    ],
    caveat: "Some historical claims have been critiqued. The grand thesis is compelling but reductive.",
    rating: 4,
  },
  {
    id: 63, title: "The Story of Civilization", author: "Will & Ariel Durant", year: 1935,
    category: "History",
    soul: "The full sweep of human history, from ancient Greece through the modern world, written with literary ambition.",
    forWho: "People who want to understand the full arc of human civilization.",
    lessons: [
      "Civilization is a fragile, temporary achievement. Most of history is violence, famine, and ignorance. The periods of relative order are the exceptions.",
      "Great ideas have authors. History isn't just events; it's thinkers whose insights shaped subsequent centuries.",
      "Every civilization eventually faces the same internal tensions: order vs. freedom, tradition vs. innovation, concentration of power vs. popular revolt.",
    ],
    caveat: "11 volumes. Read The Lessons of History (50 pages) first. It's their distillation of everything.",
    rating: 5,
  },
  {
    id: 64, title: "The Lessons of History", author: "Will & Ariel Durant", year: 1968,
    category: "History",
    soul: "50 pages. Everything the Durants learned from writing 11 volumes of history about human civilization.",
    forWho: "Everyone.",
    lessons: [
      "Inequality is natural and persistent. Biological differences in ability, energy, and health produce it before any economic system begins.",
      "History repeats not because humans are stupid but because they share fundamental drives that don't change: status, security, sex, power.",
      "Concentration of wealth is natural until it reaches an extreme, at which point violence or legislation redistributes it. This has happened repeatedly across civilizations.",
      "War is natural to humans. Peace is an unstable exception maintained by force or exhaustion.",
    ],
    caveat: "Written in the 1960s. Some social views are dated. The historical pattern-recognition is timeless.",
    rating: 5,
  },
  {
    id: 65, title: "A Short History of Nearly Everything", author: "Bill Bryson", year: 2003,
    category: "History",
    soul: "A tour of human scientific discovery, told through the scientists who were often wrong, often petty, and occasionally brilliant.",
    forWho: "Science-curious people who find textbooks painful.",
    lessons: [
      "Most scientific progress happened despite institutions, not because of them. Outsiders, eccentrics, and obsessives contributed disproportionately.",
      "The universe is unimaginably large and unimaginably old. We are a thin film of biology on a small rock, for a brief moment. This is either humbling or liberating, depending on your mood.",
      "Scientific knowledge is always provisional. Plate tectonics was rejected until the 1960s. Heliocentrism was heresy. What we're confidently wrong about today is interesting to contemplate.",
    ],
    caveat: "Entertaining, occasionally too breezy on complexity. Still the best popular science survey.",
    rating: 5,
  },
  {
    id: 66, title: "The Rise and Fall of the Third Reich", author: "William Shirer", year: 1960,
    category: "History",
    soul: "Eyewitness history of how a democracy became a totalitarian state. Written by a journalist who was there.",
    forWho: "Anyone who wants to understand how ordinary societies produce atrocities.",
    lessons: [
      "Hitler was not inevitable. He was enabled at every step by people who thought they could control him, underestimated him, or were simply afraid.",
      "Propaganda replaces reality gradually. By the time truth was suppressed, people had stopped looking for it.",
      "Totalitarianism requires complicity from institutions: courts, universities, churches, the press. None of them held.",
    ],
    caveat: "Long and exhaustive. Occasionally outdated historiographically. Still essential.",
    rating: 5,
  },
  {
    id: 67, title: "The Gulag Archipelago", author: "Aleksandr Solzhenitsyn", year: 1973,
    category: "History",
    soul: "A 1,800-page document of Soviet state terror, written partly in secret, smuggled out of the USSR.",
    forWho: "Anyone who wants to understand totalitarianism, suffering, and moral resistance.",
    lessons: [
      "The line between good and evil runs through every human heart, not between nations or ideologies. Anyone can become a perpetrator given the right conditions.",
      "Ideology is the most dangerous force in human history. It provides permission to commit atrocities while remaining convinced of one's virtue.",
      "Resistance doesn't require survival. It requires refusing to collaborate in your own dehumanization.",
    ],
    caveat: "Brutal and long. Start with the Abridged version. Change your worldview first.",
    rating: 5,
  },
  {
    id: 68, title: "The Diary of a Young Girl", author: "Anne Frank", year: 1947,
    category: "History",
    soul: "Two years in hiding, written by a 13-year-old who believed in human goodness despite evidence.",
    forWho: "Everyone.",
    lessons: [
      "Ordinary life continues inside extraordinary horror. Anne wrote about boys, fights with her mother, dreams of becoming a writer, while hiding from people who wanted to kill her.",
      "'Despite everything, I believe people are basically good at heart.' This from someone with every reason not to.",
      "Testimony matters. Writing it down, even when no one may read it, is an act of dignity.",
    ],
    caveat: "Some editions are abridged. Read the definitive edition.",
    rating: 5,
  },
  {
    id: 69, title: "Night", author: "Elie Wiesel", year: 1960,
    category: "History",
    soul: "A 120-page memoir of surviving Auschwitz and Buchenwald. The most important Holocaust memoir.",
    forWho: "Everyone. Required.",
    lessons: [
      "Faith can survive atrocity, or it can break under it. Both are honest responses. What matters is the moral core underneath the faith.",
      "Silence in the face of cruelty is complicity. Wiesel spent his life afterward refusing to let the world look away.",
      "One person who witnesses and refuses to be silent can change what others feel permitted to say.",
    ],
    caveat: "Short. Read it in a sitting. It will stay with you.",
    rating: 5,
  },
  {
    id: 70, title: "The Power Broker", author: "Robert Caro", year: 1974,
    category: "History",
    soul: "How Robert Moses shaped New York for 40 years without ever being elected, and what power really means.",
    forWho: "People who want to understand how power works in practice.",
    lessons: [
      "Power is infrastructure. Moses built bridges, parks, and highways that embodied his values structurally. The bridges over Parkways are too low for buses, deliberately, to keep poor and Black New Yorkers out of the parks.",
      "Unelected power is durable. Moses had a bureaucratic grip that governors and mayors couldn't break because he controlled money nobody else understood.",
      "Idealism can corrupt. Moses began with progressive housing goals. By the end he was destroying communities with contempt. Power changes people.",
    ],
    caveat: "1,336 pages. Worth it. One of the great works of American nonfiction.",
    rating: 5,
  },

  // ─── SCIENCE & THINKING ───────────────────────────────────────────────
  {
    id: 71, title: "The Structure of Scientific Revolutions", author: "Thomas Kuhn", year: 1962,
    category: "Science",
    soul: "Science doesn't advance by accumulation. It advances by revolution when a dominant paradigm fails to explain anomalies.",
    forWho: "People interested in how knowledge changes and why conventional wisdom resists change.",
    lessons: [
      "Normal science: most scientists work within an accepted framework (paradigm), solving puzzles the framework defines. They're not looking to overthrow anything.",
      "Anomalies accumulate: when a paradigm can't explain too many things, it gets unstable. But defenders patch and defend it long past its usefulness.",
      "Paradigm shift: a new framework eventually wins, but it's a social and psychological shift as much as an intellectual one. Old paradigms don't die; their holders do.",
    ],
    caveat: "Academic. Dense in places. Introduced 'paradigm shift' into the language, which then got diluted to meaninglessness.",
    rating: 5,
  },
  {
    id: 72, title: "The Black Swan", author: "Nassim Nicholas Taleb", year: 2007,
    category: "Science",
    soul: "History is dominated by rare, unpredictable events of massive impact. Almost all our models ignore this.",
    forWho: "Decision-makers, investors, anyone who forecasts anything.",
    lessons: [
      "Black Swan events are rare, have extreme impact, and are rationalized as predictable in retrospect. 9/11, 2008 financial crisis, COVID. In hindsight they seem obvious.",
      "Mediocristan vs Extremistan: in Mediocristan (height, weight), outliers don't matter much. In Extremistan (wealth, book sales, earthquakes), the outlier is everything.",
      "Focus on robustness, not prediction. You can't predict Black Swans. You can build systems that survive them.",
      "The narrative fallacy: humans impose stories on random events. We prefer a good story to accuracy. This is fine for literature and lethal for risk management.",
    ],
    caveat: "Taleb is often abrasive. The ideas are important. Don't let the personality block the content.",
    rating: 5,
  },
  {
    id: 73, title: "Antifragile", author: "Nassim Nicholas Taleb", year: 2012,
    category: "Science",
    soul: "Some things break under stress. Some resist it. Some get stronger from it. Build things (and yourself) in the third category.",
    forWho: "Anyone building systems, careers, or lives that need to last through disruption.",
    lessons: [
      "Antifragile: beyond robust. Muscles, forests, and economies that allow failure to clear deadwood are antifragile. Over-protection makes systems fragile.",
      "Via negativa: often what you remove makes things better more than what you add. Remove fragility from your life more than adding optimization.",
      "Skin in the game: systems where decision-makers bear consequences of their decisions are antifragile. Systems where they don't are fragile (banks, government, consultants).",
    ],
    caveat: "Long and sometimes self-indulgent. Skin in the Game (2018) is more concise on some of the same ideas.",
    rating: 4,
  },
  {
    id: 74, title: "The Selfish Gene", author: "Richard Dawkins", year: 1976,
    category: "Science",
    soul: "Evolution isn't for the benefit of species or organisms. Genes are the unit of selection, and they're very good at surviving.",
    forWho: "Anyone interested in why humans and animals behave the way they do.",
    lessons: [
      "Genes 'want' to replicate. They don't think, but the gene that produces behaviors conducive to replication passes on. Everything else is a tool of that.",
      "Altruism can be explained genetically: kin selection (help those who share your genes) and reciprocal altruism (help those who'll help you back). No mysticism required.",
      "Memes: Dawkins coins the term for cultural replicators analogous to genes. Ideas, fashions, tunes spread by copying, variation, and selection.",
    ],
    caveat: "Some findings since 1976 have added nuance to gene-centric evolution. The framework is still essential.",
    rating: 5,
  },
  {
    id: 75, title: "Thinking in Systems", author: "Donella Meadows", year: 2008,
    category: "Science",
    soul: "Most problems are systems problems, not people problems. The system produces its behavior regardless of who's in it.",
    forWho: "People trying to change organizations, policies, or persistent patterns.",
    lessons: [
      "Feedback loops: reinforcing loops amplify change (compound interest). Balancing loops resist change (thermostat). Understanding which type is running a system explains a lot.",
      "Stocks and flows: a stock is what you have (water in a tub). Flows fill or drain it. Most policies try to change flows; stocks take time to change.",
      "Leverage points: where small changes produce big effects. Counter-intuitively, the most powerful leverage points are the hardest to change (paradigms, goals of the system).",
      "Policy resistance: you push on a system, it pushes back. Unintended consequences are the rule.",
    ],
    caveat: "Some readers find the systems diagramming style dry. Push through. The concepts are essential.",
    rating: 5,
  },
  {
    id: 76, title: "Gödel, Escher, Bach", author: "Douglas Hofstadter", year: 1979,
    category: "Science",
    soul: "Self-reference, recursion, and consciousness explored through math, music, and art.",
    forWho: "People comfortable with complexity who want their mind bent in a beautiful direction.",
    lessons: [
      "Strange loops: self-referential systems create unexpected properties. Gödel's incompleteness theorem shows that any sufficiently powerful mathematical system can't prove its own consistency.",
      "Consciousness may emerge from the same kind of strange loop: a system modeling itself.",
      "Formal systems have limits. Meaning often lives outside the system that generates it.",
    ],
    caveat: "Demanding. 800 pages. One of the most rewarding reads in nonfiction if you're willing.",
    rating: 5,
  },
  {
    id: 77, title: "The Gene", author: "Siddhartha Mukherjee", year: 2016,
    category: "Science",
    soul: "The history of genetics from Mendel to CRISPR, and what it means for what we are.",
    forWho: "Anyone curious about identity, heredity, and the future of human biology.",
    lessons: [
      "Genes don't deterministically control behavior; they interact with environment, chance, and other genes. The 'gene for' framing is almost always wrong.",
      "CRISPR changes everything ethically. For the first time, we can edit the germline with precision. The question of who decides is urgent.",
      "Mental illness has genetic components that were stigmatized as moral failing for centuries. Understanding the biology doesn't eliminate stigma automatically, but it helps.",
    ],
    caveat: "Long but beautifully written. Mukherjee writes science like a novelist.",
    rating: 5,
  },
  {
    id: 78, title: "The Righteous Mind", author: "Jonathan Haidt", year: 2012,
    category: "Science",
    soul: "People's moral judgments are made by an intuitive elephant and rationalized by a rational rider. And different people have very different moral foundations.",
    forWho: "Anyone trying to understand political and moral disagreement.",
    lessons: [
      "Moral reasoning is mostly post-hoc rationalization of intuitive judgments. You feel first, then you construct reasons.",
      "Six moral foundations: care/harm, fairness/cheating, loyalty/betrayal, authority/subversion, sanctity/degradation, liberty/oppression. Liberals use mostly the first two. Conservatives use all six.",
      "You can't change someone's moral intuitions with arguments. You have to make them feel differently first.",
    ],
    caveat: "Has been critiqued for some oversimplification of political psychology. Still the best single framework for understanding moral disagreement.",
    rating: 5,
  },
  {
    id: 79, title: "Factfulness", author: "Hans Rosling", year: 2018,
    category: "Science",
    soul: "The world is better than you think, and your worldview is systematically wrong about almost every measurable indicator of human progress.",
    forWho: "Anyone who consumes news and has absorbed a pessimistic worldview as a result.",
    lessons: [
      "The gap instinct: rich vs. poor is a binary. Reality is a spectrum. Most of humanity lives in the middle. The poorest billion are not where they were 50 years ago.",
      "Most development metrics (life expectancy, child mortality, literacy, extreme poverty) have been improving for decades. News doesn't cover steady improvement. It covers events.",
      "The negativity instinct: bad news is salient. Good slow progress is invisible. Your brain was wired for threat, not trend.",
    ],
    caveat: "Written just before COVID. Some of his optimism on specific governments has aged poorly. The statistical argument stands.",
    rating: 5,
  },
  {
    id: 80, title: "The Emperor of All Maladies", author: "Siddhartha Mukherjee", year: 2010,
    category: "Science",
    soul: "A biography of cancer: its history, its biology, our attempts to kill it, and what those attempts reveal about medicine and human nature.",
    forWho: "Anyone who's been touched by cancer. Anyone interested in medicine, science, or the relationship between knowledge and practice.",
    lessons: [
      "Cancer is not a foreign invader. It's us, with the brakes removed. The same mechanisms that let cells grow, adapt, and survive are the ones cancer hijacks.",
      "The War on Cancer promised a cure by 1975. The metaphor of war misled because cancer isn't one disease. It's a thousand diseases that share a feature.",
      "Clinical trials matter more than intuition. Radical mastectomies were performed for decades before trials showed they weren't better than less disfiguring surgery. Medicine is slow to abandon what's established.",
    ],
    caveat: "Long. Beautifully written. Mukherjee won the Pulitzer for it.",
    rating: 5,
  },

  // ─── CREATIVITY & ART ────────────────────────────────────────────────
  {
    id: 81, title: "The Artist's Way", author: "Julia Cameron", year: 1992,
    category: "Creativity",
    soul: "Creativity is a spiritual practice. Most creative blocks are injuries from people who told you your art didn't matter.",
    forWho: "Blocked creatives. Anyone who abandoned a creative life.",
    lessons: [
      "Morning pages: 3 handwritten pages every morning, unedited, unread. Not to produce; to clear. You drain the noise and get to what's underneath.",
      "The artist date: take your inner child on a solo excursion once a week. Feed the well. You can't draw from an empty bucket.",
      "Creative blocks are almost always fear. Fear of judgment, of failure, of exposure. Moving through them requires action before readiness.",
    ],
    caveat: "Spiritual framework not everyone will resonate with. Skip the theology if it's not yours. The exercises still work.",
    rating: 4,
  },
  {
    id: 82, title: "Bird by Bird", author: "Anne Lamott", year: 1994,
    category: "Creativity",
    soul: "The best writing advice book ever written. About writing and about everything writing is really about.",
    forWho: "Writers at any level. Anyone who wants to make something.",
    lessons: [
      "Shitty first drafts: you have to write the terrible version before the good one. Perfectionism before the draft is procrastination in disguise.",
      "Bird by bird: overwhelmed by the size of the project, write about just this part, then the next. One inch picture frame. The scope will not get smaller by worrying.",
      "Radio station KFKD: the voice in your head that broadcasts self-criticism and grandiosity at the same time, left speaker and right speaker. Acknowledge it. Don't believe it.",
    ],
    caveat: "Reads like a good friend who happens to be a genius. One of the most re-readable books in this list.",
    rating: 5,
  },
  {
    id: 83, title: "On Writing", author: "Stephen King", year: 2000,
    category: "Creativity",
    soul: "Half memoir, half craft manual. How to become a writer from someone who became one despite everything.",
    forWho: "Writers. People who want to understand what serious creative practice looks like.",
    lessons: [
      "Read a lot. Write a lot. That's the whole program.",
      "Don't use passive voice or adverbs habitually. 'He said' beats 'he said confidently.' The adverb is a crutch for weak verbs.",
      "The toolbox: vocabulary on top, grammar and style next, then the elements of form. You build it over years. It always needs more tools.",
      "Write for one specific person. King writes for his wife. One real reader imagined clearly beats a vague mass audience.",
    ],
    caveat: "Specific to fiction writing in parts. The principles generalize.",
    rating: 5,
  },
  {
    id: 84, title: "Steal Like an Artist", author: "Austin Kleon", year: 2012,
    category: "Creativity",
    soul: "All creative work builds on what came before. The question is whether you steal well.",
    forWho: "Creatives who feel guilty about being influenced or worried about originality.",
    lessons: [
      "Every artist transforms what they absorbed. Good artists copy; great artists steal (transform). The difference is that stealing makes it yours.",
      "You are the sum of your influences. Curate them deliberately. You can choose who you want to become by choosing whose work you consume.",
      "Side projects and hobbies feed the main work. Having two things going means each one gets your best thinking, not your exhausted thinking.",
    ],
    caveat: "Short, illustrated. A quick read but genuinely liberating for blocked creatives.",
    rating: 4,
  },
  {
    id: 85, title: "The Creative Act", author: "Rick Rubin", year: 2023,
    category: "Creativity",
    soul: "Creativity is closer to listening than doing. The work comes through you; it doesn't originate in you.",
    forWho: "Anyone who makes things. Artists, writers, musicians, designers, entrepreneurs.",
    lessons: [
      "Beginner's mind: the most dangerous thing a creator can have is expertise. Expertise builds filters. Great work often requires bypassing what you know.",
      "The work tells you what it needs. The job is to be sensitive enough to hear it, not impose a predetermined vision on it.",
      "Completion is a skill. Perfectionism is often fear of completion disguised as quality control. Ship.",
    ],
    caveat: "Meditative, almost mystical in tone. More poetry than instruction. Some people love this; some find it frustrating.",
    rating: 4,
  },
  {
    id: 86, title: "Big Magic", author: "Elizabeth Gilbert", year: 2015,
    category: "Creativity",
    soul: "Ideas are alive. They come looking for a collaborator. If you don't take them up, they'll move on to someone who will.",
    forWho: "People who want to live a creative life but are afraid.",
    lessons: [
      "Fear is real and constant. It doesn't go away. You bring it along, let it ride in the back seat, but don't let it drive.",
      "Entitlement vs. devotion: entitled creators think the world owes them recognition for their work. Devoted creators make the work because the work matters, regardless of reception.",
      "Trickster energy: creativity requires a sense of lightness and play, not solemnity and suffering. Tortured artist is a myth and a bad one.",
    ],
    caveat: "Very Gilbert in voice. Either resonates or doesn't. The substance is good regardless.",
    rating: 4,
  },
  {
    id: 87, title: "The Courage to Create", author: "Rollo May", year: 1975,
    category: "Creativity",
    soul: "Creating something requires confronting anxiety. The anxiety is the signal you're encountering what matters.",
    forWho: "Creatives who freeze, intellectualize, or overthink.",
    lessons: [
      "Anxiety accompanies genuine creativity because real creativity risks something. If you're not anxious, you're probably not making anything real.",
      "Encounter: creativity is an intense encounter with the world, the idea, the material. It requires full presence.",
      "Courage is not the absence of fear; it's action in the presence of it. Every creative act requires it.",
    ],
    caveat: "Academic, written by a psychotherapist. But accessible and warm.",
    rating: 4,
  },
  {
    id: 88, title: "Creativity, Inc.", author: "Ed Catmull", year: 2014,
    category: "Creativity",
    soul: "Inside Pixar: how you build and protect a culture that consistently makes things people love.",
    forWho: "Leaders, creative directors, anyone managing a team that makes things.",
    lessons: [
      "All Pixar movies start ugly. The early versions are always bad. The company's job is to keep iterating without losing heart.",
      "Candor is the foundation. Pixar's Braintrust gives honest notes with no authority attached. Feedback has to be clean of power dynamics.",
      "Fear kills creativity. People won't bring problems forward if they'll be punished for surfacing them. Psychological safety is not soft; it's structural.",
    ],
    caveat: "Some of the Steve Jobs anecdotes read carefully. Catmull is honest about his own blind spots though.",
    rating: 5,
  },
  {
    id: 89, title: "The Timeless Way of Building", author: "Christopher Alexander", year: 1979,
    category: "Creativity",
    soul: "The best buildings and towns have a 'quality without a name' that emerges from patterns aligned with human life.",
    forWho: "Designers, architects, anyone interested in what makes environments feel alive.",
    lessons: [
      "The quality without a name: aliveness, wholeness, freedom from inner contradiction. You know it when you feel it. Alexander tries to give it structure.",
      "Patterns: successful designs recur because they solve real human problems. Learning the language of patterns lets you compose good environments.",
      "A building grows from within, from what people need, not from imposed aesthetic vision. Good design is discovered, not invented.",
    ],
    caveat: "Specific to architecture and urban design. The philosophy generalizes to any design problem.",
    rating: 4,
  },
  {
    id: 90, title: "Ways of Seeing", author: "John Berger", year: 1972,
    category: "Creativity",
    soul: "How we look at art, especially women and property, is political and always has been.",
    forWho: "Anyone interested in art, culture, or how visual media constructs power.",
    lessons: [
      "How art is seen is partly determined by who reproduces it and who profits from that reproduction. Context changes meaning.",
      "The tradition of the nude in Western art depicts women as passive objects of the male gaze, constructed for a spectator presumed to be male.",
      "Publicity images (ads) borrowed the language of oil painting to colonize desire. They make you feel lacking so you'll buy.",
    ],
    caveat: "Written in the 1970s alongside a BBC series. Some of the analysis is dated in its certainty. Still sharp.",
    rating: 4,
  },

  // ─── SPIRITUALITY & MEANING ───────────────────────────────────────────
  {
    id: 91, title: "The Bhagavad Gita", author: "Unknown", year: -500,
    category: "Spirituality",
    soul: "On a battlefield between two families, a warrior gets paralyzed by moral doubt, and a god teaches him the nature of duty, action, and the self.",
    forWho: "Anyone facing a choice where every option feels wrong. Anyone questioning what they owe to their role vs. themselves.",
    lessons: [
      "Do your duty without attachment to results. Act rightly and let outcomes be what they will. The clinging to result is what distorts action.",
      "The self is not the body or the mind. It's the witness behind them. Knowing this changes how you relate to pleasure, pain, success, and failure.",
      "Three paths to the divine: knowledge (jnana), devotion (bhakti), selfless action (karma yoga). Choose the one that fits your nature.",
    ],
    caveat: "Different translations give very different reads. The Eknath Easwaran translation is accessible and reliable.",
    rating: 5,
  },
  {
    id: 92, title: "The Tao Te Ching", author: "Laozi", year: -400,
    category: "Spirituality",
    soul: "81 short poems about how the world works and how to live in harmony with it.",
    forWho: "Everyone. Read it slowly and often.",
    lessons: [
      "The Tao that can be named is not the eternal Tao. The most fundamental reality can't be captured in language. Live with that mystery.",
      "Wu wei: effortless action, not doing nothing but doing only what is needed. Water carves rock not by force but by consistency.",
      "Yield and overcome. The flexible survives. The rigid breaks.",
      "The sage leads by not leading. Teaching without words. Accomplishing without claiming credit.",
    ],
    caveat: "80-odd short passages. Every translation is different. Stephen Mitchell's version is beautiful. Ursula K. Le Guin's is fierce.",
    rating: 5,
  },
  {
    id: 93, title: "The Power of Myth", author: "Joseph Campbell with Bill Moyers", year: 1988,
    category: "Spirituality",
    soul: "Myths are not outdated stories. They're the language the psyche uses to communicate with itself.",
    forWho: "Anyone searching for meaning, purpose, or a sense of connection to something larger.",
    lessons: [
      "The Hero's Journey: separation, initiation, return. Every culture tells this story because it maps something universal about psychological growth.",
      "'Follow your bliss': not hedonism but finding what you love so deeply that you'd do it for nothing. Then do it. The universe opens paths for people who follow this.",
      "Myths aren't literal. Reading them literally is like eating the menu. The meaning is not the story; it's what the story points to.",
    ],
    caveat: "Conversation format, accessible. Campbell's scholarship has been critiqued for oversimplification. The concepts are still alive.",
    rating: 5,
  },
  {
    id: 94, title: "The Prophet", author: "Kahlil Gibran", year: 1923,
    category: "Spirituality",
    soul: "A prophet about to set sail is asked by the townspeople to speak on love, work, pain, and death. He does.",
    forWho: "Anyone who wants poetry that actually says something.",
    lessons: [
      "On children: 'Your children are not your children. They are the sons and daughters of Life's longing for itself.' You can house their bodies, not their souls.",
      "On work: work is love made visible. Work done without love is hollow even if profitable.",
      "On love: 'Love one another, but make not a bond of love: Let it rather be a moving sea between the shores of your souls.'",
    ],
    caveat: "Poetry, not argument. Read it for the feeling, not the information.",
    rating: 4,
  },
  {
    id: 95, title: "The Perennial Philosophy", author: "Aldous Huxley", year: 1945,
    category: "Spirituality",
    soul: "Every major mystical tradition says roughly the same thing. Here's what that thing is.",
    forWho: "People exploring spirituality across traditions.",
    lessons: [
      "The divine ground: beneath individual consciousness is an impersonal Absolute. Mystics of every religion describe something structurally similar.",
      "The goal of spiritual practice is to thin the membrane between the individual self and the ground. This is not about belief; it's about direct experience.",
      "Attachment to self-concept is the primary obstacle in every tradition. Ego is the lock.",
    ],
    caveat: "Huxley curated texts. Dense and rich. Better as a reference than a cover-to-cover read.",
    rating: 4,
  },
  {
    id: 96, title: "When Breath Becomes Air", author: "Paul Kalanithi", year: 2016,
    category: "Spirituality",
    soul: "A neurosurgeon diagnosed with terminal lung cancer at 36 writes about what makes life worth living.",
    forWho: "Everyone. Especially people who've been too busy to ask the big questions.",
    lessons: [
      "Medicine failed to answer the questions that brought Kalanithi to it: the relationship between the brain and the self, the meaning of a life at its end.",
      "When you're dying, the question becomes not 'what does the future hold?' but 'what is worth doing now?'",
      "Meaning doesn't require survival. A meaningful life cut short was still meaningful.",
    ],
    caveat: "Unfinished; he died before completing it. The book ends mid-thought. That's the point.",
    rating: 5,
  },
  {
    id: 97, title: "The Road Less Traveled", author: "M. Scott Peck", year: 1978,
    category: "Spirituality",
    soul: "Life is hard. The willingness to face and work through that difficulty is the foundation of mental and spiritual health.",
    forWho: "People who want their psychological and spiritual growth integrated.",
    lessons: [
      "Discipline has four tools: delaying gratification, accepting responsibility, dedication to truth, and balancing. These are not naturally learned; they're taught and cultivated.",
      "Love is not a feeling. It's an act of will: the extension of oneself for the growth of another.",
      "Grace: there are forces at work in life that exceed what our will and intelligence explain. Staying open to that is wisdom.",
    ],
    caveat: "Christian-inflected spirituality in the second half. Skip or absorb depending on your orientation.",
    rating: 4,
  },
  {
    id: 98, title: "A New Earth", author: "Eckhart Tolle", year: 2005,
    category: "Spirituality",
    soul: "The ego is a dysfunctional structure of thinking that mistakes itself for who you are. Seeing through it is the beginning of something better.",
    forWho: "People who've read The Power of Now and want to go deeper.",
    lessons: [
      "Ego roles: complaining, reactivity, wanting to be right, needing to win. The ego uses these to maintain its sense of existence. Recognizing the ego in action weakens its grip.",
      "Pain body: accumulated emotional pain that lives in the body and periodically hijacks your thinking. It gets activated and then runs your responses.",
      "Presence dissolves the pain body. You can't fight it; you can only be aware of it.",
    ],
    caveat: "Oprah endorsed it, which gave it a larger audience than its depth serves well. Read it seriously or not at all.",
    rating: 3,
  },
  {
    id: 99, title: "The Varieties of Religious Experience", author: "William James", year: 1902,
    category: "Spirituality",
    soul: "A psychologist surveys mystical experience across religions and argues it's real even if its metaphysics is uncertain.",
    forWho: "People who've had transcendent experiences and don't know what to do with them.",
    lessons: [
      "Mystical experiences share four qualities: ineffability (can't be fully described), noetic quality (feel like genuine knowledge), transiency (don't last), and passivity (feel like receiving, not doing).",
      "The pragmatic test: beliefs that make your life better and expand your capacities are, in a meaningful sense, true for you, regardless of metaphysical status.",
      "Religion is primarily about individual transformation, not doctrine. The doctrine is the wrapper.",
    ],
    caveat: "Written in 1902. Still the most rigorous treatment of the subject.",
    rating: 5,
  },
  {
    id: 100, title: "Siddhartha", author: "Hermann Hesse", year: 1922,
    category: "Spirituality",
    soul: "A young man's search for enlightenment, across teachers and lovers and failure, until he finds it in the least expected place.",
    forWho: "Seekers. People at the beginning or middle of a spiritual search.",
    lessons: [
      "No teacher can give you enlightenment. They can point. You have to walk.",
      "The river knows everything. Everything flows. The present is the only moment that exists, and it contains all time.",
      "Experience is the teacher. Siddhartha leaves Gotama Buddha because he needs to live, not because the Buddha is wrong.",
    ],
    caveat: "Novel. Short. Read it in one sitting.",
    rating: 5,
  },

  // ─── HEALTH & THE BODY ────────────────────────────────────────────────
  {
    id: 101, title: "Why We Sleep", author: "Matthew Walker", year: 2017,
    category: "Health",
    soul: "Sleep is the most powerful thing you can do for your body and brain. You're probably doing it wrong.",
    forWho: "Everyone who owns a body.",
    lessons: [
      "Sleep deprivation below 7 hours impairs cognition, immune function, metabolic health, emotional regulation, and long-term cancer and Alzheimer's risk. Not gradually. Significantly.",
      "The brain during REM sleep consolidates memories, processes emotion, and makes creative connections. Cutting sleep cuts these processes.",
      "Caffeine blocks adenosine (the chemical that creates sleep pressure) but doesn't remove it. The debt accumulates. It catches you.",
      "Temperature: your core body temperature needs to drop 2-3 degrees to fall asleep. Cool room (around 65-68°F) accelerates sleep onset.",
    ],
    caveat: "Walker has been critiqued for exaggerating some claims. Some of the risk statistics are overstated. The core case for sleep is still solid.",
    rating: 4,
  },
  {
    id: 102, title: "Outlive", author: "Peter Attia", year: 2023,
    category: "Health",
    soul: "Medicine 3.0: shift from treating disease to preventing it, 20 years in advance, optimizing for both lifespan and healthspan.",
    forWho: "Anyone who wants to be healthy at 70 and 80, not just alive.",
    lessons: [
      "The four horsemen: cardiovascular disease, cancer, metabolic dysfunction, neurodegeneration. Addressing them requires different strategies and needs to start decades before they appear.",
      "Zone 2 cardio (conversational pace, 3-4 hours/week) is the most underrated intervention for metabolic health and longevity.",
      "VO2 max is the strongest predictor of all-cause mortality in the data. Raise it.",
      "Muscle mass and strength are critically protective in aging. Sarcopenia (muscle loss) is a silent killer. Resistance training in your 30s and 40s is an investment.",
    ],
    caveat: "Attia acknowledges the evidence base for longevity interventions is weak by conventional RCT standards. He argues the wait-for-proof approach will leave you too old to benefit.",
    rating: 5,
  },
  {
    id: 103, title: "The Obesity Code", author: "Jason Fung", year: 2016,
    category: "Health",
    soul: "Obesity is a hormonal problem, primarily insulin, not a calories-in/calories-out math problem.",
    forWho: "Anyone struggling with weight who's tried and failed with conventional advice.",
    lessons: [
      "Insulin resistance is the key: chronically elevated insulin signals fat cells to store. Insulin is elevated by frequent eating, refined carbohydrates, and sugar.",
      "Fasting lowers insulin more effectively than caloric restriction while preserving metabolic rate. The body adapts to chronic caloric restriction by lowering metabolism.",
      "The set point: the body defends a weight and adjusts metabolic rate to return to it. You have to change the hormonal environment, not just the calorie count.",
    ],
    caveat: "Fung's claims about insulin-centric obesity are contested in the nutrition science community. The fasting research is solid.",
    rating: 4,
  },
  {
    id: 104, title: "Born to Run", author: "Christopher McDougall", year: 2009,
    category: "Health",
    soul: "Humans evolved to run long distances. Our bodies are built for it. Modern running shoes may be the problem.",
    forWho: "Runners, especially those with chronic injuries.",
    lessons: [
      "The Tarahumara run hundreds of miles in thin sandals with apparent ease and joy. Their running form is radically different from what modern shoes encourage.",
      "Heel striking (which cushioned shoes enable) sends impact force up the leg. Midfoot striking (which thin shoes require) redirects it.",
      "Running is supposed to feel easy at easy paces. Most modern runners are chronically over-racing and under-recovering.",
    ],
    caveat: "Part adventure story, part manifesto. The barefoot running movement it launched has since been nuanced by more research.",
    rating: 4,
  },
  {
    id: 105, title: "Breath", author: "James Nestor", year: 2020,
    category: "Health",
    soul: "Most people breathe wrong. Chronic mouth breathing, hyperventilation, and shallow breathing cause or worsen an enormous range of health problems.",
    forWho: "Anyone who breathes (everyone), especially those with sleep issues, anxiety, or chronic congestion.",
    lessons: [
      "Nasal breathing filters, warms, and humidifies air, releases nitric oxide (a vasodilator), and regulates breathing rate. Mouth breathing does none of this.",
      "Slow down your breathing. 5.5-second inhale, 5.5-second exhale, roughly 5.5 breaths per minute. This resonance frequency breathing has measurably positive effects on HRV, blood pressure, and focus.",
      "CO2 tolerance: most breathing problems are caused by breathing too much, not too little. Paradoxically, tolerating higher CO2 levels improves oxygen delivery.",
    ],
    caveat: "Some claims are speculative. The nasal breathing research is solid.",
    rating: 4,
  },
  {
    id: 106, title: "The Longevity Diet", author: "Valter Longo", year: 2018,
    category: "Health",
    soul: "Fasting-mimicking diets and specific eating patterns extend healthspan based on decades of laboratory and epidemiological research.",
    forWho: "People interested in longevity through dietary intervention.",
    lessons: [
      "mTOR and longevity: mTOR is the growth pathway. When it's on, you grow and build. When it's off (fasting), you repair and clean up cellular damage. Alternating is the key.",
      "Plant-based diet with periodic fasting: the centenarian populations Longo studied in the Blue Zones eat mostly plants, fish occasionally, and have periods of natural food restriction.",
    ],
    caveat: "Some of his dietary recommendations are conservative. The fasting research is more compelling than the specific diet prescriptions.",
    rating: 4,
  },
  {
    id: 107, title: "In Defense of Food", author: "Michael Pollan", year: 2008,
    category: "Health",
    soul: "Eat food. Not too much. Mostly plants. Seven words that contain almost all the nutritional advice you need.",
    forWho: "People confused by conflicting nutrition advice.",
    lessons: [
      "'Eat food': real food, not processed food-like products. If your great-grandmother wouldn't recognize it, be suspicious.",
      "Nutritionism is the error of reducing food to its nutrients. We eat food, not nutrients. The interaction of food components is more complex than we can measure.",
      "Eat slowly, at a table, with other people. How you eat matters as much as what.",
    ],
    caveat: "Some nutrition science has advanced since 2008. The food quality argument stands.",
    rating: 5,
  },
  {
    id: 108, title: "The Circadian Code", author: "Satchin Panda", year: 2019,
    category: "Health",
    soul: "Your body has a time-keeping system that runs almost every biological process. Eating, sleeping, and light at the wrong times breaks it.",
    forWho: "Anyone interested in metabolic health, sleep, or cancer prevention.",
    lessons: [
      "Time-Restricted Eating (TRE): eating within a 10-hour window (say 8am to 6pm) aligns eating with the body's metabolic rhythms. Most of the research happens without caloric restriction.",
      "Light is the master synchronizer. Morning bright light is critical. Blue light at night desynchronizes the clock.",
      "Every organ has its own circadian clock synced to the master clock in the brain. Desynchronization (shift work, late eating, night light) is implicated in metabolic disease, cancer, and cognitive decline.",
    ],
    caveat: "TRE research is still early in humans. Animal data is compelling. Human RCTs are growing.",
    rating: 4,
  },
  {
    id: 109, title: "Spark", author: "John Ratey", year: 2008,
    category: "Health",
    soul: "Exercise is not just for your body. It is the single most powerful tool for optimizing brain function.",
    forWho: "Anyone with a brain they'd like to protect.",
    lessons: [
      "Exercise increases BDNF (brain-derived neurotrophic factor), essentially fertilizer for brain cells. It's what makes aerobic exercise so powerfully protective against depression and cognitive decline.",
      "Aerobic exercise before learning improves retention. Multiple studies show a 20-minute run before school improves academic performance measurably.",
      "Exercise is as effective as medication for mild to moderate depression in multiple RCTs. And the side effects are positive.",
    ],
    caveat: "Occasional oversimplification in the mechanism explanations. The research base is solid.",
    rating: 5,
  },
  {
    id: 110, title: "How Not to Die", author: "Michael Greger", year: 2015,
    category: "Health",
    soul: "The 15 leading causes of premature death and what the science says about preventing them through diet.",
    forWho: "People who want to understand the dietary research on longevity diseases.",
    lessons: [
      "Whole-food plant-based eating has the most consistent evidence for reducing cardiovascular disease, type 2 diabetes, and certain cancers.",
      "Daily dozen: a practical checklist of foods associated with longevity outcomes: beans, berries, other fruits, cruciferous vegetables, greens, other vegetables, flaxseeds, nuts, spices, whole grains, beverages, exercise.",
    ],
    caveat: "Greger is an activist for plant-based eating and cherry-picks some evidence. The peer-reviewed citations are real; the interpretation is sometimes biased.",
    rating: 3,
  },

  // ─── ECONOMICS & SOCIETY ────────────────────────────────────────────
  {
    id: 111, title: "The Wealth of Nations", author: "Adam Smith", year: 1776,
    category: "Economics",
    soul: "The first rigorous account of how free markets work and why the division of labor produces prosperity.",
    forWho: "Anyone who wants to understand capitalism from its first principles.",
    lessons: [
      "Division of labor: a pin factory with 10 workers each doing one task produces vastly more than 10 workers each making whole pins. Specialization is the engine of growth.",
      "The invisible hand: individuals pursuing self-interest in competitive markets produce outcomes that benefit society, not because they intend to but because the system channels their effort that way.",
      "Smith was not a libertarian. He warned against monopolies, supported public goods, and noted that employers always collude against workers.",
    ],
    caveat: "Long and dated in parts. Read chapters 1-3 of Book 1 first. The rest selectively.",
    rating: 4,
  },
  {
    id: 112, title: "Freakonomics", author: "Steven Levitt & Stephen Dubner", year: 2005,
    category: "Economics",
    soul: "Economics is a tool for finding the hidden logic in human behavior, including behavior that looks irrational, immoral, or mysterious.",
    forWho: "People who want to think more rigorously about how incentives actually work.",
    lessons: [
      "Incentives are the foundation of modern life. Financial, social, and moral incentives. Understanding which kind is driving behavior explains almost everything.",
      "Correlation is not causation. Most conventional wisdom about causes is wrong. Sumo wrestlers and schoolteachers both cheat in similar ways.",
      "Information asymmetry: experts know more than clients and use that asymmetry to their advantage. Real estate agents, doctors, car dealers.",
    ],
    caveat: "Some findings haven't replicated well (especially the abortion/crime link). Treat it as a way of thinking, not a set of facts.",
    rating: 4,
  },
  {
    id: 113, title: "The Communist Manifesto", author: "Marx & Engels", year: 1848,
    category: "Economics",
    soul: "The most influential political pamphlet in history: a diagnosis of capitalism's contradictions and a call for workers to seize power.",
    forWho: "Anyone who wants to understand the ideological forces of the last 200 years.",
    lessons: [
      "History is class struggle. Every historical period is defined by the conflict between the class that owns the means of production and the class that provides the labor.",
      "Capitalism contains the seeds of its own destruction: it creates the proletariat, concentrates wealth, creates crisis, and generates the political force that will overthrow it.",
      "The Communist Manifesto's actual policy demands (progressive income tax, public education, central banking) are largely in place in liberal democracies.",
    ],
    caveat: "A political document, not an academic analysis. The descriptive parts are sharper than the prescriptive.",
    rating: 4,
  },
  {
    id: 114, title: "Capital in the Twenty-First Century", author: "Thomas Piketty", year: 2013,
    category: "Economics",
    soul: "When the return on capital exceeds economic growth, inequality increases automatically. This is the normal condition of capitalism.",
    forWho: "People who want to understand rising inequality rigorously.",
    lessons: [
      "r > g: when the rate of return on capital (r) exceeds growth rate (g), capital concentrates. The 20th century was an exception due to wars and policy. We're returning to the norm.",
      "Inherited wealth will increasingly dominate over earned income. The 21st century will look more like the 19th century than the 20th.",
    ],
    caveat: "The data has been questioned. Piketty's policy prescriptions (global wealth tax) are politically unrealistic. The diagnosis is still important.",
    rating: 4,
  },
  {
    id: 115, title: "Thinking Strategically", author: "Avinash Dixit & Barry Nalebuff", year: 1991,
    category: "Economics",
    soul: "Game theory for real life: how to think through any situation where others' choices affect you and yours affect them.",
    forWho: "Anyone who negotiates, competes, collaborates, or makes decisions that involve other rational agents.",
    lessons: [
      "Strategic thinking means thinking forward and reasoning backward. What will they do in response to what I do? What should I do now given that anticipated response?",
      "First mover advantage vs. second mover advantage: sometimes it pays to commit first (credibility, preemption). Sometimes it pays to wait (let others reveal information).",
      "Commitment devices: if you want to credibly threaten something, you have to make it impossible to back down. Burning bridges is sometimes the optimal strategy.",
    ],
    caveat: "Academic origin, accessible execution. Examples from the 80s and 90s but the game theory is timeless.",
    rating: 4,
  },
  {
    id: 116, title: "The Shock Doctrine", author: "Naomi Klein", year: 2007,
    category: "Economics",
    soul: "Major policy changes that benefit corporations typically happen after disasters, when the public is too shocked to resist.",
    forWho: "People who want to understand the political economy of crisis.",
    lessons: [
      "Disaster capitalism: wars, natural disasters, and economic crises create political windows where normal democratic resistance is suspended and radical restructuring happens.",
      "Chile 1973, Iraq 2003, Katrina 2005: the pattern repeats. Privatization, deregulation, and cutting social programs happen fastest after disasters.",
    ],
    caveat: "Klein has a clear political agenda. The historical case studies are mostly solid. The grand theory oversimplifies some complex events.",
    rating: 3,
  },
  {
    id: 117, title: "Poor Economics", author: "Abhijit Banerjee & Esther Duflo", year: 2011,
    category: "Economics",
    soul: "What we know about poverty from randomized controlled trials beats what we know from grand theories on both the left and the right.",
    forWho: "People who care about poverty and want to understand what actually helps.",
    lessons: [
      "The poor are not lazy, irrational, or helpless. They face extraordinary constraints and make rational decisions within those constraints.",
      "Small, specific, behavioral interventions often work better than large structural programs. Defaults, reminders, social pressure, and commitment devices.",
      "What works depends entirely on context. A policy that succeeds in Kenya may fail in India. Randomized trials tell us what works here, now, for these people.",
    ],
    caveat: "Nobel-prize winning economics. Dense in parts. Rewarding.",
    rating: 5,
  },
  {
    id: 118, title: "The Bottom Billion", author: "Paul Collier", year: 2007,
    category: "Economics",
    soul: "A billion people are trapped in countries that have fallen behind the rest of the developing world. Here's why.",
    forWho: "People who want to understand the specific traps that keep the poorest countries poor.",
    lessons: [
      "Four traps: the conflict trap, the natural resource trap, the landlocked trap, and the bad governance trap. Countries that fall into one often fall into others.",
      "Aid is neither the solution (Jeffrey Sachs) nor the problem (Dambisa Moyo). It's a minor factor. Governance, trade, and security matter far more.",
    ],
    caveat: "Some of Collier's policy recommendations (military intervention) are controversial. His diagnostic work is excellent.",
    rating: 4,
  },
  {
    id: 119, title: "The Wealth of Nations vs. The Theory of Moral Sentiments", author: "Adam Smith", year: 1759,
    category: "Economics",
    soul: "Smith's earlier book: sympathy (imaginative projection into another's position) is the basis of both morality and social order.",
    forWho: "People who think capitalism requires abandoning empathy. It was invented by someone who thought the opposite.",
    lessons: [
      "Sympathy is the mechanism of moral judgment. We imagine being observed by an 'impartial spectator' and moderate our behavior accordingly.",
      "Smith didn't think the market was about greed. He thought it was about the need for approval and fair exchange.",
    ],
    caveat: "Read this alongside Wealth of Nations. Most people who quote Smith have read neither.",
    rating: 4,
  },
  {
    id: 120, title: "Misbehaving", author: "Richard Thaler", year: 2015,
    category: "Economics",
    soul: "Behavioral economics: humans are not rational actors and the proof has implications for policy, finance, and daily life.",
    forWho: "People who want to understand why people (including themselves) make bad decisions systematically.",
    lessons: [
      "Mental accounting: people treat money differently depending on where it came from and what they've labeled it for. A windfall feels different from earned income even though money is fungible.",
      "Nudge theory: defaults are powerful. Organ donation opt-out (everyone is a donor unless they opt out) vs. opt-in produces drastically different rates without removing choice.",
      "Endowment effect: you value something more once you own it. This makes negotiation harder and loss aversion stronger.",
    ],
    caveat: "More rigorous than Malcolm Gladwell. Accessible and well-evidenced.",
    rating: 5,
  },
];

const CATEGORIES = ["All", ...new Set(BOOKS.map(b => b.category))];
const TOTAL_TARGET = 1000;

const CategoryColors = {
  Psychology: "#7C9EF8",
  Philosophy: "#B8A4E8",
  "Self-Development": "#7DD9C0",
  Business: "#F5A87D",
  Finance: "#F7D070",
  Relationships: "#F08080",
  History: "#9ECFED",
  Science: "#89D89E",
  Creativity: "#F4A7C3",
  Spirituality: "#C5A87F",
  Health: "#A8D8A8",
  Economics: "#B8C8D8",
};

export default function BooksVault() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedBook, setSelectedBook] = useState(null);
  const [expandedLesson, setExpandedLesson] = useState(null);
  const [animIn, setAnimIn] = useState(false);
  const overlayRef = useRef(null);

  useEffect(() => {
    if (selectedBook) {
      setAnimIn(false);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setAnimIn(true));
      });
      setExpandedLesson(null);
    }
  }, [selectedBook]);

  const filtered = useMemo(() => {
    return BOOKS.filter(b => {
      const matchCat = activeCategory === "All" || b.category === activeCategory;
      const matchSearch = !search || 
        b.title.toLowerCase().includes(search.toLowerCase()) ||
        b.author.toLowerCase().includes(search.toLowerCase()) ||
        b.soul.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [activeCategory, search]);

  const catColor = (cat) => CategoryColors[cat] || "#aaa";

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0a",
      color: "#e8e4dc",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      overflowX: "hidden",
    }}>
      {/* Header */}
      <div style={{
        borderBottom: "1px solid #1e1e1e",
        padding: "48px 32px 36px",
        background: "linear-gradient(180deg, #0d0d0d 0%, #0a0a0a 100%)",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 24, marginBottom: 6 }}>
            <h1 style={{
              fontSize: 13,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "#555",
              fontFamily: "system-ui, sans-serif",
              fontWeight: 400,
              margin: 0,
            }}>
              The Knowledge Vault
            </h1>
            <span style={{ color: "#2a2a2a", fontSize: 13 }}>|</span>
            <span style={{
              fontSize: 12,
              letterSpacing: "0.15em",
              color: "#333",
              fontFamily: "system-ui, sans-serif",
            }}>
              {BOOKS.length} of {TOTAL_TARGET} books
            </span>
          </div>
          <h2 style={{
            fontSize: "clamp(28px, 5vw, 52px)",
            fontWeight: 400,
            margin: "0 0 28px",
            lineHeight: 1.1,
            color: "#e8e4dc",
            letterSpacing: "-0.02em",
          }}>
            1,000 Books.<br />
            <span style={{ color: "#444" }}>Zero fluff.</span>
          </h2>

          {/* Search */}
          <div style={{ position: "relative", maxWidth: 500, marginBottom: 24 }}>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search titles, authors, ideas..."
              style={{
                width: "100%",
                background: "#111",
                border: "1px solid #222",
                borderRadius: 4,
                padding: "12px 16px",
                color: "#e8e4dc",
                fontFamily: "system-ui, sans-serif",
                fontSize: 14,
                outline: "none",
                boxSizing: "border-box",
              }}
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                style={{
                  position: "absolute", right: 12, top: "50%",
                  transform: "translateY(-50%)", background: "none",
                  border: "none", color: "#555", cursor: "pointer", fontSize: 18,
                }}
              >×</button>
            )}
          </div>

          {/* Category filters */}
          <div style={{
            display: "flex", gap: 8, flexWrap: "wrap",
          }}>
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: "6px 14px",
                  borderRadius: 2,
                  border: activeCategory === cat
                    ? `1px solid ${cat === "All" ? "#e8e4dc" : catColor(cat)}`
                    : "1px solid #1e1e1e",
                  background: activeCategory === cat
                    ? cat === "All" ? "#e8e4dc" : catColor(cat) + "22"
                    : "transparent",
                  color: activeCategory === cat
                    ? cat === "All" ? "#0a0a0a" : catColor(cat)
                    : "#444",
                  fontFamily: "system-ui, sans-serif",
                  fontSize: 12,
                  letterSpacing: "0.08em",
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Book Grid */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 32px 80px" }}>
        {filtered.length === 0 && (
          <div style={{ textAlign: "center", color: "#333", padding: "80px 0", fontFamily: "system-ui, sans-serif" }}>
            No books match your search.
          </div>
        )}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: 1,
        }}>
          {filtered.map((book, i) => (
            <BookCard
              key={book.id}
              book={book}
              onClick={() => setSelectedBook(book)}
              catColor={catColor(book.category)}
              delay={i < 20 ? i * 30 : 0}
            />
          ))}
        </div>

        {/* Coming soon teaser */}
        {BOOKS.length < TOTAL_TARGET && activeCategory === "All" && !search && (
          <div style={{
            marginTop: 48,
            padding: "48px 32px",
            border: "1px dashed #1e1e1e",
            textAlign: "center",
            color: "#333",
            fontFamily: "system-ui, sans-serif",
            fontSize: 13,
            letterSpacing: "0.05em",
          }}>
            <div style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 12, color: "#2a2a2a" }}>
              Expanding
            </div>
            {TOTAL_TARGET - BOOKS.length} more books loading across all categories.<br />
            <span style={{ color: "#222" }}>Fiction, memoir, science, war, nature, mathematics, and everything between.</span>
          </div>
        )}
      </div>

      {/* Book Detail Modal */}
      {selectedBook && (
        <BookModal
          book={selectedBook}
          onClose={() => setSelectedBook(null)}
          catColor={catColor(selectedBook.category)}
          animIn={animIn}
          expandedLesson={expandedLesson}
          setExpandedLesson={setExpandedLesson}
        />
      )}
    </div>
  );
}

function BookCard({ book, onClick, catColor, delay }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: "28px 24px",
        background: hovered ? "#0f0f0f" : "#0a0a0a",
        border: `1px solid ${hovered ? "#252525" : "#141414"}`,
        cursor: "pointer",
        transition: "all 0.2s",
        position: "relative",
        overflow: "hidden",
        animation: `fadeUp 0.4s ease both`,
        animationDelay: `${delay}ms`,
      }}
    >
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Category dot */}
      <div style={{
        display: "flex", alignItems: "center", gap: 8, marginBottom: 16,
      }}>
        <div style={{
          width: 6, height: 6, borderRadius: "50%",
          background: catColor, flexShrink: 0,
        }} />
        <span style={{
          fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase",
          color: "#444", fontFamily: "system-ui, sans-serif",
        }}>
          {book.category}
        </span>
        <span style={{ marginLeft: "auto", color: "#2a2a2a", fontSize: 11, fontFamily: "system-ui, sans-serif" }}>
          {book.year < 0 ? `${Math.abs(book.year)} BC` : book.year}
        </span>
      </div>

      <div style={{
        fontSize: 17, fontWeight: 400, marginBottom: 4, lineHeight: 1.3,
        color: hovered ? "#f0ece4" : "#e8e4dc",
        transition: "color 0.2s",
      }}>
        {book.title}
      </div>
      <div style={{
        fontSize: 12, color: "#555", fontFamily: "system-ui, sans-serif",
        marginBottom: 14, letterSpacing: "0.03em",
      }}>
        {book.author}
      </div>
      <div style={{
        fontSize: 13, color: "#666", lineHeight: 1.55,
        fontStyle: "italic",
        display: "-webkit-box",
        WebkitLineClamp: 2,
        WebkitBoxOrient: "vertical",
        overflow: "hidden",
      }}>
        "{book.soul}"
      </div>

      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0,
        height: 2, background: catColor,
        opacity: hovered ? 0.6 : 0,
        transition: "opacity 0.2s",
      }} />
    </div>
  );
}

function BookModal({ book, onClose, catColor, animIn, expandedLesson, setExpandedLesson }) {
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      style={{
        position: "fixed", inset: 0, zIndex: 100,
        background: "rgba(0,0,0,0.92)",
        display: "flex", alignItems: "flex-start", justifyContent: "center",
        padding: "24px 16px",
        overflowY: "auto",
        backdropFilter: "blur(4px)",
      }}
    >
      <div
        style={{
          background: "#0d0d0d",
          border: "1px solid #1e1e1e",
          maxWidth: 720,
          width: "100%",
          padding: "40px 40px 56px",
          position: "relative",
          opacity: animIn ? 1 : 0,
          transform: animIn ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 0.3s ease, transform 0.3s ease",
          marginTop: 24,
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute", top: 20, right: 20,
            background: "none", border: "none", color: "#444",
            cursor: "pointer", fontSize: 22, lineHeight: 1,
            padding: "4px 8px",
          }}
        >×</button>

        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
            <div style={{
              padding: "4px 12px",
              background: catColor + "18",
              border: `1px solid ${catColor}44`,
              borderRadius: 2,
              fontSize: 11,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: catColor,
              fontFamily: "system-ui, sans-serif",
            }}>
              {book.category}
            </div>
            <span style={{ color: "#333", fontSize: 12, fontFamily: "system-ui, sans-serif" }}>
              {book.year < 0 ? `${Math.abs(book.year)} BC` : book.year}
            </span>
          </div>

          <h2 style={{
            fontSize: "clamp(22px, 4vw, 34px)",
            fontWeight: 400,
            margin: "0 0 8px",
            letterSpacing: "-0.02em",
            lineHeight: 1.15,
          }}>
            {book.title}
          </h2>
          <div style={{
            fontSize: 14, color: "#666", fontFamily: "system-ui, sans-serif",
            marginBottom: 24,
          }}>
            {book.author}
          </div>

          {/* Soul sentence */}
          <div style={{
            borderLeft: `3px solid ${catColor}`,
            paddingLeft: 20,
            fontSize: 15,
            fontStyle: "italic",
            color: "#aaa",
            lineHeight: 1.6,
          }}>
            {book.soul}
          </div>
        </div>

        {/* Who it's for */}
        <div style={{
          background: "#111",
          border: "1px solid #1a1a1a",
          borderRadius: 2,
          padding: "14px 20px",
          marginBottom: 32,
          display: "flex",
          gap: 12,
          alignItems: "flex-start",
        }}>
          <span style={{ color: "#444", fontSize: 12, fontFamily: "system-ui, sans-serif", letterSpacing: "0.1em", textTransform: "uppercase", flexShrink: 0, paddingTop: 2 }}>
            For
          </span>
          <span style={{ color: "#888", fontSize: 14, fontFamily: "system-ui, sans-serif", lineHeight: 1.5 }}>
            {book.forWho}
          </span>
        </div>

        {/* Lessons */}
        <div style={{ marginBottom: 32 }}>
          <div style={{
            fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase",
            color: "#444", fontFamily: "system-ui, sans-serif", marginBottom: 16,
          }}>
            What to absorb
          </div>

          {book.lessons.map((lesson, i) => (
            <LessonItem
              key={i}
              lesson={lesson}
              index={i}
              catColor={catColor}
              expanded={expandedLesson === i}
              onToggle={() => setExpandedLesson(expandedLesson === i ? null : i)}
            />
          ))}
        </div>

        {/* Caveat */}
        {book.caveat && (
          <div style={{
            borderTop: "1px solid #181818",
            paddingTop: 20,
          }}>
            <span style={{
              fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase",
              color: "#444", fontFamily: "system-ui, sans-serif", marginRight: 12,
            }}>
              Honest note
            </span>
            <span style={{ fontSize: 13, color: "#555", fontFamily: "system-ui, sans-serif", lineHeight: 1.6 }}>
              {book.caveat}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

function LessonItem({ lesson, index, catColor, expanded, onToggle }) {
  const [hovered, setHovered] = useState(false);
  const preview = lesson.length > 120 ? lesson.slice(0, 120) + "..." : lesson;
  const needsExpand = lesson.length > 120;

  return (
    <div
      onClick={needsExpand ? onToggle : undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderTop: "1px solid #161616",
        padding: "16px 0",
        display: "flex",
        gap: 16,
        cursor: needsExpand ? "pointer" : "default",
      }}
    >
      <div style={{
        width: 22,
        height: 22,
        borderRadius: "50%",
        background: expanded ? catColor + "33" : "#141414",
        border: `1px solid ${expanded ? catColor + "66" : "#222"}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        transition: "all 0.2s",
        fontSize: 10,
        color: expanded ? catColor : "#444",
        fontFamily: "system-ui, sans-serif",
        marginTop: 2,
      }}>
        {index + 1}
      </div>
      <div style={{ flex: 1 }}>
        <p style={{
          margin: 0,
          fontSize: 14,
          lineHeight: 1.65,
          color: hovered || expanded ? "#ccc" : "#888",
          fontFamily: "system-ui, sans-serif",
          transition: "color 0.2s",
        }}>
          {expanded || !needsExpand ? lesson : preview}
        </p>
        {needsExpand && (
          <button style={{
            background: "none", border: "none", cursor: "pointer",
            fontSize: 11, color: catColor, marginTop: 6,
            fontFamily: "system-ui, sans-serif",
            letterSpacing: "0.05em",
            padding: 0,
            opacity: 0.7,
          }}>
            {expanded ? "show less" : "read more"}
          </button>
        )}
      </div>
    </div>
  );
}
