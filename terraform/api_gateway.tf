resource "aws_api_gateway_rest_api" "api_gateway_poc" {
    name    = "api-gateaway-poc"
    description = "API Gateway POC"
    endpoint_configuration {
      types = ["REGIONAL"]
    }
}
resource "aws_api_gateway_resource" "auth" {
    rest_api_id = aws_api_gateway_rest_api.api_gateway_poc.id
    parent_id = aws_api_gateway_rest_api.api_gateway_poc.root_resource_id
    path_part ="auth"
}

resource "aws_api_gateway_resource" "registration" {
    rest_api_id = aws_api_gateway_rest_api.api_gateway_poc.id
    parent_id = aws_api_gateway_resource.auth.id
    path_part   ="register"
}

resource "aws_api_gateway_method" "post_registration" {
    rest_api_id = aws_api_gateway_rest_api.api_gateway_poc.id
    resource_id = aws_api_gateway_resource.registration.id
    http_method = "POST"
    authorization = "NONE"
}

resource "aws_api_gateway_integration" "registration_integration" {
    rest_api_id = aws_api_gateway_rest_api.api_gateway_poc.id
    resource_id = aws_api_gateway_resource.registration.id
    http_method = aws_api_gateway_method.post_registration.http_method
    integration_http_method = "POST"
    type = "AWS_PROXY"
    uri = aws_lambda_function.registration_lambda.invoke_arn
}
resource "aws_api_gateway_resource" "login" {
    rest_api_id = aws_api_gateway_rest_api.api_gateway_poc.id
    parent_id = aws_api_gateway_resource.auth.id
    path_part ="login"
}

resource "aws_api_gateway_method" "post_login" {
    rest_api_id = aws_api_gateway_rest_api.api_gateway_poc.id
    resource_id = aws_api_gateway_resource.login.id
    http_method = "POST"
    authorization = "NONE"
}

resource "aws_api_gateway_integration" "login_integration" {
    rest_api_id     = aws_api_gateway_rest_api.api_gateway_poc.id
    resource_id     = aws_api_gateway_resource.login.id
    http_method     = aws_api_gateway_method.post_login.http_method
    integration_http_method = "POST"
    type = "AWS_PROXY"
    uri = aws_lambda_function.login_lambda.invoke_arn
}

resource "aws_api_gateway_resource" "refresh" {
    rest_api_id = aws_api_gateway_rest_api.api_gateway_poc.id
    parent_id = aws_api_gateway_resource.auth.id
    path_part = "refresh"
}

resource "aws_api_gateway_method" "post_refresh" {
    rest_api_id = aws_api_gateway_rest_api.api_gateway_poc.id
    resource_id = aws_api_gateway_resource.refresh.id
    http_method = "POST"
    authorization = "NONE"
}

resource "aws_api_gateway_integration" "refresh_integration" {
    rest_api_id = aws_api_gateway_rest_api.api_gateway_poc.id
    resource_id = aws_api_gateway_resource.refresh.id
    http_method = aws_api_gateway_method.post_refresh.http_method
    integration_http_method = "POST"
    type = "AWS_PROXY"
    uri = aws_lambda_function.refresh_lambda.invoke_arn
}

resource "aws_api_gateway_resource" "protected" {
    rest_api_id = aws_api_gateway_rest_api.api_gateway_poc.id
    parent_id = aws_api_gateway_rest_api.api_gateway_poc.root_resource_id
    path_part = "protected"
}

resource "aws_api_gateway_method" "get_protected" {
    rest_api_id = aws_api_gateway_rest_api.api_gateway_poc.id
    resource_id = aws_api_gateway_resource.protected.id
    http_method = "GET"
    authorization = "CUSTOM"
    authorizer_id = aws_api_gateway_authorizer.lambda_authorizer.id
}
resource "aws_api_gateway_integration" "protected_integration" {
    rest_api_id = aws_api_gateway_rest_api.api_gateway_poc.id
    resource_id = aws_api_gateway_resource.protected.id
    http_method = aws_api_gateway_method.get_protected.http_method
    integration_http_method = "POST"
    type = "AWS_PROXY"
    uri = aws_lambda_function.protected_lambda.invoke_arn
}
resource "aws_api_gateway_authorizer" "lambda_authorizer" {
    name    = "lambda_authorizer"
    rest_api_id = aws_api_gateway_rest_api.api_gateway_poc.id
    type = "TOKEN"
    authorizer_uri = aws_lambda_function.authorizer_lambda.invoke_arn
    identity_source = "method.request.header.Authorization"
}

resource "aws_api_gateway_deployment" "dev_deployment" {
    depends_on = [aws_api_gateway_integration.login_integration, aws_api_gateway_integration.refresh_integration, aws_api_gateway_integration.protected_integration]
    rest_api_id = aws_api_gateway_rest_api.api_gateway_poc.id
    triggers = {
        redeployment = sha1(jsonencode([
            aws_api_gateway_resource.auth.id,
            aws_api_gateway_resource.login.id,
            aws_api_gateway_resource.refresh.id,
            aws_api_gateway_resource.protected.id,
            aws_api_gateway_resource.registration.id,
            aws_api_gateway_method.post_login.id,
            aws_api_gateway_method.post_refresh.id,
            aws_api_gateway_method.get_protected.id,
            aws_api_gateway_method.post_registration.id,
            aws_api_gateway_integration.login_integration.id,
            aws_api_gateway_integration.refresh_integration.id,
            aws_api_gateway_integration.protected_integration.id,
            aws_api_gateway_integration.registration_integration.id,
            aws_api_gateway_authorizer.lambda_authorizer.id 
        ]))
    }

    lifecycle {
        create_before_destroy = true
    }
}

resource "aws_api_gateway_stage" "dev" {
    deployment_id = aws_api_gateway_deployment.dev_deployment.id
    rest_api_id = aws_api_gateway_rest_api.api_gateway_poc.id
    stage_name = "dev"
}