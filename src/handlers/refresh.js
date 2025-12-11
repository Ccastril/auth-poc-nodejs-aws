import {
  deleteToken,
  getToken,
  rotateRefreshToken
} from "../utils/dynamodb.js";
import { isExpired, generateTokens } from "../utils/jwt.js";

export const handler = async (event) => {
  try {
    const body = JSON.parse(event.body);
    if (!body.refreshToken) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "Missing Information" }),
      };
    }
    const tokenData = await getToken(body.refreshToken);
    if (!tokenData) {
      return {
        statusCode: 401,
        body: JSON.stringify({ message: "Unauthorized, token not found" }),
      };
    }
    if (isExpired(tokenData.refreshToken)) {
      await deleteToken(tokenData.refreshToken);
      return {
        statusCode: 401,
        body: JSON.stringify({
          message: "Unauthorized: Refresh token is expired",
        }),
      };
    }
    //generate a new refresh token using the username, hashed
    const tokens = await generateTokens(tokenData);
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + 7);
    const ttl = Math.floor(expiryDate.getTime() / 1000);
    //save the token
    await rotateRefreshToken(
      tokenData.refreshToken,
      tokens.refreshToken,
      tokenData.userId,
      tokenData.username,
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
