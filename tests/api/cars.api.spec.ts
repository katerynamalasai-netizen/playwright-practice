import { test, expect } from '@playwright/test';
import AuthController from '../../controllers/AuthController';
import CarsController from '../../controllers/CarsController';

test.describe('Cars API tests', () => {
    let authController: AuthController;
    let carsController: CarsController;
    let sid: string;
    const createdCarIds: number[] = [];

    test.beforeEach(async ({ request }) => {
        authController = new AuthController();
        carsController = new CarsController();

        // Pre-conditions
        const authResponse = await authController.signIn(request, process.env.USER_EMAIL!, process.env.USER_PASSWORD!);
        expect(authResponse.status()).toBe(200);

        const responseHeaders = authResponse.headers();
        sid = responseHeaders['set-cookie'].split(';')[0].split('=')[1];
    });

    test.afterEach(async ({ request }) => {
        // Post-conditions
        for (const carId of createdCarIds) {
            await carsController.deleteCar(request, sid, carId);
        }

        createdCarIds.length = 0;
    });

    test('should create a new car with valid data', async ({ request }) => {
        const response = await carsController.createCar(request, sid, 1, 1, 100);
        const body = await response.json();

        expect(response.status()).toBe(201);
        expect(body.status).toBe('ok');
        expect(body.data.carBrandId).toBe(1);
        expect(body.data.carModelId).toBe(1);
        expect(body.data.mileage).toBe(100);

        createdCarIds.push(body.data.id);
    });

    test('should not create a car with non-existing brand', async ({ request }) => {
        const response = await carsController.createCar(request, sid, 999, 1, 100);
        const body = await response.json();

        expect(response.status()).toBe(404);
        expect(body.status).toBe('error');
    });

    test('should not create a car without authorization', async ({ request }) => {
        const response = await carsController.createCar(request, '', 1, 1, 100);
        const body = await response.json();

        expect(response.status()).toBe(401);
        expect(body.status).toBe('error');
    });
});