
import bcrypt from 'bcryptjs';
import { randomUUID } from 'crypto';
import { createUser } from "../utils/dynamodb.js";


export const handler = async (event) => {
    try {
        const body = JSON.parse(event.body);
        if (!body.username || !body.password) {
            return {
                statusCode: 400,
                body: JSON.stringify({ message: 'Username and password required' })
            }
        }
        const user = {
            "userId": randomUUID(),
            "username": body.username,
            "password": bcrypt.hashSync(body.password, 10)
        }

        await createUser(user);
        return {
            statusCode: 201,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                message: 'User registered successfully',
                userId: user.userId
            })
        };

    } catch (error) {
        console.log("Error Registering User: ", error);
        return {
            statusCode: 500,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                message: 'Registration failed',
                error: error.message
            })
        };
    }
}