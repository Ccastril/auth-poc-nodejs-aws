import { isExpired, verifyToken } from "../utils/jwt.js";
import { generatePolicy } from "../utils/iam.js";
export const handler = async (event) => {
  try {
    const authToken = event.authorizationToken.split(" ")[1];
    const token = authToken
      .replace(/^"/, "") // Remove leading quote if present
      .replace(/"$/, "") // Remove trailing quote if present
      .replace(/^Bearer\s+/i, ""); // Remove "Bearer " prefix

    if (!token) {
      return generatePolicy("unauthorized", "Deny", event.methodArn);
    }
    const decodedToken = await verifyToken(token);
    if (isExpired(decodedToken.exp)) {
      return generatePolicy(decodedToken.userId, "Deny", event.methodArn);
    }
    return generatePolicy(decodedToken.userId, "Allow", event.methodArn);
  } catch (error) {
    console.log("Authorizer Lambda Error: ", error);
    return generatePolicy("unauthorized", "Deny", event.methodArn);
  }
};
