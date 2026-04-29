const pool = require('../config/db');

const createProject = async (
  title,
  description,
  category,
  github_link,
  project_link,
  created_by
) => {
  const result = await pool.query(
    `INSERT INTO projects
    (title, description, category, github_link, project_link, created_by)
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING *`,
    [title, description, category, github_link, project_link, created_by]
  );

  return result.rows[0];
};

const getAllProjects = async () => {
  const result = await pool.query(
    `SELECT * FROM projects ORDER BY created_at DESC`
  );

  return result.rows;
};

module.exports = {
  createProject,
  getAllProjects
};