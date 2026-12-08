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

      <h3 className="summary-thesis-heading">Thesis</h3>
      <p>
        The <em>Odyssey</em> claims that mortals bring suffering on themselves through their own choices,
        but it does not apply that rule equally. Because Odysseus is fated to return home, his mistakes cost
        him time and grief but never his homecoming, while his crew, who have no such guarantee, die even
        when their choices serve homecoming.
      </p>
      <p>
        The poem announces its rule in its first scene. Zeus complains that mortals blame the gods for their
        suffering, when “they themselves increase it / by folly” (<em>Od.</em> 1.33–34). His example is
        Aegisthus, who was warned by Hermes, ignored the warning, and paid with his life
        (<em>Od.</em> 1.35–43). In Zeus’s model, suffering is earned: you are warned, you choose badly, and
        you pay.
      </p>
      <p>
        Measured against that model, the scenarios in this game do not add up. At Ismarus, the rule seems to
        hold: the crew ignore Odysseus’s order and die. But the order, the blame, and the account all come
        from Odysseus, who led the raid. At the Cyclops’s cave, it is Odysseus who ignores his men’s
        warnings, and his pride brings a curse that will cost them their lives. At the Laestrygonians, the
        crews commit no folly at all, yet eleven ships are destroyed. Passing Scylla, the warning reaches
        only Odysseus, and the rowers who obey him are the ones taken. Only on the island of Helios do the
        crew match Zeus’s model exactly. Odysseus, meanwhile, is warned again and again, makes mistakes again
        and again, and survives every one.
      </p>
      <p>
        The strongest objection is that the poem itself blames the crew. Its opening lines call them
        “[Wilson’s word, around 1.8]” for eating the Sun’s cattle (<em>Od.</em> 1.7–9), using the same word
        for folly that Zeus applies to Aegisthus. Michael Silk reads this as confirmation of Zeus’s view:
        “It is not that we doubt the wisdom of Zeus,” since the narrator’s comment bears it out
        (Silk 2004, 33). That judgment is fair for Helios. But it is the only place the narrator blames the
        crew directly, and even there, the same deaths fulfill Polyphemus’s curse, which Odysseus’s own pride
        brought on. Silk himself notes “an odd relativising about the presentation of Zeus”
        (Silk 2004, 33), as if the poem keeps some distance from the rule it opens with.
      </p>
      <p>
        A second objection is simpler: Odysseus is the hero, so of course he survives. Zeus declares that it
        is his destiny to reach home (<em>Od.</em> 5.41–42), and even Polyphemus’s curse begins by admitting
        it, “[Wilson, around 9.532: ‘if it is his fate…’]” (<em>Od.</em> 9.532). Silk suggests another
        reason: Odysseus’s ingenuity “ensures his survival in a world of unpredictable challenges”
        (Silk 2004, 32). But neither explanation removes the unevenness. Fate is how the poem creates it.
        Zeus says mortals add to their suffering “by folly,” yet only Odysseus is guaranteed to survive his
        folly. His ingenuity, too, protects mainly himself: it saves his own ship at the Laestrygonians, and
        it is useless at Helios, where he sleeps through the disaster.
      </p>
      <p>
        In the <em>Odyssey</em>, surviving is not proof of choosing well. It may only mean that you were the
        one fated to survive, and the survivor is the one who tells the story. Nearly every verdict on the
        crew comes from Odysseus himself, the only man left to speak. Having made the crew’s choices
        yourself, you can ask what the poem never does: whether those who died had chosen any worse than the
        one who lived.
      </p>

      <button className="summary-button" onClick={onPlayAgain}>
        Play again
      </button>
    </section>
  );
}

export default Summary;
