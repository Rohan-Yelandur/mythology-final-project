import './Summary.css';

function Summary({ scenarios, choices, onPlayAgain }) {
  let matches = 0;
  scenarios.forEach((scenario) => {
    if (choices[scenario.id] === scenario.poemChoice) {
      matches++;
    }
  });

  return (
    <section className="summary">
      <h2 className="summary-heading">Your Journey</h2>
      <p className="summary-score">
        You made the same choice as the story in {matches} of {scenarios.length} scenarios.
      </p>

      <p>
        The <em>Odyssey</em> claims that mortals bring suffering on themselves through their own choices, but it does not apply this rule equally. Because Odysseus is fated to return home, his mistakes cost him time and grief, but never his homecoming. Meanwhile his crew and others have no similar guarantee, and die even when their choices are reasonable or serve nostos.
      </p>
      <p>
        The <em>Odyssey</em> establishes its claim by speaking through the highest authority in ancient Greece: Zeus, king of the gods. He complains about mortals blaming gods when "they themselves increase it by folly" (Od. 1.32-35). The narrator backs him up, saying that Odysseus' crew died "for their own mistakes" (Od. 1.7). In "The <em>Odyssey</em> and Its Explorations," Michael Silk says Athena is "like Zeus and the poet–narrator, one of the main carriers of the poem's overt morality". This moral standard is not just the thoughts of individual characters, but a standard the poem presents as applying to everybody.
      </p>
      <p>
        Across the multitude of events showcased in the scenarios, the consequences of characters' actions are consistently uneven. Odysseus' crew are killed for rational actions or events outside their control, such as with the Laestrygonians and Scylla. Meanwhile, Odysseus ignores his crew, ignores the gods' warnings, and survives every time. At the Cyclops' cave, Odysseus gets warned twice and his bragging is still the thing that brings the curse that kills the crew. "The coherence of the poem's insistence on this moral lesson is impressive – and yet . . . 'No living soul did they honour.' Really? This is false, as we know from the case of the suitor Amphinomus" (Silk). Silk acknowledges that the claims about human folly get misapplied to suitors like Amphinomus, who is warned, takes it to heart, and dies regardless.
      </p>
      <p>
        An objection to the presented arguments may be that since Odysseus is the hero fated to return home, it makes perfect sense that he survives while others don't. However, fate only accounts for part of what mortals suffer. When Zeus says that mortals can "themselves increase it by folly" (Od. 1.33-34), it goes to show that if mortals can increase their own suffering, then fate cannot account for all of it. Silk takes Zeus' statements here to be in response to Agamemnon's complaint of "I am not to blame : Zeus took my wits away". Zeus' point is that gods might set some of the consequences, but humans add the rest themselves. However, the story largely pardons Odysseus from his consequences due to this same fate. He loses years off his life, but his crew face far worse in the form of death. Therefore, being the fated hero isn't necessarily an excuse for unfairness, but rather the unfairness itself.
      </p>
      <p>
        The implications of this unfairness are that in the <em>Odyssey</em>, surviving is not proof of great decision making or heroics. The "poem's overt morality", as Silk puts it, promises that people's suffering is brought about as a result of their own follies. However, the one man who ignores his crew, defies a goddess, and boosts his ego by yelling at a Cyclops survives no matter what. On the other hand, the men who warned him, made safe choices, and obeyed him perish. The story's moral claims and its events contradict each other. Odysseus' achievements, while remarkable, are undercut by his fated return, or what we might call plot armor today.
      </p>
      <p>
        Having made the famous voyage yourself, ask yourself whether those who died chose any worse than the one who lived.
      </p>

      <button className="summary-button" onClick={onPlayAgain}>
        Play again
      </button>
    </section>
  );
}

export default Summary;
