import jwt from "jsonwebtoken";
import { getSecret } from "./secrets.js";
const secretName = "auth-poc-jwt-secret";

class SecretsError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.name = "SecretsManagerError";
    this.statusCode = statusCode;
  }
}
export const isExpired = (ttl) => {
  const currentTime = Math.floor(Date.now() / 1000);
  ttl < currentTime ? true : false;
};
export const verifyToken = async (token) => {
  try {
    const secretKey = await getSecret(secretName);
    if (secretKey == "") {
      throw new SecretsError(
        "Secret was not retrieved successfully from SecretsManager",
        404
      );
    }
    const decoded = jwt.verify(token, secretKey["jwt-secret"]);
    return decoded;
  } catch (error) {
    console.log("Error Verifying Token: ", error);
    throw error;
  }
};
export const generateTokens = async (fetchedUser) => {
  const response = await getSecret(secretName);
  if (response == "") {
    throw new SecretsError(
      "Secret was not retrieved successfully from SecretsManager",
      404
    );
  }
  const secretKey = response["jwt-secret"];
  const accessParams = {
    userId: fetchedUser.userId,
    username: fetchedUser.username,
    role: "ACCESS",
  };
  const refreshParams = {
    userId: fetchedUser.userId,
    username: fetchedUser.username,
    role: "REFRESH",
  };
  const options = {
    expiresIn: "15m",
  };
  const refreshOptions = {
    expiresIn: "7d",
  };

  return {
    token: jwt.sign(accessParams, secretKey, options),
    refreshToken: jwt.sign(refreshParams, secretKey, refreshOptions),
  };
};
