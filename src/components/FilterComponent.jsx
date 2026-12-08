import React from 'react';
import PropTypes from 'prop-types';

function FilterComponent({ filters, filterIndex, setFilterIndex }) {
  return (
    <ul className="filter-component">
      {filters.map((filter, index) => (
        <li
          key={filter.label}
          className={
            filterIndex === index
              ? 'filter-component__filter-selected'
              : ''
          }
          onClick={() => setFilterIndex(index)}
        >
          {filter.count != null
            ? `${filter.label} (${filter.count})`
            : filter.label}
        </li>
      ))}
    </ul>
  );
}

FilterComponent.propTypes = {
  filters: PropTypes.arrayOf(PropTypes.shape({
    label: PropTypes.string,
    count: PropTypes.number
  })).isRequired,
  filterIndex: PropTypes.number.isRequired,
  setFilterIndex: PropTypes.func.isRequired
};

export default FilterComponent;