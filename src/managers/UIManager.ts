export class UIManager {
  root: HTMLDivElement;
  overlay: HTMLDivElement;
  healthEl: HTMLSpanElement;
  goldEl: HTMLSpanElement;
  levelEl: HTMLSpanElement;
  buildBtn: HTMLButtonElement;
  advancedBtn: HTMLButtonElement;
  pauseBtn: HTMLButtonElement;
  restartBtn: HTMLButtonElement;
  summaryEl: HTMLParagraphElement;

  onBuildRequested: (() => void) | null = null;
  onAdvancedRequested: (() => void) | null = null;
  onPauseRequested: (() => void) | null = null;
  onRestartRequested: (() => void) | null = null;

  constructor() {
    this.root = document.createElement('div');
    this.root.className = 'hud-panel';

    const stats = document.createElement('div');
    stats.className = 'hud-stats';

    this.healthEl = document.createElement('span');
    this.goldEl = document.createElement('span');
    this.waveEl = document.createElement('span');
    this.levelEl = document.createElement('span');

    const createStatCard = (label: string, valueEl: HTMLSpanElement) => {
      const card = document.createElement('div');
      card.className = 'hud-stat-card';
      const labelEl = document.createElement('div');
      labelEl.className = 'hud-stat-label';
      labelEl.textContent = label;
      valueEl.className = 'hud-stat-value';
      card.appendChild(labelEl);
      card.appendChild(valueEl);
      return card;
    };

    stats.appendChild(createStatCard('Health', this.healthEl));
    stats.appendChild(createStatCard('Gold', this.goldEl));
    stats.appendChild(createStatCard('Level', this.levelEl));

    const actions = document.createElement('div');
    actions.className = 'hud-actions';

    this.buildBtn = document.createElement('button');
    this.buildBtn.className = 'hud-button hud-button-primary';
    this.buildBtn.textContent = 'Place Turret • 100$';
    this.buildBtn.addEventListener('click', () => {
      if (this.onBuildRequested) this.onBuildRequested();
    });

    this.advancedBtn = document.createElement('button');
    this.advancedBtn.className = 'hud-button hud-button-accent';
    this.advancedBtn.textContent = 'Advanced Turret • 1000$';
    this.advancedBtn.disabled = true;
    this.advancedBtn.addEventListener('click', () => {
      if (this.onAdvancedRequested) this.onAdvancedRequested();
    });

    this.pauseBtn = document.createElement('button');
    this.pauseBtn.className = 'hud-button hud-button-secondary';
    this.pauseBtn.textContent = 'Pause';
    this.pauseBtn.addEventListener('click', () => {
      if (this.onPauseRequested) this.onPauseRequested();
    });

    actions.appendChild(this.buildBtn);
    actions.appendChild(this.advancedBtn);
    actions.appendChild(this.pauseBtn);

    this.root.appendChild(stats);
    this.root.appendChild(actions);

    this.overlay = document.createElement('div');
    this.overlay.className = 'game-over-overlay hidden';

    const card = document.createElement('div');
    card.className = 'game-over-card';

    const title = document.createElement('h2');
    title.className = 'game-over-title';
    title.textContent = 'Mission Failed';

    this.summaryEl = document.createElement('p');
    this.summaryEl.className = 'game-over-summary';

    this.restartBtn = document.createElement('button');
    this.restartBtn.className = 'hud-button hud-button-primary';
    this.restartBtn.textContent = 'Try Again';
    this.restartBtn.addEventListener('click', () => {
      if (this.onRestartRequested) this.onRestartRequested();
    });

    card.appendChild(title);
    card.appendChild(this.summaryEl);
    card.appendChild(this.restartBtn);
    this.overlay.appendChild(card);

    document.body.appendChild(this.root);
    document.body.appendChild(this.overlay);
  }

  setHealth(h: number) {
    this.healthEl.textContent = String(Math.max(0, Math.round(h)));
  }

  setGold(g: number) {
    this.goldEl.textContent = `${Math.max(0, Math.round(g))}$`;
    const affordable = g >= 1000;
    this.advancedBtn.disabled = !affordable;
    this.advancedBtn.classList.toggle('hud-button-disabled', !affordable);
  }

  setLevel(level: number) {
    this.levelEl.textContent = String(level);
  }

  setBuildMode(active: boolean) {
    this.buildBtn.textContent = active ? 'Cancel Build' : 'Place Turret • 100$';
    this.buildBtn.classList.toggle('hud-button-active', active);
  }

  setAdvancedMode(active: boolean) {
    this.advancedBtn.textContent = active ? 'Cancel Upgrade' : 'Advanced Turret • 1000$';
    this.advancedBtn.classList.toggle('hud-button-active', active);
  }

  setPaused(paused: boolean) {
    this.pauseBtn.textContent = paused ? 'Resume' : 'Pause';
  }

  showGameOver(wave: number, gold: number) {
    this.summaryEl.textContent = `Wave ${wave} • Gold ${gold}$`;
    this.overlay.classList.remove('hidden');
  }

  hideGameOver() {
    this.overlay.classList.add('hidden');
  }
}
