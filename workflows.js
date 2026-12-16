const workflows = {
  evoque: {
    title: 'EVOQUE',
    theme: 'retail',
    steps: [
      ['Browse', 'Product catalog', 'Choose a footwear variant and add it to the shopping bag.', ['Catalog', 'Variant', 'Bag']],
      ['Checkout', 'Email verification', 'Verify the email address and place a cash-on-delivery order.', ['Email code', 'Order', 'Pay on delivery']],
      ['Fulfill', 'Inventory and orders', 'Authorized staff manage inventory and update the order status.', ['Stock', 'Staff roles', 'Order status']],
    ],
  },
  transcriber: {
    title: 'YouTube Video Transcriber',
    theme: 'video',
    steps: [
      ['Submit', 'YouTube video URL', 'Paste a video link into the local Flask app to start a background job.', ['Video link', 'Queued']],
      ['Prepare', 'Extract audio', 'yt-dlp retrieves the media and FFmpeg prepares audio for transcription.', ['yt-dlp', 'FFmpeg']],
      ['Transcribe', 'Whisper turns audio into text', 'Whisper transcribes audio chunks while the interface reports progress. The sentence shown is an illustration.', ['Transcript preview'], 'This is a sample transcript.'],
      ['Download', 'Transcript and media files', 'The completed job provides text, audio, and video downloads.', ['TXT', 'MP3', 'MP4']],
    ],
  },
  finder: {
    title: 'AI Video Source Finder',
    theme: 'frames',
    steps: [
      ['Upload', 'Short video clip', 'The application validates the upload and samples representative frames.', ['Upload', 'Frame samples']],
      ['Analyze', 'Read text and fingerprints', 'OCR extracts visible text and perceptual hashing describes frame appearance.', ['OCR', 'Visual hashes']],
      ['Review', 'Candidate links', 'Review candidate sources and verify their provenance independently.', ['Candidate results', 'Human review']],
    ],
  },
  voice: {
    title: 'Voice-Based Generative AI Assistant',
    theme: 'speech',
    steps: [
      ['Speak', 'Microphone input', 'The local Flask app receives a short spoken prompt.', ['Voice input']],
      ['Respond', 'Transcription and reply', 'Whisper converts speech to text and Gemini generates a contextual response.', ['Whisper', 'Gemini']],
      ['Listen', 'Spoken playback', 'The browser reads the response aloud and the app retains chat history in SQLite.', ['Browser speech', 'SQLite']],
    ],
  },
  clinic: {
    title: 'Kalad Thangal Tirur',
    theme: 'schedule',
    steps: [
      ['Open', 'Malayalam clinic site', 'Visitors can open the responsive Malayalam site on a phone or desktop.', ['Malayalam', 'Mobile layout']],
      ['Check hours', 'Weekly schedule', 'The schedule shows opening hours for each day.', ['Days', 'Opening hours']],
      ['Plan visit', 'Directions and FAQs', 'Visitors use the location and FAQ sections to prepare for a visit.', ['Location', 'FAQs']],
    ],
  },
  detector: {
    title: 'AI Gmail Phishing Detector',
    theme: 'mail',
    steps: [
      ['Select', 'Synthetic example emails', 'The public demo loads fictional messages for a demonstration.', ['Sample messages']],
      ['Score', 'Rule-based email triage', 'The demo scores signals from senders, domains, and message content.', ['Sender', 'Domain', 'Message']],
      ['Review', 'Risk and category labels', 'The application displays its labels for manual review.', ['Category', 'Risk label']],
    ],
  },
};

const stageTime = 3200;
const workflowVisibility = new Map();
const canObserveWorkflows = 'IntersectionObserver' in window;
const motionHero = document.querySelector('.hero');
const workflowObserver = canObserveWorkflows ? new IntersectionObserver((entries) => {
  for (const entry of entries) {
    workflowVisibility.get(entry.target)(entry.isIntersecting && entry.intersectionRatio >= .3);
  }
}, { threshold: .3 }) : null;

document.querySelectorAll('[data-workflow]').forEach((container) => {
  const workflow = workflows[container.dataset.workflow];
  const steps = workflow.steps;
  container.classList.add('motion-panel');
  container.dataset.theme = workflow.theme;
  container.setAttribute('role', 'group');
  container.setAttribute('aria-label', workflow.title + ' animated workflow');
  container.innerHTML = `
    <div class="motion-top">
      <p>Workflow illustration</p>
    </div>
    <div class="motion-scene" aria-hidden="true">
      <div class="motion-layer">
        <div class="motion-symbol"><b></b><b></b><b></b><b></b><b></b></div>
        <div class="motion-visual-copy"><strong></strong><div class="motion-badges"></div><p class="motion-example" hidden></p></div>
      </div>
    </div>
    <div class="motion-steps" aria-label="Workflow steps"></div>
    <p class="motion-description"></p>
    <div class="motion-progress" aria-hidden="true"><span></span></div>
  `;

  const scene = container.querySelector('.motion-scene');
  const title = scene.querySelector('strong');
  const badges = scene.querySelector('.motion-badges');
  const example = scene.querySelector('.motion-example');
  const description = container.querySelector('.motion-description');
  const stepList = container.querySelector('.motion-steps');
  const progress = container.querySelector('.motion-progress');
  let current = 0;
  let timer = null;
  let visible = !canObserveWorkflows;

  const buttons = steps.map(([label], index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.addEventListener('click', () => {
      show(index);
      window.clearTimeout(timer);
      timer = null;
      syncPlayback();
    });
    stepList.append(button);
    return button;
  });

  function show(index) {
    current = index;
    const [, heading, explanation, terms, sample] = steps[index];
    title.textContent = heading;
    badges.replaceChildren(...terms.map((term) => {
      const badge = document.createElement('span');
      badge.textContent = term;
      return badge;
    }));
    example.textContent = sample ?? '';
    example.hidden = !sample;
    description.textContent = explanation;
    progress.style.setProperty('--step-progress', String((index + 1) / steps.length));
    buttons.forEach((button, position) => {
      button.setAttribute('aria-pressed', String(position === index));
    });
    scene.dataset.step = String(index);
  }

  function syncPlayback() {
    const playing = visible && !document.hidden && motionHero.dataset.motion !== 'paused';
    container.dataset.playing = String(playing);
    if (!playing) {
      window.clearTimeout(timer);
      timer = null;
    } else if (timer === null) {
      timer = window.setTimeout(() => {
        timer = null;
        show((current + 1) % steps.length);
        syncPlayback();
      }, stageTime);
    }
  }

  workflowVisibility.set(container, (isVisible) => {
    visible = isVisible;
    syncPlayback();
  });
  document.addEventListener('portfolio-motion-change', syncPlayback);
  document.addEventListener('visibilitychange', syncPlayback);
  workflowObserver?.observe(container);
  show(0);
  syncPlayback();
});
