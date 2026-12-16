const cards = document.querySelector('#cards');
const filters = document.querySelector('#filters');
const count = document.querySelector('#count');
const search = document.querySelector('#search');
const dialog = document.querySelector('#detail');
const detail = document.querySelector('#detail-content');
const disciplineButton = document.querySelector('#disciplines');
const topicButton = document.querySelector('#topics');

const allConnections = disciplines.flatMap(discipline =>
  discipline.connections.map(([topic, question, activity, evidence]) => ({
    discipline, topic, question, activity, evidence,
  }))
);

let view = 'disciplines';
let filter = '';

function selectView(nextView, nextFilter = '') {
  view = nextView;
  filter = nextFilter;
  search.value = '';
  return render();
}

function render() {
  const byDiscipline = view === 'disciplines';
  disciplineButton.setAttribute('aria-pressed', byDiscipline);
  topicButton.setAttribute('aria-pressed', !byDiscipline);

  const choices = byDiscipline
    ? Object.entries(topics).map(([id, topic]) => [id, topic.title])
    : disciplines.map(({ id, title }) => [id, title]);

  filters.innerHTML = [['', byDiscipline ? 'All topics' : 'All disciplines'], ...choices]
    .map(([id, title]) =>
      `<button type="button" data-filter="${id}" aria-pressed="${id === filter}">${title}</button>`)
    .join('');

  const terms = search.value.trim().toLowerCase().split(/\s+/);
  const matches = allConnections.filter(connection => {
    const { discipline, topic, question, activity, evidence } = connection;
    const filterId = byDiscipline ? topic : discipline.id;
    const searchable = [discipline.title, discipline.description, topics[topic].title,
      question, activity, evidence, discipline.staff ? 'staff campus role' : '']
      .join(' ').toLowerCase();
    return (!filter || filter === filterId) && terms.every(term => searchable.includes(term));
  });

  const groups = byDiscipline
    ? disciplines
    : Object.entries(topics).map(([id, topic]) => ({ id, ...topic }));
  const results = groups.map(group => ({
    group,
    connections: matches.filter(connection =>
      (byDiscipline ? connection.discipline.id : connection.topic) === group.id),
  })).filter(result => result.connections.length);

  count.textContent = results.length
    ? `${results.length} ${byDiscipline
      ? (results.length === 1 ? 'discipline or role' : 'disciplines and roles')
      : (results.length === 1 ? 'climate topic' : 'climate topics')} · ${matches.length} ${matches.length === 1 ? 'connection' : 'connections'}`
    : 'No connections found. Try another search or filter.';

  cards.innerHTML = results.map(({ group, connections }, index) => `
    <article class="card">
      <span class="mark ${group.color}" aria-hidden="true">${group.mark}</span>
      <h3>${group.title}</h3>
      <p>${byDiscipline ? group.description : connections.map(item => item.discipline.title).join(' · ')}</p>
      <div class="card-bottom">
        <small>${connections.length} ${connections.length === 1 ? 'connection' : 'connections'}</small>
        <button type="button" class="open" data-card="${index}" aria-label="Explore ${group.title}">Explore <span aria-hidden="true">↗</span></button>
      </div>
    </article>`).join('');

  cards.onclick = event => {
    const button = event.target.closest('[data-card]');
    if (button) openDetail(results[Number(button.dataset.card)], byDiscipline);
  };
  return results;
}

function openDetail({ group, connections }, byDiscipline) {
  detail.innerHTML = `
    <span class="mark ${group.color}" aria-hidden="true">${group.mark}</span>
    <h2 id="detail-title">${group.title}</h2>
    ${connections.map(({ discipline, topic, question, activity, evidence }) => `
      <section class="example">
        <button type="button" class="chip" data-cross="${byDiscipline ? topic : discipline.id}">
          ${byDiscipline ? topics[topic].title : discipline.title} <span aria-hidden="true">↗</span>
        </button>
        <h3>${question}</h3>
        <p><strong>${discipline.staff ? 'Try it on campus' : 'Try it in class'}</strong> ${activity}</p>
        <p><strong>${discipline.staff ? 'What to look for' : 'What students could show'}</strong> ${evidence}</p>
      </section>`).join('')}`;
  dialog.showModal();

  detail.onclick = event => {
    const button = event.target.closest('[data-cross]');
    if (!button) return;
    dialog.close();
    const results = selectView(byDiscipline ? 'topics' : 'disciplines');
    const index = results.findIndex(result => result.group.id === button.dataset.cross);
    const destination = cards.querySelector(`[data-card="${index}"]`);
    destination.focus();
    destination.click();
  };
}

disciplineButton.onclick = () => selectView('disciplines');
topicButton.onclick = () => selectView('topics');
search.oninput = render;
filters.onclick = event => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;
  filter = button.dataset.filter;
  render();
  filters.querySelector('[aria-pressed="true"]').focus();
};
render();
