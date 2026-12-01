const express = require('express');
const router = express.Router();
const activities = require('../mock-data/activities.json');
const activityTypes = require('../mock-data/activity-types.json');
const monitors = require('../mock-data/monitors.json');

const SLOTS = ['10:00', '13:30', '17:30'];

function toActivity(a) {
  return {
    id: a.id,
    activity_type: activityTypes.find(t => t.id == a.activity_type_id),
    monitors: a.monitors_id.map(id => monitors.find(m => m.id == id)),
    date_start: a.date_start,
    date_end: a.date_end
  };
}

function validate(activity, id) {
  const type = activityTypes.find(t => t.id == activity.activity_type_id);
  if (!type) return { code: 41, description: 'El tipo de actividad no existe' };

  const ids = activity.monitors_id || [];
  if (ids.length != type['number-monitors']) {
    return { code: 42, description: `${type.name} necesita ${type['number-monitors']} monitor(es)` };
  }
  if (new Set(ids).size != ids.length) return { code: 43, description: 'No se puede repetir un monitor' };
  if (!ids.every(mid => monitors.some(m => m.id == mid))) return { code: 44, description: 'Algún monitor no existe' };

  const hour = (activity.date_start || '').substring(11, 16);
  if (!SLOTS.includes(hour)) return { code: 45, description: 'La actividad debe empezar a las 10:00, 13:30 o 17:30' };

  const occupied = activities.some(a => a.id != id && a.date_start.substring(0, 16) == activity.date_start.substring(0, 16));
  if (occupied) return { code: 46, description: 'Ese bloque ya está ocupado' };

  return null;
}

router.get('/', (req, res) => {
  let result = activities;
  if (req.query.date) {
    const [day, month, year] = req.query.date.split('-');
    result = activities.filter(a => a.date_start.startsWith(`${year}-${month}-${day}`));
  }
  res.json(result.map(toActivity));
});

router.post('/', (req, res) => {
  const error = validate(req.body);
  if (error) return res.status(400).json(error);

  const newActivity = {
    id: Math.max(0, ...activities.map(a => a.id)) + 1,
    activity_type_id: req.body.activity_type_id,
    monitors_id: req.body.monitors_id,
    date_start: req.body.date_start,
    date_end: req.body.date_end
  };
  activities.push(newActivity);
  res.json(toActivity(newActivity));
});

router.put('/:id', (req, res) => {
  const index = activities.findIndex(a => a.id == req.params.id);
  if (index === -1) return res.status(404).json({ code: 404, description: 'Actividad no encontrada' });

  const updated = { ...activities[index], ...req.body, id: activities[index].id };
  const error = validate(updated, updated.id);
  if (error) return res.status(400).json(error);

  activities[index] = updated;
  res.json(toActivity(updated));
});

router.delete('/:id', (req, res) => {
  const index = activities.findIndex(a => a.id == req.params.id);
  if (index === -1) return res.status(404).json({ code: 404, description: 'Actividad no encontrada' });

  activities.splice(index, 1);
  res.status(204).send();
});

module.exports = router;