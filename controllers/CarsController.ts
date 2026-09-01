import { APIRequestContext, APIResponse } from '@playwright/test';

export default class CarsController {

    async createCar(request: APIRequestContext, sid: string, carBrandId: number, carModelId: number, mileage: number): Promise<APIResponse> {
        const response = await request.post('/api/cars', {
            headers: { Cookie: `sid=${sid}` },
            data: {
                carBrandId: carBrandId,
                carModelId: carModelId,
                mileage: mileage,
            },
        });

        return response;
    }

    async getUserCars(request: APIRequestContext, sid: string): Promise<APIResponse> {
        const response = await request.get('/api/cars', {
            headers: { Cookie: `sid=${sid}` },
        });

        return response;
    }

    async deleteCar(request: APIRequestContext, sid: string, carId: number): Promise<APIResponse> {
        const response = await request.delete(`/api/cars/${carId}`, {
            headers: { Cookie: `sid=${sid}` },
        });

        return response;
    }
}