import { getUser, putRefreshToken } from "../utils/dynamodb.js";
import { generateTokens } from "../utils/jwt.js";
import bcrypt from "bcryptjs";

export const handler = async (event) => {
  try {
    const body = JSON.parse(event.body);
    if (!body.username || !body.password) {
      return {
        statusCode: 400,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: "Username and password required" }),
      };
    }

    const fetchedUser = await getUser(body.username);

    if (fetchedUser == null) {
      return {
        statusCode: 404,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: `User of ${body.username} not found` }),
      };
    }
    if (!bcrypt.compareSync(body.password, fetchedUser.password)) {
      return {
        statusCode: 400,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: "Failed to Login" }),
      };
    }
    const tokens = await generateTokens(fetchedUser);
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + 7);
    const ttl = Math.floor(expiryDate.getTime() / 1000);
    //save the token
    await putRefreshToken(
      tokens.refreshToken,
      fetchedUser.userId,
      fetchedUser.username,
      ttl
    );
    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: "Successfully logged in user",
        token: tokens.token,
        refreshToken: tokens.refreshToken,
      }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: "Login failed",
        error: error.message,
      }),
    };
  }
};
