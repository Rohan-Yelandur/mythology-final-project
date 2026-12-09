import './Writeup.css';

function Writeup() {
  return (
    <main className="writeup">
      <a href="/">Back to the game</a>
      <h1>Project Writeup</h1>

      <p>
        Below are some snapshots of my creative process...
      </p>

      <img src="/no_styling.PNG" alt="Unstyled version of the site" />
      <p>The initial website before styling and other images added in.</p>

      <img src="/scenario_json.png" alt="scenarios.json open in VS Code" />
      <p>
        I built the site using the JavaScript coding language and the React framework, all inside
        of VS Code.
      </p>

      <img src="/mobile.png" alt="The site in Chrome's phone view" />
      <p>I styled using CSS and tested the website using DevTools to make sure it worked on all types of devices, including mobile.</p>

      <img src="/upstash.png" alt="Vote counts in the Upstash Redis Data Browser" />
      <p>I track how many user picked each choice for every scenario. These selections are stored in a database called Upstash Redis.</p>

      <img src="/vercel_deployment.png" alt="The production deployment on Vercel" />
      <p>I host the website on Vercel, which runs the serverless function needed to track players' choices.</p>

      <h2>Commentary</h2>
      <p>
        The idea for this project stemmed from my own interest in philosophy and how people's morals impact their decisions. I wanted to see if those who read the <em>Odyssey</em> feel that the outcomes for the characters were justified, by making them walk through those scenarios themselves. The idea for the game was heavily inspired by <a href="https://neal.fun/absurd-trolley-problems">https://neal.fun/absurd-trolley-problems</a>, where you make choices about a famous philosophical problem: the Trolley Dilemma.
      </p>
      <p>
        I began by thinking of key points of tension that stood out to me during my read-through. For each of these situations, I deliberated between different actions the characters could have taken, and how these actions might have saved or harmed them further. The peer review in the project step 5 was especially helpful for this as I got feedback on current scenarios I had, and got suggestions for other scenarios classmates wanted to see. In particular, I realized the events on the Island of the Lotus Eaters was not useful for this game as almost no one I asked said they would choose to stay on this island forever willingly, and in the poem the episode has no lasting consequences, so it did not help argue my thesis. I also confirmed that the scenario with Polyphemus was compelling.
      </p>
      <p>
        One key challenge for me was building a website layout that was conducive to the experience I wanted the player to have. I initially wanted a full 3D world, but scaled down to a 2D scrollable site in the interest of focusing on my arguments rather than extraneous visuals. Because I started with the game idea and worked backwards, I took significant time choosing a fitting thesis. My first thesis was something along the lines of "the <em>Odyssey</em> presents conflicting moral codes," but I felt that the <em>Odyssey</em> was never trying to be a bastion of morality, so defending this would be hard. I shifted to my current thesis about uneven consequences, which was better showcased through each scenario and more specific overall.
      </p>
      <p>
        After nailing down scenarios and choices for the user to play through, I sent the rough draft of the game to friends who had either read the <em>Odyssey</em> or watched the movie. I got great feedback on how to polish the website, and also got initial statistics on what choices real players were making. Here, I purposely left most of my argument until the end so users could initially make decisions without being greatly influenced. It was interesting to me that some scenarios had nearly 50/50 in player decisions, while others were heavily one-sided. Though the initial sample size is small, it seems that in most scenarios, players made the same choices as the characters in the <em>Odyssey</em>. Without the hero's fated homecoming to protect them, most of these players likely would have perished in the events of the story, further illustrating the unfairness claim at the heart of my thesis.
      </p>
      <p>
        In the future I would try to get more players who do not know the story of the <em>Odyssey</em>. It would be fascinating to see the difference in choices between those who know the story's choices beforehand and those who are playing blind. I would also add more gameplay elements and animations to make the journey feel alive and more interactive.
      </p>

      <h2>Works Cited</h2>
      <ul>
        <li>
          Armitage, Edward. <em>The Return of Ulysses</em>. 1840, Leeds Art Gallery.
        </li>
        <li>
          Böcklin, Arnold. <em>Odysseus and Calypso</em>. 1882, Kunstmuseum Basel. <em>Art History Project</em>.
        </li>
        <li>
          Böcklin, Arnold. <em>Odysseus and Polyphemus</em>. 1896, Museum of Fine Arts, Boston.
        </li>
        <li>
          D'Antonio, Gino. Illustration of Odysseus passing Scylla and Charybdis. 1968. <em>Look and Learn</em>.
        </li>
        <li>
          <em>Head of Odysseus</em>. Museo Archeologico Nazionale di Sperlonga. Photograph by Jastrow, 2006. <em>Wikimedia Commons</em>.
        </li>
        <li>
          Homer. <em>The Odyssey</em>. Translated by Emily Wilson, W. W. Norton, 2018.
        </li>
        <li>
          Netchev, Simeon. <em>Odysseus' Ten-Year Journey Home</em>. 2022. <em>World History Encyclopedia</em>.
        </li>
        <li>
          "Odysseus's Encounter with the Laestrygones." <em>Encyclopedia Britannica</em>. Accessed 29 Nov. 2026.
        </li>
        <li>
          Sanctuary of Echoes. <em>Odysseus and the Cattle of Helios</em>. <em>Instagram</em>, 2026.
        </li>
        <li>
          Silk, Michael. "The <em>Odyssey</em> and Its Explorations." <em>The Cambridge Companion to Homer</em>, edited by Robert Fowler, Cambridge UP, 2004, pp. 31–44.
        </li>
        <li>
          Thulden, Theodoor van. <em>Odysseus Fighting the Cicones</em>. 1632. <em>Wikimedia Commons</em>.
        </li>
        <li>
          Turner, J. M. W. <em>Ulysses Deriding Polyphemus</em>. 1829, National Gallery, London.
        </li>
      </ul>
    </main>
  );
}

export default Writeup;
