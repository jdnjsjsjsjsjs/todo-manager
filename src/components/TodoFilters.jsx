function TodoFilters({ filter, onFilterChange, activeCount, isDark }) {
  const filterTypes = ['all', 'active', 'completed'];

  const getFilterLabel = (type) => {
    switch (type) {
      case 'all': return 'Все';
      case 'active': return 'Активные';
      case 'completed': return 'Выполненные';
      default: return type;
    }
  };

  // Стили контейнера, зависящие от темы
  const containerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
    paddingBottom: '10px',
    borderBottom: `2px solid ${isDark ? '#444' : '#eee'}`,
    color: 'inherit'
  };

  // Базовый стиль кнопок
  const buttonBaseStyle = {
    margin: '0 5px',
    padding: '5px 10px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'background 0.2s'
  };

  // Стиль кнопки в зависимости от того, активна ли она и какая тема
  const getButtonStyle = (type) => ({
    ...buttonBaseStyle,
    background: filter === type
      ? (isDark ? '#007bff' : '#007bff')  // активная кнопка всегда синяя
      : (isDark ? '#555' : '#f0f0f0'),
    color: filter === type
      ? 'white'
      : (isDark ? '#eee' : '#333')
  });

  return (
    <div style={containerStyle}>
      <span>Осталось задач: {activeCount}</span>
      <div>
        {filterTypes.map((type) => (
          <button
            key={type}
            onClick={() => onFilterChange(type)}
            style={getButtonStyle(type)}
          >
            {getFilterLabel(type)}
          </button>
        ))}
      </div>
    </div>
  );
}

export default TodoFilters;