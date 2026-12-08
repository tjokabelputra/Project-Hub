import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { FaPencil } from 'react-icons/fa6';
import PaginationComponent from '../PaginationComponent.jsx';

function RoleDataTable({ data, role, onRoleSelected }) {
  const [currentPage, setCurrentPage] = useState(1);

  const tableSize = 10;
  const startIndex = (currentPage - 1) * tableSize;
  const endIndex = startIndex + tableSize;

  useEffect(() => {
    const resetIndex = () => {
      setCurrentPage(1);
    };

    resetIndex();
  }, [data]);

  const paginationType = role === 'Project Manager'
    ? 'Project Managers'
    : 'Business Partners';

  return (
    <div className="data-list-layout">
      <table className="data-list-table">
        <thead className="data-list-table__header">
          <tr>
            <td>No</td>
            <td>Nama {role}</td>
            <td>Kode {role}</td>
            <td>Dipakai</td>
            <td>Aksi</td>
          </tr>
        </thead>
        <tbody className="data-list-table__body">
          {data.slice(startIndex, endIndex).map((item, index) => (
            <tr key={item.id}>
              <td>{startIndex + index + 1}</td>
              <td className="data-list-table__name">
                {item.nama}
              </td>
              <td>{item.id}</td>
              <td>{item._count.projects} Project</td>
              <td className="data-list-table__action">
                <div className="data-list-table__action-buttons">
                  <button
                    type="button"
                    className="data-list-table__action-edit"
                    title="Edit"
                    onClick={() => onRoleSelected(item, role)}
                  >
                    <FaPencil />
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {data.length === 0 && (
            <tr>
              <td colSpan={4}>Tidak ada data.</td>
            </tr>
          )}
        </tbody>
      </table>
      <PaginationComponent
        type={paginationType}
        filteredDataLength={data.length}
        tableSize={tableSize}
        startIndex={startIndex}
        endIndex={endIndex}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
}

RoleDataTable.propTypes = {
  data: PropTypes.array.isRequired,
  role: PropTypes.string.isRequired,
  onRoleSelected: PropTypes.func.isRequired
};

export default RoleDataTable;