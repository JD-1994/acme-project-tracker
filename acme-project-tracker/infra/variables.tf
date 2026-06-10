variable "aws_region" {
  description = "AWS region for deployment"
  type        = string
  default     = "us-east-1"
}

variable "project_name" {
  description = "Project name used for AWS resource naming"
  type        = string
  default     = "acme-project-tracker"
}

variable "db_username" {
  description = "PostgreSQL database username"
  type        = string
  default     = "acmeadmin"
}

variable "db_password" {
  description = "PostgreSQL database password"
  type        = string
  sensitive   = true
}