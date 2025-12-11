resource "aws_secretsmanager_secret" "jwt_secret" {
    name  = "auth-poc-jwt-secret"
    description = "JWT siging secret for auth POC"

}