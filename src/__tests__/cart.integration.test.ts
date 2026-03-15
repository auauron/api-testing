import request from "supertest";
import app from '../app'
import { clearDatabase } from './utils/db'

describe('Cart API Integration Tests (db is fr', () => {
    beforeEach(async () => {
        await clearDatabase();
    });

    afterAll(async () => {

    })

    it("should save an item to the database frfr", async () => {
        const newItem = {name: 'teng', price: 6767}

        const res = await request(app)
            .post('/api/cart')
            .send(newItem)

        expect(res.statusCode).toEqual(201)
        expect(res.body.id).toBeDefined();

        const dbCheck = await request(app).get('/api/cart')

        expect(dbCheck.body.length).toEqual(1);
        expect(dbCheck.body[0].name).toEqual('teng');

    })
})