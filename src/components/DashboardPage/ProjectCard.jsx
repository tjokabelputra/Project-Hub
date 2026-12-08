import React from 'react';
import PropTypes from 'prop-types';

function ProjectCard({ status, title, content }) {
  return (
    <div className="project-card">
      <div className="project-card__header">
        <div className={`project-card__indicator project-card__indicator-${status.toLowerCase().replaceAll(' ', '-')}`}></div>
        <p className="project-card__title">{title}</p>
      </div>
      <p>{content}</p>
    </div>
  );
}

ProjectCard.propTypes = {
  status: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  content: PropTypes.number.isRequired,
};

export default ProjectCard;