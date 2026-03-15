import request from "supertest";
import app from "../app";

import { supabase } from "../supabaseClient";
import { mock } from "node:test";

jest.mock("../supabaseClient", () => ({
  supabase: {
    from: jest.fn(),
  },
}));

describe('Shopping Cart API (Supabase)', () => {
  it('should fetch all items', async () => {
    // A. Define the fake data we want to return
    const mockData = [{ id: 1, name: 'Laptop', price: 999 }];

    // B. Mock the chain: supabase.from().select()
    // We use the mockReturnValue to simulate the chained methods
    (supabase.from as jest.Mock).mockReturnValue({
      select: jest.fn().mockResolvedValue({ data: mockData, error: null }),
    })

    // C. Run the request 
    const res = await request(app).get('/api/cart');

    // D. Check whether the output matches expected output
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual(mockData)
  })

  it('should add a new item', async() => {
    const newItem = { name: 'Buhok ni Ahron', price: 67};
    const mockResponse = [{ id: 2, ...newItem }];

    (supabase.from as jest.Mock).mockReturnValue({
        insert: jest.fn().mockReturnThis(),
        select: jest.fn().mockResolvedValue({ data: mockResponse, error: null }), 
    });

    const res = await request(app).post('/api/cart').send(newItem);

    expect(res.statusCode).toEqual(201);
    expect(res.body).toEqual(mockResponse[0])
  })

    it('should handle Supabase errors gracefully', async () => {
    (supabase.from as jest.Mock).mockReturnValue({
      select: jest.fn().mockResolvedValue({
        data: null,
        error: { message: "Database connection failed" }
      })
    })

    const res = await request(app).get('/api/cart');

    expect(res.statusCode).toEqual(500);
    expect(res.body.error).toEqual("Database connection failed");
  })

  it('should accept a negative price when adding an item', async () => {
    const newItem = { name: 'Kadlaw ni Red', price: -8 };
    const mockError: string = "Price should be negative";
    
    
    const res = await request(app).post('/api/cart').send(newItem)

    expect(res.statusCode).toEqual(500);
    expect(res.body.error).toEqual(mockError);
  })
})

