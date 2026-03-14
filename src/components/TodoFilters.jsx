function TodoFilters({ filter, onFilterChange, activeCount }) {
  const filterTypes = ['all', 'active', 'completed'];

  const getFilterLabel = (type) => {
    switch (type) {
      case 'all': return 'Все';
      case 'active': return 'Активные';
      case 'completed': return 'Выполненные';
      default: return type;
    }
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '20px',
      paddingBottom: '10px',
      borderBottom: '2px solid #eee'
    }}>
      <span>Осталось задач: {activeCount}</span>
      <div>
        {filterTypes.map((type) => (
          <button
            key={type}
            onClick={() => onFilterChange(type)}
            style={{
              margin: '0 5px',
              padding: '5px 10px',
              background: filter === type ? '#007bff' : '#f0f0f0',
              color: filter === type ? 'white' : '#333',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            {getFilterLabel(type)}
          </button>
        ))}
      </div>
    </div>
  );
}

export default TodoFilters;