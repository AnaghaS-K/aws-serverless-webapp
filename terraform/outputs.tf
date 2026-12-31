output "site_url" {
  value = "https://${aws_cloudfront_distribution.cdn.domain_name}"
}
output "api_url" {
  value = aws_apigatewayv2_api.api.api_endpoint
}
output "distribution_id" {
  value = aws_cloudfront_distribution.cdn.id
}
output "bucket_name" {
  value = aws_s3_bucket.site.id
}
