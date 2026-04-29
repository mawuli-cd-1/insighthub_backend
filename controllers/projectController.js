const pool = require('../config/db');

exports.createProject = async (req, res) => {
  const {
    title,
    description,
    category,
    github_link,
    project_link,
    created_by
  } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO projects
      (title, description, category, github_link, project_link, created_by)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *`,
      [title, description, category, github_link, project_link, created_by]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProjects = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM projects ORDER BY created_at DESC`
    );

    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};