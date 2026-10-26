function invalid(message) {
  return Object.assign(new Error(message), { statusCode: 400 });
}
function validateBody(body) {
  for (const key of ['count', 'hours']) {
    if (body[key] === undefined) continue;
    const value = body[key];
    if (typeof value !== 'number' || !Number.isFinite(value) || value > 100000 || (key === 'count' ? value < 0 || !Number.isInteger(value) : value < 0.01)) throw invalid(`Invalid ${key}`);
  }
  for (const key of ['guildId', 'channelId']) {
    if (body[key] === undefined || body[key] === '') continue;
    if (typeof body[key] !== 'string' || !/^\d{17,20}$/.test(body[key])) throw invalid(`Invalid ${key}`);
  }
  if (body.strategy !== undefined && !['chunks', 'single'].includes(body.strategy)) throw invalid('Invalid strategy');
  return body;
}
module.exports = { validateBody };
