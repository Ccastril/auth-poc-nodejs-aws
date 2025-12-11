export const handler = async(event) => {
    try {
        return {
            statusCode:200,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                message: 'HELLO WORLD, YOU ARE AT PROTECTED!',
                userId: event.requestContext.authorizer.principalId
            })
        }

    } catch(error) {
        return {
            statusCode: 500,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                message: 'Protected Server Error',
                error: error.message
            })
        }
    }
}