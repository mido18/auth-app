import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
let mongod: MongoMemoryServer | null = null;

describe('AuthController (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    if (!process.env.MONGO_URI) {
      mongod = await MongoMemoryServer.create();
      const mongoUri = mongod.getUri();
      process.env.MONGO_URI = mongoUri;
    }

    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
    await app.init();
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await app.close();
    if (mongod) {
      await mongod.stop();
    }
  });

  const testUser = {
    email: 'test@example.com',
    name: 'Tester',
    password: 'Test1234!',
  };

  let token: string;

  it('/auth/signup (POST)', async () => {
    const res = await request(app.getHttpServer())
      .post('/auth/signup')
      .send(testUser)
      .expect(201);
    expect(res.body.email).toBe(testUser.email);
  });

  it('/auth/signin (POST)', async () => {
    const res = await request(app.getHttpServer())
      .post('/auth/signin')
      .send({ email: testUser.email, password: testUser.password })
      .expect(201);

    expect(res.body.access_token).toBeDefined();
    token = res.body.access_token;
  });

  it('/auth/me (GET)', async () => {
    const res = await request(app.getHttpServer())
      .get('/auth/me')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    expect(res.body.email).toBe(testUser.email);
  });
});