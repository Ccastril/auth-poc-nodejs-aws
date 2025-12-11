export const generatePolicy = (principalId, effect, resource) => {
    return {
        principalId: principalId,
        policyDocument: {
            Version: '2012-10-17',
            Statement: [{
                Action: 'execute-api:Invoke',
                Effect: effect,  // 'Allow' or 'Deny'
                Resource: resource
            }]
        }
    }
}