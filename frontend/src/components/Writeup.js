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
        I chose this project because as I was reading the <em>Odyssey</em>, I felt that Odysseus' crew dying
        felt unfair.
      </p>
      <p>
        Inspired by <a href="https://neal.fun/absurd-trolley-problems">https://neal.fun/absurd-trolley-problems</a>
      </p>
      <p>Who I asked for data...</p>
      <p>What the results showed...</p>
      <p>Was going to include lotus eater scenario but project step 5 and collaboration
        with classmates helped me find better scenarios.
      </p>
      <p>
        I purposely left the overarching thesis until the end so user could make fairly unbiased choices.
      </p>

      <h2>Citations</h2>
      <ul>
        <li>
          Homer. <em>The Odyssey</em>. Translated by Emily Wilson, W. W. Norton &amp; Company, 2018.
        </li>
        <li>
          Armitage, Edward. <em>The Return of Ulysses</em>. 1840, Leeds Art Gallery, Leeds.
        </li>
        <li>
          Böcklin, Arnold. <em>Odysseus and Calypso</em>. 1882, Kunstmuseum Basel, Basel.
        </li>
        <li>
          Böcklin, Arnold. <em>Odysseus and Polyphemus</em>. 1896, Museum of Fine Arts, Boston.
        </li>
        <li>
          D'Antonio, Gino. <em>[Title]</em>. 1968 <em>Look and Learn</em>. Licensed
          under [Creative Commons license name].
        </li>
        <li>
          <em>Head of Odysseus</em>. Sperlonga group, Museo Archeologico Nazionale, Sperlonga. Photograph by
          Jastrow, 2006. <em>Wikimedia Commons</em>.
        </li>
        <li>
          "Odysseus's Encounter with the Laestrygones." <em>Encyclopædia Britannica</em>. Accessed 29 Nov. 2026.
        </li>
        <li>
          Sanctuary of Echoes. <em>[Title]</em>. 2026. <em>Sanctuary of Echoes</em>.
        </li>
        <li>
          Turner, J. M. W. <em>Ulysses Deriding Polyphemus</em>. 1829, National Gallery, London.
        </li>
        <li>
          Van Thulden, Theodoor. <em>Odysseus Fighting the Cicones</em>. 1632, [Museum, City].
        </li>
      </ul>
    </main>
  );
}

export default Writeup;
