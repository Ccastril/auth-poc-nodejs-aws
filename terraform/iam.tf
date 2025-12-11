resource "aws_iam_role" "lambda_execution_role" {
    name = "lambda_function_role"
    assume_role_policy = <<EOF
    {
        "Version": "2012-10-17",
        "Statement": [
            {
                "Action": "sts:AssumeRole",
                "Principal": {
                "Service": "lambda.amazonaws.com"
                },
                "Effect": "Allow",
                "Sid": ""
            }
        ]
    }
    EOF
}

resource "aws_iam_role_policy_attachment" "lambda_basic_execution" {
    role = aws_iam_role.lambda_execution_role.name
    policy_arn = "arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole"
}

resource "aws_iam_role_policy" "lambda_dynamodb_secrets" {
    name = "custom_permissions"
    role = aws_iam_role.lambda_execution_role.id
    policy = jsonencode({
        Version = "2012-10-17"
        Statement = [
            {
                Effect = "Allow"
                Action = [
                    "dynamodb:Query", 
                    "dynamodb:PutItem",
                    "dynamodb:GetItem",
                    "dynamodb:DeleteItem",
                    "dynamodb:UpdateItem"
                ]
                Resource = [
                    aws_dynamodb_table.users.arn,
                    "${aws_dynamodb_table.users.arn}/*",
                    aws_dynamodb_table.refresh_tokens.arn
                ]
            },
            {
                Effect = "Allow"
                Action = [
                    "secretsmanager:GetSecretValue"
                ]
                Resource = aws_secretsmanager_secret.jwt_secret.arn
            }
        ]
    })
}