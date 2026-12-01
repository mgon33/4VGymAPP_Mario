const express = require('express');
const router = express.Router();
const monitors = require('../mock-data/monitors.json');
const activities = require('../mock-data/activities.json');

function validate(monitor) {
  if (!monitor.name) return { code: 21, description: 'El nombre es obligatorio' };
  if (!monitor.email) return { code: 22, description: 'El email es obligatorio' };
  if (!monitor.phone) return { code: 23, description: 'El teléfono es obligatorio' };
  return null;
}

router.get('/', (req, res) => {
  res.json(monitors);
});

router.post('/', (req, res) => {
  const error = validate(req.body);
  if (error) return res.status(400).json(error);

  const newMonitor = {
    id: Math.max(0, ...monitors.map(m => m.id)) + 1,
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phone,
    photo: req.body.photo || ''
  };
  monitors.push(newMonitor);
  res.json(newMonitor);
});

router.put('/:id', (req, res) => {
  const index = monitors.findIndex(m => m.id == req.params.id);
  if (index === -1) return res.status(404).json({ code: 404, description: 'Monitor no encontrado' });

  const error = validate(req.body);
  if (error) return res.status(400).json(error);

  monitors[index] = { ...monitors[index], ...req.body, id: monitors[index].id };
  res.json(monitors[index]);
});

router.delete('/:id', (req, res) => {
  const index = monitors.findIndex(m => m.id == req.params.id);
  if (index === -1) return res.status(404).json({ code: 404, description: 'Monitor no encontrado' });

  const hasActivities = activities.some(a => a.monitors_id.some(id => id == monitors[index].id));
  if (hasActivities) {
    return res.status(400).json({ code: 31, description: 'No se puede borrar un monitor con actividades asignadas' });
  }

  monitors.splice(index, 1);
  res.status(204).send();
});

module.exports = router;