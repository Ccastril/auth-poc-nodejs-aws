import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb"

const client = new DynamoDBClient({region: "us-east-1"});
const docClient = DynamoDBDocumentClient.from(client);

export const createUser = async(user) => {
    
    try {
        const params = {
            TableName: "users",
            Item: user
        };

        const response = await docClient.send(new PutCommand(params));
        return response;
    } catch(error) {
        console.error("Error putting item: ", error);
        throw error;
    }
}