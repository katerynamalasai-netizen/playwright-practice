import { APIRequestContext, APIResponse } from '@playwright/test';

export default class AuthController {

    async signIn(request: APIRequestContext, email: string, password: string): Promise<APIResponse> {
        const response = await request.post('/api/auth/signin', {
            data: {
                email: email,
                password: password,
                remember: false,
            },
        });

        return response;
    }
}