(() => {
  const toolbar = document.getElementById('library-filters');
  if (!toolbar) return;

  const unassigned = 'Unassigned';
  const statusOrder = [
    'Missing materials',
    'Planned',
    'Under review',
    'Post-production revision',
    'Delivered',
    'Cancelled',
    unassigned
  ];
  const seriesNames = ['NOMAD Central', 'NOMAD Oasis'];
  const videos = [...document.querySelectorAll('.video-card')].map(card => ({
    card,
    status: card.querySelector('.video-status')?.textContent.trim() || unassigned,
    type: card.querySelector('.status-pill')?.textContent.trim() || unassigned,
    series: [...card.querySelectorAll('.video-meta span')]
      .map(span => span.textContent.trim())
      .find(text => seriesNames.includes(text)) || unassigned
  }));
  const filters = [
    { key: 'status', control: document.getElementById('library-status-filter') },
    { key: 'type', control: document.getElementById('library-type-filter') },
    { key: 'series', control: document.getElementById('library-series-filter') }
  ];
  const reset = document.getElementById('library-reset-filters');
  const count = document.getElementById('library-result-count');
  const empty = document.getElementById('library-empty');

  filters.forEach(({ key, control }) => {
    const values = key === 'status' ? statusOrder : [...new Set(videos.map(video => video[key]))].sort((a, b) => {
      if (a === unassigned) return 1;
      if (b === unassigned) return -1;
      return a.localeCompare(b);
    });
    values.forEach(value => {
      const option = document.createElement('option');
      option.value = value;
      option.textContent = value;
      control.appendChild(option);
    });
  });

  function applyFilters() {
    let visible = 0;
    videos.forEach(video => {
      const matches = filters.every(({ key, control }) => !control.value || video[key] === control.value);
      video.card.hidden = !matches;
      if (matches) visible++;
    });
    count.textContent = `${visible} of ${videos.length} videos`;
    empty.hidden = visible !== 0;
    reset.disabled = filters.every(({ control }) => !control.value);
  }

  filters.forEach(({ control }) => control.addEventListener('change', applyFilters));
  reset.addEventListener('click', () => {
    filters.forEach(({ control }) => { control.value = ''; });
    applyFilters();
  });
  toolbar.hidden = false;
  applyFilters();
})();
