const config = require('./config');

function evaluate(readings) {
  const t = config.thresholds;
  const breached = [];

  // fail-closed on null visibility.
  if (readings.visibility_m == null || readings.visibility_m < t.minVisibi>
  if (readings.wind_speed_kmh   != null && readings.wind_speed_kmh   > t.m>
  if (readings.wind_gusts_kmh   != null && readings.wind_gusts_kmh   > t.m>
  if (readings.precipitation_mm != null && readings.precipitation_mm > t.m>

  return {
    verdict: breached.length === 0 ? 'pass' : 'fail',
    breached_conditions: breached,
    readings,
  };
}

module.exports = { evaluate };
