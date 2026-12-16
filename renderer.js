const games = [];
const gameGrid = document.getElementById('games');
const count = document.getElementById('game-count');
function renderGames() {
  count.textContent = `${games.length} jogo(s) na biblioteca`;
  if (!games.length) {
    gameGrid.innerHTML = '<div class="empty"><div class="empty-icon">🎮</div><b>Sua biblioteca está vazia</b><span>Adicione arquivos de jogos para montar sua coleção.</span></div>';
    return;
  }
  gameGrid.innerHTML = '';
  games.forEach(game => {
    const card = document.createElement('div');
    card.className = 'game-card';
    const art = document.createElement('div'); art.className = 'game-art'; art.textContent = '🎮';
    const name = document.createElement('b'); name.textContent = game.name;
    const path = document.createElement('small'); path.textContent = 'Adicionado à biblioteca';
    card.append(art, name, path); gameGrid.append(card);
  });
}
document.getElementById('add-games').addEventListener('click', async () => {
  const selected = await window.switchDeck.pickGames();
  selected.forEach(g => { if (!games.some(x => x.path === g.path)) games.push(g); });
  renderGames();
});
document.querySelectorAll('.nav').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.nav').forEach(x => x.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.page').forEach(x => x.classList.add('hidden'));
  const page = btn.dataset.page;
  document.getElementById(`${page}-page`).classList.remove('hidden');
  document.getElementById('page-title').textContent = page === 'library' ? 'Biblioteca' : page === 'recent' ? 'Recentes' : 'Configurações';
}));
