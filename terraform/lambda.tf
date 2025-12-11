## Labda functions
resource "aws_lambda_function" "authorizer_lambda" {
    filename    = "../lambda_deployment.zip"
    function_name  = "authorizer_lambda"
    role            = aws_iam_role.lambda_execution_role.arn 
    handler         = "src/handlers/authorizer.handler"
    runtime         = "nodejs24.x"
    source_code_hash = filebase64sha256("../lambda_deployment.zip")
}
resource "aws_lambda_function" "registration_lambda" {
    filename    = "../lambda_deployment.zip"
    function_name = "registration_lambda"
    role = aws_iam_role.lambda_execution_role.arn
    handler = "src/handlers/register.handler"
    runtime = "nodejs24.x"
    source_code_hash = filebase64sha256("../lambda_deployment.zip")
}
resource "aws_lambda_function" "login_lambda" {
    filename    = "../lambda_deployment.zip"
    function_name  = "login_lambda"
    role            = aws_iam_role.lambda_execution_role.arn 
    handler         = "src/handlers/login.handler"
    runtime         = "nodejs24.x"
    source_code_hash = filebase64sha256("../lambda_deployment.zip")
}

resource "aws_lambda_function" "protected_lambda" {
    filename    = "../lambda_deployment.zip"
    function_name  = "protected_lambda"
    role            = aws_iam_role.lambda_execution_role.arn 
    handler         = "src/handlers/protected.handler"
    runtime         = "nodejs24.x"
    source_code_hash = filebase64sha256("../lambda_deployment.zip")
}

resource "aws_lambda_function" "refresh_lambda" {
    filename    = "../lambda_deployment.zip"
    function_name  = "refresh_lambda"
    role            = aws_iam_role.lambda_execution_role.arn 
    handler         = "src/handlers/refresh.handler"
    runtime         = "nodejs24.x"
    source_code_hash = filebase64sha256("../lambda_deployment.zip")
}

locals {
    lambda_functions = {
        authorizer  = aws_lambda_function.authorizer_lambda
        login       = aws_lambda_function.login_lambda
        protected   = aws_lambda_function.protected_lambda
        refresh     = aws_lambda_function.refresh_lambda
        register    = aws_lambda_function.registration_lambda
    }
}
### Lambda Persmissions

resource "aws_lambda_permission" "allow_gateway_invoke" {
    for_each      = local.lambda_functions
    statement_id  = "AllowAPIGatewayInvoke-${each.key}"
    action        = "lambda:InvokeFunction"
    function_name = each.value.function_name
    principal     = "apigateway.amazonaws.com"
    source_arn    = "${aws_api_gateway_rest_api.api_gateway_poc.execution_arn}/*/*"
}

