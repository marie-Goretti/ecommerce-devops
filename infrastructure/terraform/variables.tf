variable "aws_region" {
  default = "us-east-1"
}

variable "app_name" {
  default = "ecommerce"
}

variable "db_username" {
  description = "Nom d'utilisateur PostgreSQL"
  sensitive   = true  # Ne sera pas affiché dans les logs
}

variable "db_password" {
  description = "Mot de passe PostgreSQL"
  sensitive   = true
}