resource "aws_dynamodb_table" "users" {
    name    = "users"
    billing_mode = "PAY_PER_REQUEST"

    hash_key    = "userId"
    attribute {
        name = "userId"
        type = "S"
    }
    attribute {
        name = "username"
        type = "S"
    }

    global_secondary_index {
      name      = "usernameIndex"
      hash_key = "username"
      projection_type = "ALL"
    } 
    
    tags = {
        Name = "users_table"
    }
}

resource "aws_dynamodb_table" "refresh_tokens" {
    name    = "refresh_tokens"
    billing_mode = "PAY_PER_REQUEST"

    hash_key    = "refreshToken"
    attribute {
        name = "refreshToken"
        type = "S"
    }
    ttl {
        attribute_name = "ttl"
        enabled = true
    }

    tags = {
        Name = "refresh_tokens_table"
    }
}