class Dashboard {
  constructor() {
    this.grid = document.querySelector('.dashboard-grid');
    this.buttons = document.querySelectorAll('.filter-btn');
    this.data = [];
    this.init();
  }

  // Convert title to css-friendly name
  slugify(text) {
    return text.toLowerCase().replace(' ', '-');
  }

  // Fetch JSON data
  async loadData() {
    const res = await fetch('./data.json');
    this.data = await res.json();
  }

  // Map category to css variable
  getColor(slug) {
    const colors = {
      work: 'light-red-work',
      play: 'soft-blue-play',
      study: 'light-red-study',
      exercise: 'lime-green-exercise',
      social: 'violet-social',
      'self-care': 'soft-orange-self-care'
    };
    return colors[slug];
  }

  // Remove old cards
  clearCards() {
    document.querySelectorAll('.activity-card').forEach(card => card.remove());
  }

  // Create cards
  render(timeframe) {
    this.clearCards();

    const labels = {
      daily: 'Yesterday',
      weekly: 'Last Week',
      monthly: 'Last Month'
    };

    this.data.forEach(item => {
      const slug = this.slugify(item.title);
      const current = item.timeframes[timeframe].current;
      const previous = item.timeframes[timeframe].previous;

      this.grid.insertAdjacentHTML(
        'beforeend',
        `
        <section class="activity-card"
          style="
            background-color: var(--${this.getColor(slug)});
            background-image: url('./images/icon-${slug}.svg');
          ">
          <div class="activity-content">
            <div class="activity-header">
              <h2>${item.title}</h2>
              <img src="./images/icon-ellipsis.svg" alt="menu">
            </div>
            <p class="current-time">${current}hrs</p>
            <p class="previous-time">
              ${labels[timeframe]} - ${previous}hrs
            </p>
          </div>
        </section>
        `
      );
    });
  }

  // Button click handler
  setupButtons() {
    this.buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        this.buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.render(btn.dataset.timeframe);
      });
    });
  }

  // Start app
  async init() {
    await this.loadData();
    this.render('weekly'); // default
    this.setupButtons();
  }
}

// Run dashboard
new Dashboard();
