locals {
  cors_origins = ["https://${aws_cloudfront_distribution.cdn.domain_name}"]
}
