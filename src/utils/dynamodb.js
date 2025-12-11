import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import {
  DynamoDBDocumentClient,
  PutCommand,
  QueryCommand,
  GetCommand,
  DeleteCommand
} from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({ region: "us-east-1" });
const docClient = DynamoDBDocumentClient.from(client);

export const createUser = async (user) => {
  try {
    const params = {
      TableName: "users",
      Item: user,
    };

    const response = await docClient.send(new PutCommand(params));
    return response;
  } catch (error) {
    console.error("Error putting item: ", error);
    throw error;
  }
};

export const getUser = async (username) => {
  try {
    const params = {
      TableName: "users",
      IndexName: "usernameIndex",
      KeyConditionExpression: "#username = :username",
      ExpressionAttributeNames: {
        "#username": "username",
      },
      ExpressionAttributeValues: {
        ":username": username,
      },
    };
    const response = await docClient.send(new QueryCommand(params));
    if (response.Items && response.Items.length > 0) {
      return response.Items[0];
    }
    return null;
  } catch (error) {
    console.error("Error fetching user by username ", error);
    throw error;
  }
};

export const getToken = async (token) => {
  try {
    const params = {
      TableName: "refresh_tokens",
      Key: {
        refreshToken: token,
      },
    };
    const response = await docClient.send(new GetCommand(params));
    return response.Item;
  } catch (error) {
    console.log("Error fetching refresh token ", error);
    throw error;
  }
};

export const putRefreshToken = async (token, userId, username, ttl) => {
  try {
    const params = {
      TableName: "refresh_tokens",
      Item: {
        refreshToken: token,
        userId: userId,
        username: username,
        ttl: ttl,
      },
    };
    await docClient.send(new PutCommand(params));
  } catch (error) {
    console.log("Error putting token data into database", error);
    throw error;
  }
};
export const rotateRefreshToken = async (
  oldToken,
  newToken,
  userId,
  username,
  ttl
) => {
  try {
    const putParams = {
      TableName: "refresh_tokens",
      Item: {
        refreshToken: newToken,
        userId: userId,
        username: username,
        ttl: ttl,
      },
    };

    await deleteToken(oldToken);
    await docClient.send(new PutCommand(putParams));
  } catch (error) {
    console.log("Error rotating token: ", error);
    throw error;
  }
};

export const deleteToken = async (token) => {
  try {
    const params = {
      TableName: "refresh_tokens",
      Key: {
        refreshToken: token,
      },
    };
    await docClient.send(new DeleteCommand(params));
  } catch (error) {
    console.log("Error Deleting Token: ", error);
    throw error;
  }
};
