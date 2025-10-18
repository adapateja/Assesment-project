const request = require('supertest');
const mongoose = require('mongoose');
require('dotenv').config();
const app = require('../app');
const User = require('../models/User');

const TEST_DB = process.env.DB_URL_TEST || 'mongodb://localhost:27017/cybernauts_test';

beforeAll(async () => {
  await mongoose.connect(TEST_DB);
  await User.deleteMany({});
});

afterAll(async () => {
  await mongoose.connection.close();
});

test('create user and compute popularity (no friends) => score 0', async () => {
  const res = await request(app).post('/api/users').send({
    username: 'Alice',
    age: 25,
    hobbies: ['football', 'coding']
  });
  expect(res.statusCode).toBe(201);
  expect(res.body.popularityScore).toBe(0);
});

test('link users creates mutual connection and updates popularity', async () => {
  const a = (await request(app).post('/api/users').send({ username: 'B', age: 20, hobbies: ['coding'] })).body;
  const b = (await request(app).post('/api/users').send({ username: 'C', age: 22, hobbies: ['coding','music'] })).body;

  const linkRes = await request(app).post(`/api/users/${a.id}/link`).send({ friendId: b.id });
  expect(linkRes.statusCode).toBe(201);

  // After linking, both should have popularity > 0 (unique friend count =1 + shared hobbies*0.5)
  const aUpdated = (await request(app).get('/api/users')).body.find(u => u.id === a.id);
  const bUpdated = (await request(app).get('/api/users')).body.find(u => u.id === b.id);

  expect(aUpdated.popularityScore).toBeGreaterThanOrEqual(1);
  expect(bUpdated.popularityScore).toBeGreaterThanOrEqual(1);
});

test('cannot delete user while linked', async () => {
  const users = (await request(app).get('/api/users')).body;
  const u = users[0];
  const resp = await request(app).delete(`/api/users/${u.id}`);
  expect(resp.statusCode).toBe(409);
});
