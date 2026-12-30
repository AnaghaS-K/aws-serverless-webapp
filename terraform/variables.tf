variable "aws_region" {
  type    = string
  default = "ap-south-1"
}
variable "project_name" {
  type    = string
  default = "serverless-tasks"
}
variable "alert_email" {
  type        = string
  description = "Email address that receives CloudWatch alarm notifications"
}
