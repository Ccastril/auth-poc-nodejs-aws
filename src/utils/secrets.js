import { SecretsManagerClient, GetSecretValueCommand } from "@aws-sdk/client-secrets-manager";

export const getSecret = async(secretName) => {
    const client = new SecretsManagerClient({region:"us-east-1"});
    const command = new GetSecretValueCommand({SecretId: secretName});

    try {
        const response = await client.send(command);
        if(response.SecretString) {
            return JSON.parse(response.SecretString);
        }
        return "";
    } catch(error) {
        console.log("Error fetching secretsmanager secret");
        throw error;
    }
}